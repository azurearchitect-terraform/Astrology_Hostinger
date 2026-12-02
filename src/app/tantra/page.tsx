'use client';

import { useApp } from '@/lib/AppContext';
import { Container } from '@/components/layout/Container';

export default function TantraPage() {
  const { toast, setToast } = useApp();

  return (
    <section id="p-tantra" className="min-h-screen">
      <Container>
        <div className="glass" style={{ padding: 40 }}>
        <span className="eyebrow">Tantra</span>
        <h1>Tantric Guidance</h1>
        <p className="lead">
          Respectful study of Tantra — energy work, mantra, and ritual practices for spiritual growth and personal transformation. All guidance is educational and traditional in nature.
        </p>

        <div style={{ marginTop: 32, background: 'rgba(217, 183, 92, 0.08)', border: '1px solid rgba(217, 183, 92, 0.22)', borderRadius: 16, padding: 24 }}>
          <h2 style={{ fontSize: 20, marginBottom: 12 }}>What to Expect</h2>
          <ul style={{ paddingLeft: 20, color: '#9aa3bd', lineHeight: 2 }}>
            <li>Introduction to mantra and japa practice</li>
            <li>Energy center awareness and breathing</li>
            <li>Traditional puja and ritual guidance</li>
            <li>Personalized sadhana recommendations</li>
          </ul>
        </div>

        <div style={{ marginTop: 32 }}>
          <button className="btn btn-gold" onClick={() => setToast({ message: 'Tantra consultation booking coming soon.', visible: true })}>
            Book a Tantra Session
          </button>
        </div>
      </Container>
    </section>
  );
}
