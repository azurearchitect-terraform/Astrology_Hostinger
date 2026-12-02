'use client';

import { useApp } from '@/lib/AppContext';
import { ZODIAC_GLYPHS, SIGNS } from '@/lib/utils';
import { art } from '@/lib/utils';
import { Container } from '@/components/layout/Container';

export default function AstrologyPage() {
  const { toast, setToast } = useApp();

  return (
    <section id="p-astrology" className="min-h-screen">
      <Container>
        <div className="glass" style={{ padding: 40 }}>
        <span className="eyebrow">Astrology</span>
        <h1>Vedic Astrology Readings</h1>
        <p className="lead">
          Get clarity on your life path with a personalized birth chart reading. Planetary positions at your time of birth reveal your strengths, challenges, and the timing of key events.
        </p>

        <h2 style={{ fontSize: 28, margin: '32px 0 16px' }}>Your Zodiac Sign</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 32 }}>
          {SIGNS.map((sign, i) => (
            <div
              key={sign}
              className="glass"
              style={{ padding: 16, textAlign: 'center', cursor: 'pointer' }}
              onClick={() =>
                setToast({ message: `${sign} reading selected.`, visible: true })
              }
            >
              <div style={{ fontSize: 24, marginBottom: 8 }}>{ZODIAC_GLYPHS[i]}</div>
              <div style={{ fontWeight: 600 }}>{sign}</div>
            </div>
          ))}
        </div>

        <h2 style={{ fontSize: 28, margin: '32px 0 16px' }}>Reading Options</h2>
        <div style={{ display: 'grid', gap: 14 }}>
          {[
            { label: '15 min quick reading', price: '₹499', dur: 15 },
            { label: '30 min detailed reading', price: '₹999', dur: 30 },
            { label: '60 min full consultation', price: '₹1,799', dur: 60 },
          ].map((r) => (
            <div
              key={r.label}
              className="glass"
              style={{ padding: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
            >
              <span>{r.label}</span>
              <span style={{ color: '#d9b75c', fontWeight: 600 }}>{r.price}</span>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 32 }}>
          <button className="btn btn-gold" onClick={() => window.location.href = '/astrology?book=astro'}>
            Book an Astrology Reading
          </button>
        </div>
      </Container>
    </section>
  );
}
