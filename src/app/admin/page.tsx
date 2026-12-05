'use client';

import { AdminLayout } from '@/components/admin/AdminLayout';
import { useApp } from '@/lib/AppContext';
import { Container } from '@/components/layout/Container';
import { useState, useEffect } from 'react';
import { money } from '@/lib/utils';
import { AdminProvider, useAdmin, AdminTab } from '@/components/admin/AdminContext';
import { TantraInquiriesTable } from '@/components/admin/TantraInquiriesTable';
import { VastuInquiriesTable } from '@/components/admin/VastuInquiriesTable';
import { HoodooInquiriesTable } from '@/components/admin/HoodooInquiriesTable';
import { DemonologyInquiriesTable } from '@/components/admin/DemonologyInquiriesTable';

type BookingForm = {
  id?: number;
  service: string;
  dur: number;
  date: string;
  slot: string;
  name: string;
  phone: string;
  email: string;
  question: string;
  amount: number;
  status: string;
};

type ProductForm = {
  name: string;
  description: string;
  cat: string;
  category: string;
  price: string;
  compare: string;
  discountedPrice: string;
  stock: string;
  weight: string;
  dimensions: string;
  images: string;
  featured: boolean;
  active: boolean;
};

export default function AdminPage() {
  return (
    <AdminProvider>
      <AdminPageInner />
    </AdminProvider>
  );
}

