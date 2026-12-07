'use client';

import { Container } from '@/components/layout/Container';
import { DisclaimerStrip } from '@/components/ui/DisclaimerStrip';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <Container>
      <div style={{ padding: '60px 0', maxWidth: 800, margin: '0 auto' }}>
        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 42, fontWeight: 300, marginBottom: 24, color: 'var(--text)' }}>
          About Tattva Sangam
        </h1>
        <p style={{ fontSize: 18, color: 'var(--muted)', lineHeight: 1.8, marginBottom: 24 }}>
          Tattva Sangam is a house of spiritual guidance dedicated to six paths of ancient wisdom:
          Astrology, Tarot, Vastu Shastra, Tantra, Hoodoo, and Demonology. We operate with honesty
          and integrity, treating guidance as a sacred service rather than a commercial transaction.
        </p>

        <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, fontWeight: 300, margin: '40px 0 16px', color: 'var(--text)' }}>
          Our Ethical Vows
        </h2>
        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 40 }}>
          <li style={{ padding: 20, borderRadius: 16, border: '1px solid var(--line2)', background: 'rgba(255,255,255,0.03)' }}>
            <strong style={{ color: 'var(--gold)' }}>1. No guaranteed results:</strong> We provide clarity, insight, and perspective, not absolute guarantees of future outcomes.
          </li>
          <li style={{ padding: 20, borderRadius: 16, border: '1px solid var(--line2)', background: 'rgba(255,255,255,0.03)' }}>
            <strong style={{ color: 'var(--gold)' }}>2. No work on another's will:</strong> We respect free will completely and never perform or counsel interference in another person's sovereign choice.
          </li>
          <li style={{ padding: 20, borderRadius: 16, border: '1px solid var(--line2)', background: 'rgba(255,255,255,0.03)' }}>
            <strong style={{ color: 'var(--gold)' }}>3. Written notes after every session:</strong> Every reading or consultation is followed by comprehensive written notes for your reflection.
          </li>
          <li style={{ padding: 20, borderRadius: 16, border: '1px solid var(--line2)', background: 'rgba(255,255,255,0.03)' }}>
            <strong style={{ color: 'var(--gold)' }}>4. Professional referral when needed:</strong> When medical, legal, or psychological expertise is required, we actively refer you to qualified professionals.
          </li>
        </ul>

        <div style={{ display: 'flex', gap: 16, marginTop: 40 }}>
          <Link href="/contact" className="btn btn-gold">Contact Us</Link>
          <Link href="/shop" className="btn btn-line">Explore Sacred Objects</Link>
        </div>

        <div style={{ marginTop: 60 }}>
          <DisclaimerStrip />
        </div>
      </div>
    </Container>
  );
}
