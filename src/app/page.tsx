'use client';

import { useApp } from '@/lib/AppContext';
import { useEffect, useState } from 'react';
import { money } from '@/lib/utils';
import { Container } from '@/components/layout/Container';

export default function HomePage() {
  const { products: ctxProducts, addToCart, cart } = useApp();
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const res = await fetch('/api/products');
        const data = await res.json();
        if (mounted) setProducts(Array.isArray(data) ? data : ctxProducts);
      } catch {
        if (mounted) setProducts(ctxProducts);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => { mounted = false; };
  }, [ctxProducts]);

  const featured = products.filter((p: any) => p.featured && p.active);

  if (loading) {
    return (
      <section id="p-home" className="min-h-screen">
        <Container>
          <div className="glass" style={{ padding: 40 }}>
            <span className="eyebrow">Tattva Sangam - Astrology, Tarot, Vastu</span>
            <h1>Spiritual Guidance Website</h1>
            <p>Loading…</p>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section id="p-home" className="min-h-screen">
      <Container>
        <div className="glass" style={{ padding: 40 }}>
          <span className="eyebrow">Tattva Sangam - Astrology, Tarot, Vastu</span>
          <h1>Spiritual Guidance Website</h1>
          <p>Cart items: {cartCount}</p>

          {featured.length > 0 && (
            <div style={{ marginTop: 32 }}>
              <h2 style={{ fontSize: 26, marginBottom: 16 }}>Featured Products</h2>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
                  gap: 16,
                }}
              >
                {featured.map((p) => (
                  <div key={p.id} className="glass" style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <div style={{ fontWeight: 600, fontSize: 15 }}>{p.name}</div>
                    <div style={{ color: '#9aa3bd', fontSize: 12 }}>{p.category || p.cat}</div>
                    <div style={{ fontSize: 17, color: '#d9b75c', fontWeight: 600 }}>{money(p.discountedPrice != null && p.discountedPrice > 0 ? p.discountedPrice : p.price)}</div>
                    <button
                      className="btn btn-line btn-sm"
                      onClick={() => addToCart(p.id)}
                      disabled={p.stock === 0}
                    >
                      {p.stock === 0 ? 'Out of stock' : 'Add to cart'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <h2 style={{ fontSize: 26, margin: '32px 0 16px' }}>All Products ({products.length})</h2>
          <div style={{ display: 'grid', gap: 16 }}>
            {products.map((p) => (
              <div key={p.id} className="glass" style={{ padding: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>{p.name} - ₹{p.price}</span>
                <button className="btn btn-line btn-sm" onClick={() => addToCart(p.id)} disabled={p.stock === 0}>
                  {p.stock === 0 ? 'Out of stock' : 'Add to cart'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
