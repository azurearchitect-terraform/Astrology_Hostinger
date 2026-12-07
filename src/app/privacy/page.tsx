'use client';

import { Container } from '@/components/layout/Container';
import { DisclaimerStrip } from '@/components/ui/DisclaimerStrip';

export default function PrivacyPage() {
  return (
    <Container>
      <div style={{ padding: '60px 0', maxWidth: 800, margin: '0 auto' }}>
        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 42, fontWeight: 300, marginBottom: 24, color: 'var(--text)' }}>
          Privacy Policy
        </h1>
        <div style={{ fontSize: 16, color: 'var(--muted)', lineHeight: 1.8, display: 'flex', flexDirection: 'column', gap: 20 }}>
          <p>
            At Tattva Sangam, we respect your privacy and protect your personal information with utmost care.
          </p>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 24, fontWeight: 300, color: 'var(--text)', marginTop: 20 }}>
            1. Information Collection
          </h2>
          <p>
            We collect personal details (such as name, mobile number, and email address) only when voluntarily provided by you through our consultation or contact forms. Birth details provided for astrological readings are used solely for generating insights and are never stored publicly or shared.
          </p>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 24, fontWeight: 300, color: 'var(--text)', marginTop: 20 }}>
            2. Confidentiality
          </h2>
          <p>
            All inquiries, consultation notes, and personal readings remain strictly confidential between you and your guide. We do not sell, trade, or transfer your information to outside parties.
          </p>
        </div>

        <div style={{ marginTop: 60 }}>
          <DisclaimerStrip />
        </div>
      </div>
    </Container>
  );
}
