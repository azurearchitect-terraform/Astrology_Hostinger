'use client';

import { Container } from '@/components/layout/Container';
import { DisclaimerStrip } from '@/components/ui/DisclaimerStrip';

export default function TermsPage() {
  return (
    <Container>
      <div style={{ padding: '60px 0', maxWidth: 800, margin: '0 auto' }}>
        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 42, fontWeight: 300, marginBottom: 24, color: 'var(--text)' }}>
          Terms & Ethical Disclaimer
        </h1>
        <div style={{ fontSize: 16, color: 'var(--muted)', lineHeight: 1.8, display: 'flex', flexDirection: 'column', gap: 20 }}>
          <p>
            Welcome to Tattva Sangam. By accessing our website, booking readings, or purchasing sacred objects, you agree to our ethical standards and terms of service.
          </p>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 24, fontWeight: 300, color: 'var(--text)', marginTop: 20 }}>
            1. Nature of Services
          </h2>
          <p>
            All spiritual guidance, astrology readings, tarot interpretations, Vastu consultations, and related services provided by Tattva Sangam are for guidance, reflection, and educational purposes only. They do not constitute legal, medical, financial, or professional advice.
          </p>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 24, fontWeight: 300, color: 'var(--text)', marginTop: 20 }}>
            2. Client Responsibility
          </h2>
          <p>
            You retain full sovereign free will and responsibility for your own life choices and actions. We do not guarantee future events or outcomes.
          </p>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 24, fontWeight: 300, color: 'var(--text)', marginTop: 20 }}>
            3. Privacy & Confidentiality
          </h2>
          <p>
            Your personal details, birth data, and inquiries are kept strictly confidential and are never shared with third parties or outside services.
          </p>
        </div>

        <div style={{ marginTop: 60 }}>
          <DisclaimerStrip />
        </div>
      </div>
    </Container>
  );
}
