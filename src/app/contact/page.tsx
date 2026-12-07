'use client';

import { Container } from '@/components/layout/Container';
import { DisclaimerStrip } from '@/components/ui/DisclaimerStrip';
import { useState } from 'react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <Container>
      <div style={{ padding: '60px 0', maxWidth: 800, margin: '0 auto' }}>
        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 42, fontWeight: 300, marginBottom: 16, color: 'var(--text)' }}>
          Contact Tattva Sangam
        </h1>
        <p style={{ fontSize: 16, color: 'var(--muted)', lineHeight: 1.8, marginBottom: 32 }}>
          Have a question or want to book a session? Reach out directly or send us a message below.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 40 }}>
          <div style={{ padding: 24, borderRadius: 18, border: '1px solid var(--line2)', background: 'rgba(255,255,255,0.03)' }}>
            <span style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--gold)', display: 'block', marginBottom: 8 }}>Email Us</span>
            <a href="mailto:contact@tattvasangam.com" style={{ fontSize: 18, color: '#fff', textDecoration: 'underline' }}>
              contact@tattvasangam.com
            </a>
          </div>
          <div style={{ padding: 24, borderRadius: 18, border: '1px solid var(--line2)', background: 'rgba(255,255,255,0.03)' }}>
            <span style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--gold)', display: 'block', marginBottom: 8 }}>Call / WhatsApp</span>
            <a href="tel:+919876543210" style={{ fontSize: 18, color: '#fff', textDecoration: 'underline' }}>
              +91 98765 43210
            </a>
          </div>
        </div>

        <div style={{ padding: 32, borderRadius: 20, border: '1px solid var(--line2)', background: 'rgba(255,255,255,0.02)' }}>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 26, fontWeight: 300, marginBottom: 20, color: 'var(--text)' }}>
            Send an Inquiry
          </h2>
          {submitted ? (
            <div style={{ padding: 20, background: 'rgba(127,224,176,0.1)', border: '1px solid #7fe0b0', borderRadius: 12, color: '#7fe0b0', textAlign: 'center' }}>
              Thank you for reaching out. We will get back to you shortly.
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <input type="text" placeholder="Your Name" required style={{ padding: 13, borderRadius: 14, border: '1px solid var(--line2)', background: 'rgba(5,6,12,0.55)', color: '#fff', fontSize: 15 }} />
              <input type="email" placeholder="Email Address" required style={{ padding: 13, borderRadius: 14, border: '1px solid var(--line2)', background: 'rgba(5,6,12,0.55)', color: '#fff', fontSize: 15 }} />
              <input type="tel" placeholder="Mobile Number" style={{ padding: 13, borderRadius: 14, border: '1px solid var(--line2)', background: 'rgba(5,6,12,0.55)', color: '#fff', fontSize: 15 }} />
              <textarea placeholder="Your Message or Inquiry" rows={5} required style={{ padding: 13, borderRadius: 14, border: '1px solid var(--line2)', background: 'rgba(5,6,12,0.55)', color: '#fff', fontSize: 15 }} />
              <button type="submit" className="btn btn-gold">Send Message</button>
            </form>
          )}
        </div>

        <div style={{ marginTop: 60 }}>
          <DisclaimerStrip />
        </div>
      </div>
    </Container>
  );
}
