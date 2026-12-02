'use client';

import { useApp } from '@/lib/AppContext';
import { Container } from '@/components/layout/Container';

export default function DemonologyPage() {
  const { toast, setToast } = useApp();

  return (
    <section id="p-demonology" className="min-h-screen">
      <Container>
        <div className="glass" style={{ padding: 40 }}>
        <span className="eyebrow">Demonology</span>
        <h1>Demonology Study</h1>
        <p className="lead">
          Academic and historical study of demonology — names, sigils, hierarchies, and folklore from various traditions. This section is for educational and research purposes only.
        </p>

        <div style={{ marginTop: 32, background: 'rgba(217, 183, 92, 0.08)', border: '1px solid rgba(217, 183, 92, 0.22)', borderRadius: 16, padding: 24 }}>
          <h2 style={{ fontSize: 20, marginBottom: 12 }}>Important Notice</h2>
          <p style={{ color: '#9aa3bd', lineHeight: 1.8 }}>
            This content is provided for historical and comparative religious studies. It does not endorse or encourage any harmful practices. Approach all material with discernment and respect.
          </p>
        </div>

        <div style={{ marginTop: 32 }}>
          <button className="btn btn-gold" onClick={() => setToast({ message: 'Demonology study materials available on request.', visible: true })}>
            Request Study Materials
          </button>
        </div>
      </Container>
    </section>
  );
}
