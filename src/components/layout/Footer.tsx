'use client';

import Link from 'next/link';

export function Footer() {
  return (
    <footer>
      <div style={{ maxWidth: 1320, margin: '0 auto', padding: '0 24px', width: '100%' }}>
        <div className="fg">
          <div>
            <div className="brand" style={{ marginBottom: '12px' }}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3">
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="12" r="3" />
                <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
              </svg>
              Tattva Sangam
            </div>
            <p style={{ color: 'var(--muted)', fontSize: '14px', maxWidth: '320px' }}>
              A house of spiritual guidance. Readings, Vastu, practice and sacred objects, offered with honesty.
            </p>
          </div>
          <div>
            <h4>Paths</h4>
            <Link href="/astrology">Astrology</Link>
            <Link href="/tarot">Tarot</Link>
            <Link href="/vastu">Vastu</Link>
            <Link href="/tantra">Tantra</Link>
            <Link href="/hoodoo">Hoodoo</Link>
            <Link href="/demonology">Demonology</Link>
          </div>
          <div>
            <h4>Shelf</h4>
            <Link href="/shop">Sacred objects</Link>
            <Link href="/track">Track order</Link>
            <Link href="/shipping-policy">Shipping policy</Link>
            <Link href="/refund-policy">Refund policy</Link>
          </div>
          <div>
            <h4>House</h4>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/disclaimer">Disclaimer</Link>
            <Link href="/admin">Admin</Link>
          </div>
        </div>
        <div className="disc">
          All consultations and products are offered for spiritual guidance.
          They are not a substitute for medical, legal, psychological or financial advice.
          No outcome is guaranteed. 18+ only. © 2026 Tattva Sangam.
        </div>
      </div>
    </footer>
  );
}