function AdminPageInner() {
  const { activeTab, setActiveTab } = useAdmin();
  const { products: ctxProducts, orders, bookings, leads, promos, campaigns, content: siteContent, setContent, setLeads } = useApp();
  const [form, setForm] = useState<ProductForm>({
    name: '',
    description: '',
    cat: 'Kit',
    category: 'Kit',
    price: '',
    compare: '',
    discountedPrice: '',
    stock: '0',
    weight: '0',
    dimensions: '',
    images: '',
    featured: false,
    active: true,
  });
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [products, setLocalProducts] = useState<any[]>([]);
  const [localBookings, setLocalBookings] = useState<any[]>([]);
  const [msg, setMsg] = useState('');
  const [msgType, setMsgType] = useState<'success' | 'error'>('success');
  const [editingId, setEditingId] = useState<number | null>(null);

  // Inquiry states
  const [hoodooInquiries, setHoodooInquiries] = useState<any[]>([]);
  const [demonologyInquiries, setDemonologyInquiries] = useState<any[]>([]);
  const [vastuInquiries, setVastuInquiries] = useState<any[]>([]);

  useEffect(() => {
    loadProducts();
    loadBookings();
    loadInquiries();
    loadHoodooInquiries();
    loadDemonologyInquiries();
    loadVastuInquiries();
  }, []);

  async function loadInquiries() {
    try {
      const res = await fetch('/api/tantra-inquiries');
      const data = await res.json();
      setInquiries(Array.isArray(data) ? data : []);
    } catch {
      setInquiries([]);
    }
  }

  async function loadHoodooInquiries() {
    try {
      const res = await fetch('/api/hoodoo-inquiries');
      const data = await res.json();
      setHoodooInquiries(Array.isArray(data) ? data : []);
    } catch {
      setHoodooInquiries([]);
    }
  }

  async function loadDemonologyInquiries() {
    try {
      const res = await fetch('/api/demonology-inquiries');
      const data = await res.json();
      setDemonologyInquiries(Array.isArray(data) ? data : []);
    } catch {
      setDemonologyInquiries([]);
    }
  }

  async function loadVastuInquiries() {
    try {
      const res = await fetch('/api/vastu-inquiries');
      const data = await res.json();
      setVastuInquiries(Array.isArray(data) ? data : []);
    } catch {
      setVastuInquiries([]);
    }
  }

  async function loadProducts() {
    try {
      const res = await fetch('/api/products?active=true');
      const data = await res.json();
      setLocalProducts(Array.isArray(data) ? data : ctxProducts);
    } catch {
      setLocalProducts(ctxProducts);
    }
  }

  async function loadBookings() {
    try {
      const res = await fetch('/api/bookings');
      const data = await res.json();
      setLocalBookings(Array.isArray(data) ? data : []);
    } catch {
      // silently ignore
    }
  }

  function notify(text: string, type: 'success' | 'error' = 'success') {
    setMsg(text);
    setMsgType(type);
    setTimeout(() => setMsg(''), 4000);
  }

  function resetForm() {
    setForm({
      name: '', description: '', cat: 'Kit', category: 'Kit',
      price: '', compare: '', discountedPrice: '', stock: '0',
      weight: '0', dimensions: '', images: '', featured: false, active: true,
    });
  }

  async function saveProduct() {
    try {
      const body: any = {
        name: form.name,
        description: form.description,
        cat: form.cat,
        category: form.category,
        price: Number(form.price) || 0,
        compare: Number(form.compare) || 0,
        discountedPrice: form.discountedPrice ? Number(form.discountedPrice) : null,
        stock: Number(form.stock) || 0,
        weight: Number(form.weight) || 0,
        dimensions: form.dimensions,
        images: form.images ? [form.images] : [],
        featured: form.featured,
        active: form.active,
      };
      if (editingId) {
        body.id = editingId;
        await fetch('/api/products', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
        notify('Product updated.');
      } else {
        await fetch('/api/products', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
        notify('Product added.');
      }
      resetForm();
      await loadProducts();
    } catch {
      notify('Save failed.', 'error');
    }
  }

  async function deleteProduct(id: number) {
    if (!window.confirm('Archive this product?')) return;
    try {
      await fetch('/api/products', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) });
      notify('Product archived.');
      await loadProducts();
    } catch {
      notify('Delete failed.', 'error');
    }
  }

  async function adjustStock(id: number, delta: number) {
    try {
      const res = await fetch('/api/inventory', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: id, type: 'adjustment', delta, note: 'Manual adjustment' }),
      });
      if (!res.ok) throw new Error('adjust failed');
      notify(`Stock adjusted by ${delta > 0 ? '+' : ''}${delta}.`);
      await loadProducts();
    } catch {
      notify('Stock adjustment failed.', 'error');
    }
  }

  const lowStock = products.filter(p => p.stock <= 5 && p.stock > 0).length;
  const outOfStock = products.filter(p => p.stock === 0).length;

  // Tab content
  let tabContent: JSX.Element | null = null;

  if (activeTab === 'dashboard') {
    tabContent = (
      <div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12, marginBottom: 30 }}>
          <StatCard label="Products" value={products.length} />
          <StatCard label="Orders" value={orders.length} />
          <StatCard label="Low Stock" value={lowStock} color="#ff8fa3" />
          <StatCard label="Out of Stock" value={outOfStock} color="#ff8fa3" />
          <StatCard label="Promo Codes" value={promos.length} />
          <StatCard label="Bookings" value={localBookings.length} color="#c4a7dc" />
          <StatCard label="Tantra Inquiries" value={inquiries.length} color="#d9b75c" />
          <StatCard label="Vastu Inquiries" value={vastuInquiries.length} color="#8fd6a6" />
          <StatCard label="Hoodoo Inquiries" value={hoodooInquiries.length} color="#ffad65" />
          <StatCard label="Demonology Inquiries" value={demonologyInquiries.length} color="#89c1e4" />
        </div>
      </div>
    );
  } else if (activeTab === 'products') {
    tabContent = (
      <div>
        <div style={{ marginBottom: 30, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <h2 style={{ fontSize: 22 }}>Product Management</h2>
          <button className="btn btn-gold btn-sm" onClick={() => { resetForm(); }} style={{ whiteSpace: 'nowrap' }}>+ Add Product</button>
        </div>

        <div className="glass" style={{ padding: 20, marginBottom: 30, overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ textAlign: 'left', color: '#9aa3bd', fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.1em', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <th style={{ padding: 10, color: '#9aa3bd' }}>SKU</th>
                <th style={{ padding: 10 }}>Name</th>
                <th style={{ padding: 10 }}>Category</th>
                <th style={{ padding: 10 }}>Price</th>
                <th style={{ padding: 10 }}>Stock</th>
                <th style={{ padding: 10 }}>Featured</th>
                <th style={{ padding: 10 }}>Active</th>
                <th style={{ padding: 10 }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p: any) => (
                <tr key={p.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                  <td style={{ padding: 10, fontFamily: 'monospace', fontSize: 13 }}>{p.sku}</td>
                  <td style={{ padding: 10, fontWeight: 500 }}>{p.name}</td>
                  <td style={{ padding: 10, fontSize: 13, color: '#9aa3bd' }}>{p.category || p.cat}</td>
                  <td style={{ padding: 10, color: '#d9b75c', fontWeight: 600 }}>{money(p.discountedPrice != null && p.discountedPrice > 0 ? p.discountedPrice : p.price)}</td>
                  <td style={{ padding: 10 }}>
                    <span style={{ padding: '2px 8px', borderRadius: 999, fontSize: 11, background: p.stock === 0 ? 'rgba(255,143,163,0.15)' : p.stock <= 5 ? 'rgba(255,143,163,0.15)' : 'rgba(127,224,176,0.15)', color: p.stock === 0 ? '#ff8fa3' : p.stock <= 5 ? '#ff8fa3' : '#7fe0b0' }}>
                      {p.stock === 0 ? 'Out' : p.stock <= 5 ? `Low (${p.stock})` : p.stock}
                    </span>
                  </td>
                  <td style={{ padding: 10 }}>{p.featured ? '★ Yes' : '—'}</td>
                  <td style={{ padding: 10 }}>{p.active ? '●' : '○'}</td>
                  <td style={{ padding: 10, display: 'flex', gap: 6 }}>
                    <button className="btn btn-line btn-sm" onClick={() => { setForm({ name: p.name, description: p.description || '', cat: p.cat, category: p.category, price: String(p.price), compare: String(p.compare), discountedPrice: String(p.discountedPrice || ''), stock: String(p.stock), weight: String(p.weight), dimensions: p.dimensions || '', images: (p.images && p.images[0]) || '', featured: p.featured, active: p.active }); setEditingId(p.id); }}>Edit</button>
                    <button className="btn btn-line btn-sm" style={{ color: '#ff8fa3' }} onClick={() => deleteProduct(p.id)}>Archive</button>
                    <button className="btn btn-line btn-sm" onClick={() => adjustStock(p.id, 1)}>+1</button>
                    <button className="btn btn-line btn-sm" onClick={() => adjustStock(p.id, -1)}>-1</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="glass" style={{ padding: 20, maxWidth: 500, margin: '0 auto' }}>
          <h2 style={{ fontSize: 20, marginBottom: 16 }}>{editingId ? 'Edit Product' : 'Add New Product'}</h2>
          <ProductFormFields form={form} setForm={setForm} />
          <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
            <button className="btn btn-gold btn-sm" onClick={saveProduct} disabled={!form.name || !form.price}>{editingId ? 'Update' : 'Create'}</button>
            <button className="btn btn-line btn-sm" onClick={resetForm}>Cancel</button>
          </div>
        </div>
      </div>
    );
  } else if (activeTab === 'bookings') {
    tabContent = (
      <div>
        <div style={{ marginTop: 40, marginBottom: 30, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <h2 style={{ fontSize: 22 }}>Bookings (Astrology & Tarot)</h2>
          <button className="btn btn-line btn-sm" onClick={() => fetch('/api/bookings').then(r => r.json()).then(b => setLocalBookings(b))}>Refresh</button>
        </div>

        <div className="glass" style={{ padding: 20, overflowX: 'auto' }}>
          {bookings.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 40, color: '#9aa3bd' }}>
              No bookings yet. Bookings from Tarot and Astrology pages will appear here.
            </div>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ textAlign: 'left', color: '#9aa3bd', fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.1em', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                  <th style={{ padding: 10, color: '#9aa3bd' }}>ID</th>
                  <th style={{ padding: 10 }}>Service</th>
                  <th style={{ padding: 10 }}>Duration</th>
                  <th style={{ padding: 10 }}>Date</th>
                  <th style={{ padding: 10 }}>Time</th>
                  <th style={{ padding: 10 }}>Customer</th>
                  <th style={{ padding: 10 }}>Amount</th>
                  <th style={{ padding: 10 }}>Status</th>
                  <th style={{ padding: 10 }}>Created</th>
                </tr>
              </thead>
              <tbody>
                {localBookings.map((b: any) => (
                  <tr key={b.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                    <td style={{ padding: 10, fontFamily: 'monospace', fontSize: 13, color: '#c4cbd5' }}>{b.id}</td>
                    <td style={{ padding: 10, fontWeight: 500 }}>{b.service}</td>
                    <td style={{ padding: 10 }}>{b.dur} min</td>
                    <td style={{ padding: 10 }}>{b.date}</td>
                    <td style={{ padding: 10 }}>{b.slot}</td>
                    <td style={{ padding: 10 }}>
                      <div style={{ fontWeight: 500 }}>{b.name}</div>
                      <div style={{ fontSize: 12, color: '#9aa3bd' }}>{b.phone}</div>
                    </td>
                    <td style={{ padding: 10, color: '#d9b75c', fontWeight: 600 }}>{money(b.amount)}</td>
                    <td style={{ padding: 10 }}>
                      <span style={{ padding: '2px 8px', borderRadius: 999, fontSize: 11, background: 'rgba(127,224,176,0.15)', color: '#7fe0b0' }}>
                        {b.status}
                      </span>
                    </td>
                    <td style={{ padding: 10, fontSize: 12, color: '#9aa3bd' }}>{new Date(b.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    );
  } else if (activeTab === 'leads') {
    tabContent = (
      <div>
        <div style={{ marginTop: 40, marginBottom: 30, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <h2 style={{ fontSize: 22 }}>Leads (Free Questions)</h2>
          <button className="btn btn-line btn-sm">Refresh</button>
        </div>

        <div className="glass" style={{ padding: 20, overflowX: 'auto' }}>
          {leads.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 40, color: '#9aa3bd' }}>
              No leads yet. Free questions from homepage will appear here.
            </div>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ textAlign: 'left', color: '#9aa3bd', fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.1em', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                  <th style={{ padding: 10, color: '#9aa3bd' }}>ID</th>
                  <th style={{ padding: 10 }}>Name</th>
                  <th style={{ padding: 10 }}>Phone</th>
                  <th style={{ padding: 10 }}>Email</th>
                  <th style={{ padding: 10 }}>Section</th>
                  <th style={{ padding: 10 }}>Problem</th>
                  <th style={{ padding: 10 }}>Status</th>
                  <th style={{ padding: 10 }}>Created</th>
                  <th style={{ padding: 10 }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((l: any) => (
                  <tr key={l.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                    <td style={{ padding: 10, fontFamily: 'monospace', fontSize: 13, color: '#c4cbd5' }}>{l.id}</td>
                    <td style={{ padding: 10, fontWeight: 500 }}>{l.name}</td>
                    <td style={{ padding: 10 }}>{l.phone}</td>
                    <td style={{ padding: 10 }}>{l.email}</td>
                    <td style={{ padding: 10 }}>{l.section}</td>
                    <td style={{ padding: 10, maxWidth: 300, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{l.problem}</td>
                    <td style={{ padding: 10 }}>
                      <select value={l.status || 'new'} onChange={(e) => {
                        const updated = { ...l, status: e.target.value };
                        const idx = leads.indexOf(l);
                        if (idx >= 0) {
                          const newLeads = [...leads];
                          newLeads[idx] = updated;
                          setLeads(newLeads);
                        }
                      }} style={{ padding: '4px 8px', borderRadius: 6, border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(5,6,12,0.55)', color: '#fff', fontSize: 13 }}>
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="closed">Closed</option>
                      </select>
                    </td>
                    <td style={{ padding: 10, fontSize: 12, color: '#9aa3bd' }}>{new Date(l.createdAt).toLocaleDateString()}</td>
                    <td style={{ padding: 10, display: 'flex', gap: 6 }}>
                      <button className="btn btn-line btn-sm" style={{ color: '#ff8fa3' }}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    );
  } else if (activeTab === 'content') {
    tabContent = (
      <div>
        <div style={{ marginBottom: 30, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <h2 style={{ fontSize: 22 }}>Site Content</h2>
        </div>

        <div className="glass" style={{ padding: 24, maxWidth: 800 }}>
          <h3 style={{ marginBottom: 20, color: '#d9b75c' }}>Guide's Note</h3>
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', fontSize: 12, color: '#9aa3bd', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Note</label>
            <textarea value={siteContent.note} onChange={(e) => setContent({ ...siteContent, note: e.target.value })} rows={4} style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(5,6,12,0.55)', color: '#fff' }} />
          </div>

          <h3 style={{ marginBottom: 20, color: '#d9b75c' }}>Zodiac Daily Messages</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
            {Object.entries(siteContent).filter(([k]) => k !== 'note').map(([sign, message]) => (
              <div key={sign} style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', fontSize: 12, color: '#9aa3bd', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.1em' }}>{sign.charAt(0).toUpperCase() + sign.slice(1)}</label>
                <textarea value={message} onChange={(e) => setContent({ ...siteContent, [sign]: e.target.value })} rows={3} style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(5,6,12,0.55)', color: '#fff' }} />
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 8, marginTop: 24 }}>
            <button className="btn btn-gold btn-sm" onClick={() => setContent(siteContent)}>Save Content</button>
          </div>
        </div>
      </div>
    );
  } else if (activeTab === 'promos') {
    tabContent = (
      <div style={{ borderRadius: 12, padding: 24, background: 'rgba(5,6,12,0.55)', marginBottom: 30 }}>
        <h2 style={{ fontSize: 22 }}>Promo Code Management</h2>
        <p style={{ marginBottom: 16, color: '#9aa3bd' }}>Promo code management panel</p>
        <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
          <button className="btn btn-gold btn-sm">Save Promo</button>
          <button className="btn btn-line btn-sm">Cancel</button>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ textAlign: 'left', color: '#9aa3bd', fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.1em', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
              <th style={{ padding: 10, color: '#9aa3bd' }}>Code</th>
              <th style={{ padding: 10 }}>Type</th>
              <th style={{ padding: 10 }}>Value</th>
              <th style={{ padding: 10 }}>Min Purchase</th>
              <th style={{ padding: 10 }}>Uses</th>
              <th style={{ padding: 10 }}>Status</th>
              <th style={{ padding: 10 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {promos.map((p: any) => (
              <tr key={p.code} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                <td style={{ padding: 10, fontFamily: 'monospace', fontSize: 13 }}>{p.code}</td>
                <td style={{ padding: 10, color: '#d9b75c' }}>{p.type} {p.type === 'percent' ? '%' : '₹'}</td>
                <td style={{ padding: 10, color: '#d9b75c', fontWeight: 600 }}>{p.value}%</td>
                <td style={{ padding: 10 }}>{p.min}</td>
                <td style={{ padding: 10 }}>{p.used || 0}</td>
                <td style={{ padding: 10 }}>
                  <span style={{ padding: '2px 8px', borderRadius: 999, fontSize: 11, background: p.active ? 'rgba(127,224,176,0.15)' : 'rgba(255,143,163,0.15)', color: p.active ? '#7fe0b0' : '#ff8fa3' }}>
                    {p.active ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td style={{ padding: 10, display: 'flex', gap: 6 }}>
                  <button className="btn btn-line btn-sm" style={{ color: '#d9b75c' }}>Edit</button>
                  <button className="btn btn-line btn-sm" style={{ color: '#ff8fa3' }}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  } else if (activeTab === 'campaigns') {
    tabContent = (
      <div style={{ borderRadius: 12, padding: 24, background: 'rgba(5,6,12,0.55)', marginBottom: 30 }}>
        <h2 style={{ fontSize: 22 }}>Campaigns Management</h2>
        <p style={{ marginBottom: 16, color: '#9aa3bd' }}>Campaign management panel</p>
        <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
          <button className="btn btn-gold btn-sm">Save Campaign</button>
          <button className="btn btn-line btn-sm">Cancel</button>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ textAlign: 'left', color: '#9aa3bd', fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.1em', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
              <th style={{ padding: 10, color: '#9aa3bd' }}>Name</th>
              <th style={{ padding: 10 }}>Code</th>
              <th style={{ padding: 10 }}>Benefit</th>
              <th style={{ padding: 10 }}>Active</th>
              <th style={{ padding: 10 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {campaigns.map((c: any) => (
              <tr key={c.code} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                <td style={{ padding: 10 }}>{c.name}</td>
                <td style={{ padding: 10 }}>{c.code}</td>
                <td style={{ padding: 10 }}>{c.benefit}</td>
                <td style={{ padding: 10 }}>
                  <span style={{ padding: '2px 8px', borderRadius: 999, fontSize: 11, background: c.active ? 'rgba(127,224,176,0.15)' : 'rgba(255,143,163,0.15)', color: c.active ? '#7fe0b0' : '#ff8fa3' }}>
                    {c.active ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td style={{ padding: 10, display: 'flex', gap: 6 }}>
                  <button className="btn btn-line btn-sm" style={{ color: '#d9b75c' }}>Edit</button>
                  <button className="btn btn-line btn-sm" style={{ color: '#ff8fa3' }}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  } else {
    tabContent = (
      <div style={{ padding: 40, textAlign: 'center', color: '#9aa3bd' }}>
        <h2 style={{ fontSize: 22 }}>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h2>
        <p>Management panel for {activeTab} coming soon.</p>
      </div>
    );
  }

  return (
    <AdminLayout>
      {msg && <div style={{ marginBottom: 16, padding: 10, borderRadius: 8, background: msgType === 'success' ? 'rgba(127,224,176,0.15)' : 'rgba(255,143,163,0.15)', color: msgType === 'success' ? '#7fe0b0' : '#ff8fa3', border: '1px solid', borderColor: msgType === 'success' ? 'rgba(127,224,176,0.3)' : 'rgba(255,143,163,0.3)' }}>{msg}</div>}
      {tabContent}
    </AdminLayout>
  );
}

function StatCard({ label, value, color }: { label: string; value: number; color?: string }) {
  return (
    <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 12, padding: 16, display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div style={{ fontSize: 12, color: '#9aa3bd', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{label}</div>
      <div style={{ fontSize: 26, fontWeight: 600, color: color || '#e9ecf5' }}>{value}</div>
    </div>
  );
}

function ProductFormFields({ form, setForm }: { form: ProductForm; setForm: (f: ProductForm) => void }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 12 }}>
      <div>
        <label style={{ display: 'block', fontSize: 12, color: '#9aa3bd', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Name</label>
        <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(5,6,12,0.55)', color: '#fff' }} />
      </div>
      <div>
        <label style={{ display: 'block', fontSize: 12, color: '#9aa3bd', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Description</label>
        <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={2} style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(5,6,12,0.55)', color: '#fff' }} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#9aa3bd', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Price (₹)</label>
          <input value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(5,6,12,0.55)', color: '#fff' }} />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#9aa3bd', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Compare Price (₹)</label>
          <input value={form.compare} onChange={e => setForm({ ...form, compare: e.target.value })} style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(5,6,12,0.55)', color: '#fff' }} />
        </div>
      </div>
      <div>
        <label style={{ display: 'block', fontSize: 12, color: '#9aa3bd', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Discounted Price (₹)</label>
        <input value={form.discountedPrice} onChange={e => setForm({ ...form, discountedPrice: e.target.value })} style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(5,6,12,0.55)', color: '#fff' }} placeholder="optional" />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#9aa3bd', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Stock</label>
          <input value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(5,6,12,0.55)', color: '#fff' }} />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#9aa3bd', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Weight (g)</label>
          <input value={form.weight} onChange={e => setForm({ ...form, weight: e.target.value })} style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(5,6,12,0.55)', color: '#fff' }} />
        </div>
      </div>
      <div>
        <label style={{ display: 'block', fontSize: 12, color: '#9aa3bd', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Dimensions</label>
        <input value={form.dimensions} onChange={e => setForm({ ...form, dimensions: e.target.value })} style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(5,6,12,0.55)', color: '#fff' }} placeholder="e.g. 10x10x5 cm" />
      </div>
      <div>
        <label style={{ display: 'block', fontSize: 12, color: '#9aa3bd', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Image URL</label>
        <input value={form.images} onChange={e => setForm({ ...form, images: e.target.value })} style={{ width: '100%', padding: 10, borderRadius: 10, border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(5,6,12,0.55)', color: '#fff' }} placeholder="https://..." />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <input type="checkbox" checked={form.featured} onChange={e => setForm({ ...form, featured: e.target.checked })} />
          <span style={{ fontSize: 13, color: '#e9ecf5' }}>Featured</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <input type="checkbox" checked={form.active} onChange={e => setForm({ ...form, active: e.target.checked })} />
          <span style={{ fontSize: 13, color: '#e9ecf5' }}>Active</span>
        </div>
      </div>
    </div>
  );
}