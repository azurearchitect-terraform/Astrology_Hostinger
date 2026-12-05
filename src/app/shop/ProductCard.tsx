'use client';

import { money } from '@/lib/utils';
import { useApp } from '@/lib/AppContext';

function salePrice(p: any) { return (p.discountedPrice != null && p.discountedPrice > 0 ? p.discountedPrice : p.price); }
function stockBadge(p: any) {
  if (p.stock === 0) return { text: 'Out of stock', color: '#ff8fa3' };
  if (p.stock <= 5) return { text: `Only ${p.stock} left`, color: '#ff8fa3' };
  return { text: 'In stock', color: '#7fe0b0' };
}

export function ProductCard({ p, addToCart }: { p: any; addToCart: (id: number) => void }) {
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