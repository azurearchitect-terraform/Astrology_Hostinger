'use client';

import { useApp } from '@/lib/AppContext';
import { VAUSTU_ZONES } from '@/lib/utils';
import { Container } from '@/components/layout/Container';

export default function VastuPage() {
  const { toast, setToast } = useApp();

  return (
    <section id="p-vastu" className="min-h-screen">
      <Container>
        <div className="glass" style={{ padding: 40 }}>
        <span className="eyebrow">Vastu</span>
        <h1>Vastu Shastra Consultation</h1>
        <p className="lead">
          Align your living and working spaces with the five elements. Vastu consultation helps remove energetic blockages and invites prosperity, health, and harmony into your home or office.
        </p>

        <h2 style={{ fontSize: 28, margin: '32px 0 16px' }}>Vastu Zones</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14 }}>
          {VAUSTU_ZONES.map(([zone, element, desc]) => (
            <div
              key={zone}
              className="glass"
              style={{ padding: 16 }}
              onClick={() => setToast({ message: `${zone} - ${element}`, visible: true })}
            >
              <div style={{ fontWeight: 600, color: '#d9b75c' }}>{zone}</div>
              <div style={{ fontSize: 12, color: '#9aa3bd', marginTop: 4 }}>{element}</div>
              <div style={{ fontSize: 13, marginTop: 6 }}>{desc}</div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 32 }}>
          <button className="btn btn-gold" onClick={() => window.location.href = '/vastu?book=vastu'}>
            Book a Vastu Consultation
          </button>
        </div>
      </Container>
    </section>
  );
}
