'use client';

import { AdminLayout } from '@/components/admin/AdminLayout';
import { useApp } from '@/lib/AppContext';
import { Container } from '@/components/layout/Container';
import { useState, useEffect } from 'react';
import { money } from '@/lib/utils';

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
  const { products: ctxProducts, orders, bookings, leads, promos } = useApp();
  const [products, setLocalProducts] = useState<any[]>([]);
  const [tab, setTab] = useState('dashboard');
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
  const [editingId, setEditingId] = useState<number | null>(null);
  const [msg, setMsg] = useState('');
  const [msgType, setMsgType] = useState<'success' | 'error'>('success');

  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {
    try {
      const res = await fetch('/api/products?active=true');
      const data = await res.json();
      setLocalProducts(Array.isArray(data) ? data : []);
    } catch {
      setLocalProducts(ctxProducts);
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
    setEditingId(null);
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

  return (
    <section id="p-admin" className="min-h-screen">
      <AdminLayout>
        <div style={{ padding: 24 }}>
          <span className="eyebrow">Admin Panel</span>
          <h1>Admin Dashboard</h1>
          {msg && <div style={{ marginBottom: 16, padding: 10, borderRadius: 8, background: msgType === 'success' ? 'rgba(127,224,176,0.15)' : 'rgba(255,143,163,0.15)', color: msgType === 'success' ? '#7fe0b0' : '#ff8fa3', border: '1px solid', borderColor: msgType === 'success' ? 'rgba(127,224,176,0.3)' : 'rgba(255,143,163,0.3)' }}>{msg}</div>}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12, marginBottom: 30 }}>
            <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 12, padding: 16, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div style={{ fontSize: 12, color: '#9aa3bd', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Products</div>
              <div style={{ fontSize: 26, fontWeight: 600 }}>{products.length}</div>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 12, padding: 16, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div style={{ fontSize: 12, color: '#9aa3bd', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Orders</div>
              <div style={{ fontSize: 26, fontWeight: 600 }}>{orders.length}</div>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 12, padding: 16, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div style={{ fontSize: 12, color: '#9aa3bd', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Low Stock</div>
              <div style={{ fontSize: 26, fontWeight: 600, color: '#ff8fa3' }}>{lowStock}</div>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 12, padding: 16, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div style={{ fontSize: 12, color: '#9aa3bd', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Out of Stock</div>
              <div style={{ fontSize: 26, fontWeight: 600, color: '#ff8fa3' }}>{outOfStock}</div>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 12, padding: 16, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div style={{ fontSize: 12, color: '#9aa3bd', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Promo Codes</div>
              <div style={{ fontSize: 26, fontWeight: 600 }}>{promos.length}</div>
            </div>
          </div>

          {/* Product Management */}
          <div style={{ marginBottom: 30, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <h2 style={{ fontSize: 22 }}>Product Management</h2>
            <button className="btn btn-gold btn-sm" onClick={() => { resetForm(); setTab('products'); }} style={{ whiteSpace: 'nowrap' }}>+ Add Product</button>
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
                      <button className="btn btn-line btn-sm" onClick={() => { setForm({ name: p.name, description: p.description || '', cat: p.cat, category: p.category, price: String(p.price), compare: String(p.compare), discountedPrice: String(p.discountedPrice || ''), stock: String(p.stock), weight: String(p.weight), dimensions: p.dimensions || '', images: (p.images && p.images[0]) || '', featured: p.featured, active: p.active }); setEditingId(p.id); setTab('products'); }}>Edit</button>
                      <button className="btn btn-line btn-sm" style={{ color: '#ff8fa3' }} onClick={() => deleteProduct(p.id)}>Archive</button>
                      <button className="btn btn-line btn-sm" onClick={() => adjustStock(p.id, 1)}>+1</button>
                      <button className="btn btn-line btn-sm" onClick={() => adjustStock(p.id, -1)}>-1</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Product Form */}
          <div className="glass" style={{ padding: 20, maxWidth: 500, margin: '0 auto' }}>
            <h2 style={{ fontSize: 20, marginBottom: 16 }}>{editingId ? 'Edit Product' : 'Add New Product'}</h2>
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
              <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
                <button className="btn btn-gold btn-sm" onClick={saveProduct} disabled={!form.name || !form.price}>{editingId ? 'Update' : 'Create'}</button>
                <button className="btn btn-line btn-sm" onClick={resetForm}>Cancel</button>
              </div>
            </div>
          </div>
        </div>
      </AdminLayout>
    </section>
  );
}
