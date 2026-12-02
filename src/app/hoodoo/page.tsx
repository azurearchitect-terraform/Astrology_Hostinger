'use client';

import { useApp } from '@/lib/AppContext';
import { Container } from '@/components/layout/Container';

export default function HoodooPage() {
  const { toast, setToast } = useApp();

  return (
    <section id="p-hoodoo" className="min-h-screen">
      <Container>
        <div className="glass" style={{ padding: 40 }}>
        <span className="eyebrow">Hoodoo</span>
        <h1>Hoodoo & Rootwork</h1>
        <p className="lead">
          Traditional African American folk magic — candle work, oils, powders, and spiritual supplies for protection, attraction, and clearing. All items and guidance are for spiritual and educational use.
        </p>

        <div style={{ marginTop: 32, background: 'rgba(217, 183, 92, 0.08)', border: '1px solid rgba(217, 183, 92, 0.22)', borderRadius: 16, padding: 24 }}>
          <h2 style={{ fontSize: 20, marginBottom: 12 }}>Featured Items</h2>
          <ul style={{ paddingLeft: 20, color: '#9aa3bd', lineHeight: 2 }}>
            <li>Fixed Road Opener candle — ₹349</li>
            <li>Black protection candle — ₹299</li>
            <li>Van Van oil 30 ml — ₹449</li>
            <li>Cleansing bath kit — ₹799</li>
          </ul>
        </div>

        <div style={{ marginTop: 32 }}>
          <button className="btn btn-gold" onClick={() => setToast({ message: 'Hoodoo consultation booking coming soon.', visible: true })}>
            Book a Hoodoo Reading
          </button>
        </div>
      </Container>
    </section>
  );
}
