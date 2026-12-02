'use client';

import { useApp } from '@/lib/AppContext';
import { ARCANA, art } from '@/lib/utils';
import { Container } from '@/components/layout/Container';

export default function TarotPage() {
  const { toast, setToast } = useApp();

  return (
    <section id="p-tarot" className="min-h-screen">
      <Container>
        <div className="glass" style={{ padding: 40 }}>
        <span className="eyebrow">Tarot</span>
        <h1>Tarot Readings</h1>
        <p className="lead">
          The cards speak to what lies beneath the surface. A tarot reading reveals hidden influences, upcoming opportunities, and the energy surrounding your question.
        </p>

        <h2 style={{ fontSize: 28, margin: '32px 0 16px' }}>Choose Your Spread</h2>
        <div style={{ display: 'grid', gap: 14 }}>
          {[
            { label: 'Single Card Pull', price: '₹399', desc: 'One card for quick guidance' },
            { label: 'Three Card Spread', price: '₹799', desc: 'Past, present, future' },
            { label: 'Celtic Cross', price: '₹1,499', desc: 'Full 10-card detailed reading' },
          ].map((r) => (
            <div
              key={r.label}
              className="glass"
              style={{ padding: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
            >
              <div>
                <div style={{ fontWeight: 600 }}>{r.label}</div>
                <div style={{ fontSize: 13, color: '#9aa3bd' }}>{r.desc}</div>
              </div>
              <span style={{ color: '#d9b75c', fontWeight: 600 }}>{r.price}</span>
            </div>
          ))}
        </div>

        <h2 style={{ fontSize: 28, margin: '40px 0 16px' }}>Major Arcana</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
          {ARCANA.map(([name, up, rev]) => (
            <div
              key={name}
              className="glass"
              style={{ padding: 12, textAlign: 'center', fontSize: 13 }}
              onClick={() => setToast({ message: `${name}: ${up}`, visible: true })}
            >
              {name}
            </div>
          ))}
        </div>

        <div style={{ marginTop: 32 }}>
          <button className="btn btn-gold" onClick={() => window.location.href = '/tarot?book=tarot'}>
            Book a Tarot Reading
          </button>
        </div>
      </Container>
    </section>
  );
}
