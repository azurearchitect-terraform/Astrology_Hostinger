'use client';

import { useApp } from '@/lib/AppContext';
import { useEffect, useState, useMemo } from 'react';
import { money } from '@/lib/utils';
import { Container } from '@/components/layout/Container';

export default function ShopPage() {
  const { products: ctxProducts, addToCart, cart } = useApp();
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const res = await fetch('/api/products');
        const data = await res.json();
        if (mounted) {
          setProducts(Array.isArray(data) ? data : []);
          const cats: string[] = Array.from(new Set(data.map((p: any) => String(p.category || p.cat))));
          setCategories(cats);
        }
      } catch {
        if (mounted) setProducts(ctxProducts);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => { mounted = false; };
  }, [ctxProducts]);

  const filtered = useMemo(() => {
    return products.filter((p: any) => {
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase());
      const matchCat = categoryFilter === 'all' || p.category === categoryFilter || p.cat === categoryFilter;
      return matchSearch && matchCat && p.active;
    });
  }, [products, search, categoryFilter]);

  const featured = products.filter((p: any) => p.featured && p.active);
  const related = (current: any) => products.filter((p: any) => p.id !== current.id && (p.category === current.category || p.cat === current.cat) && p.active).slice(0, 3);

  if (loading) {
    return (
      <section id="p-shop" className="min-h-screen">
        <Container>
          <div className="glass" style={{ padding: 40 }}>
            <span className="eyebrow">Sacred Objects</span>
            <h1>Shop</h1>
            <p>Loading products…</p>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section id="p-shop" className="min-h-screen">
      <Container>
        <div className="glass" style={{ padding: 40 }}>
          <span className="eyebrow">Sacred Objects</span>
          <h1>Shop</h1>
          <p>Cart items: {cartCount}</p>

          {/* Search & filters */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 200px', gap: 16, marginBottom: 24 }}>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products…"
                style={{ width: '100%', padding: 12, borderRadius: 14, border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(5,6,12,0.55)', color: '#fff', fontSize: 15 }}
              />
            </div>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              style={{ width: '100%', padding: 12, borderRadius: 14, border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(5,6,12,0.55)', color: '#fff', fontSize: 15 }}
            >
              <option value="all">All categories</option>
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {/* Featured section */}
          {featured.length > 0 && (
            <div style={{ marginBottom: 30 }}>
              <h2 style={{ fontSize: 22, marginBottom: 12 }}>Featured</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 14 }}>
                {featured.map((p) => (
                  <ProductCard key={p.id} p={p} addToCart={addToCart} />
                ))}
              </div>
            </div>
          )}

          {/* All products */}
          <h2 style={{ fontSize: 26, margin: '24px 0 16px' }}>Products ({filtered.length})</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
            {filtered.map((p) => (
              <ProductCard key={p.id} p={p} addToCart={addToCart} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function salePrice(p: any) { return (p.discountedPrice != null && p.discountedPrice > 0 ? p.discountedPrice : p.price); }
function stockBadge(p: any) {
  if (p.stock === 0) return { text: 'Out of stock', color: '#ff8fa3' };
  if (p.stock <= 5) return { text: `Only ${p.stock} left`, color: '#ff8fa3' };
  return { text: 'In stock', color: '#7fe0b0' };
}

function ProductCard({ p, addToCart }: { p: any; addToCart: (id: number) => void }) {
  const sp = salePrice(p);
  const badge = stockBadge(p);
  const img = (p.images && p.images[0]) || '';

  return (
    <div className="glass" style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 10, position: 'relative' }}>
      {img ? (
        <div style={{ height: 150, borderRadius: 12, overflow: 'hidden', background: 'rgba(255,255,255,0.05)' }}>
          <img src={img} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      ) : null}
      <div style={{ fontWeight: 600, fontSize: 15 }}>{p.name}</div>
      <div style={{ color: '#9aa3bd', fontSize: 12, marginTop: 2 }}>{p.category || p.cat}</div>
      <div style={{ fontSize: 17, color: '#d9b75c', fontWeight: 600, marginTop: 6 }}>
        {money(sp)}
        {p.compare && p.compare > sp && <span style={{ fontSize: 13, color: '#9aa3bd', marginLeft: 8, textDecoration: 'line-through' }}>{money(p.compare)}</span>}
        {p.discountedPrice != null && p.discountedPrice > 0 && <span style={{ fontSize: 12, color: '#7fe0b0', marginLeft: 8 }}>Sale</span>}
      </div>
      <div style={{ fontSize: 12, color: badge.color, marginTop: 4 }}>{badge.text}</div>
      <button
        className="btn btn-line btn-sm"
        onClick={() => addToCart(p.id)}
        disabled={p.stock === 0}
        style={{ marginTop: 8, width: '100%' }}
      >
        {p.stock === 0 ? 'Out of stock' : 'Add to cart'}
      </button>
    </div>
  );
}
