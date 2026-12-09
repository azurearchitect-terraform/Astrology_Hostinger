'use client';

import Link from 'next/link';

export function ConsultationForm() {
  return (
    <form
      {...{
        toolname: 'askQuestion',
        tooldescription: 'Submit a spiritual guidance question or inquiry to Tattva Sangam',
      } as any}
      onSubmit={(e) => e.preventDefault()}
      className="consultation-form"
    >
      <div className="consultation-grid">
        <input type="text" placeholder="Your name" style={{ width: '100%', padding: 13, borderRadius: 14, border: '1px solid var(--line2)', background: 'rgba(5,6,12,0.55)', color: '#fff', fontSize: 15 }} />
        <input type="tel" placeholder="Mobile number" style={{ width: '100%', padding: 13, borderRadius: 14, border: '1px solid var(--line2)', background: 'rgba(5,6,12,0.55)', color: '#fff', fontSize: 15 }} />
      </div>
      <input type="email" placeholder="Email address" style={{ width: '100%', padding: 13, borderRadius: 14, border: '1px solid var(--line2)', background: 'rgba(5,6,12,0.55)', color: '#fff', fontSize: 15, marginBottom: 20 }} />
      <textarea placeholder="What would you like to ask?" rows={4} style={{ width: '100%', padding: 13, borderRadius: 14, border: '1px solid var(--line2)', background: 'rgba(5,6,12,0.55)', color: '#fff', fontSize: 15, marginBottom: 16 }} />
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 20 }}>
        <input type="checkbox" id="consent-18" style={{ width: 'auto', marginTop: 4 }} />
        <label htmlFor="consent-18" style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.6, cursor: 'pointer' }}>
          I am 18+ and consent to share my details for a free guidance response.
        </label>
      </div>
      <Link href="/contact" className="btn btn-gold btn-sm" style={{ width: '100%', display: 'block', textAlign: 'center' }}>Send your question</Link>
    </form>
  );
}
