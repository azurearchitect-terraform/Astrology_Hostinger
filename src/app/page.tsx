import Link from 'next/link';
import { ZodiacWheel } from '@/components/ui/ZodiacWheel';
import { MoonPhase } from '@/components/ui/MoonPhase';
import { Container } from '@/components/layout/Container';
import { DisclaimerStrip } from '@/components/ui/DisclaimerStrip';

const PATHS = [
  { label: 'Astrology', href: '/astrology', forLabel: 'Life path & timing', color: 'var(--accent-astrology)' },
  { label: 'Tarot', href: '/tarot', forLabel: 'Hidden influences', color: '#c79bf8' },
  { label: 'Vastu', href: '/vastu', forLabel: 'Space & environment', color: '#8fd6a6' },
  { label: 'Tantra', href: '/tantra', forLabel: 'Energy & ritual', color: '#f5a6bd' },
  { label: 'Hoodoo', href: '/hoodoo', forLabel: 'Protection & clearing', color: '#ffad65' },
  { label: 'Demonology', href: '/demonology', forLabel: 'Study & boundaries', color: '#89c1e4' },
];

const PRODUCTS = [
  { name: 'Sri Yantra (copper)', price: '₹1,499', stock: 'In stock', category: 'Yantra' },
  { name: 'Yellow Sapphire 5 ratti', price: '₹7,999', stock: 'Only 3 left', category: 'Gemstone' },
  { name: '5 Mukhi Rudraksha mala', price: '₹699', stock: 'In stock', category: 'Rudraksha' },
  { name: 'Van Van oil 30 ml', price: '₹449', stock: 'In stock', category: 'Oil' },
];

const TESTIMONIALS = [
  { quote: 'The reading brought such clarity to my career crossroads — I felt heard, not sold to.', name: 'Aditi Mehta', city: 'Pune, India', service: 'Astrology reading' },
  { quote: 'A quiet, wise space. The Tarot spread reflected exactly what I needed to see.', name: 'Rohan Kapoor', city: 'Delhi, India', service: 'Tarot reading' },
  { quote: 'Honest Vastu guidance with practical steps — no fear, no expensive remedies.', name: 'Sneha Rao', city: 'Chennai, India', service: 'Vastu consultation' },
];

export const metadata = {
  title: 'Tattva Sangam | Astrology, Tarot, Vastu, Tantra, Hoodoo, Demonology',
  description: 'A house of spiritual guidance. Astrology and Tarot readings, Vastu for your space, respectful study of Tantra, Hoodoo and Demonology. Consult, book, find sacred objects.',
};

export default function HomePage() {
  return (
    <section id="p-home" className="min-h-screen">
      <Container>
        {/* Hero */}
        <div className="hero-section">
          <div className="hero-content">
            <span className="hero-eyebrow">A house of spiritual guidance</span>
            <h1 className="hero-headline">
              Tattva Sangam: Astrology, Spirituality, and Vedic Wisdom
            </h1>
            <p className="hero-eyebrow" style={{ fontStyle: 'italic', marginTop: 4, marginBottom: 12 }}>Six paths of ancient wisdom</p>
            <p className="hero-lead">
              Six paths — Astrology, Tarot, Vastu Shastra, Tantra, Hoodoo, and Demonology —
              offered with honesty by a practitioner who treats guidance as a service, not a
              transaction. Commerce comes second; your question comes first.
            </p>
            <div className="hero-actions">
              <Link href="/astrology" className="btn btn-gold">
                Find your path
              </Link>
              <Link href="/contact" className="btn btn-line btn-sm">Ask a free question</Link>
            </div>
            <div style={{ marginTop: 16, fontSize: 13, color: 'var(--muted)' }}>
              <Link href="/about" style={{ marginRight: 20 }}>About</Link>
              <Link href="/contact" style={{ marginRight: 20 }}>Contact</Link>
              <Link href="/terms" style={{ marginRight: 20 }}>Terms</Link>
              <Link href="/privacy">Privacy</Link>
            </div>
            <div className="hero-labels">
              {PATHS.map((p) => (
                <span key={p.href} className="hero-label">{p.label}</span>
              ))}
            </div>
          </div>
          <div className="hero-visual">
            <div style={{ position: 'relative', width: 300, height: 300 }}>
              <ZodiacWheel size={300} duration={80} />
              <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 5, width: 56, height: 56 }}>
                <MoonPhase />
              </div>
            </div>
          </div>
        </div>

        {/* Tonight's Sky */}
        <div className="todays-sky">
          <div className="sky-cell">
            <span className="sky-cell-label">Moon tonight</span>
            <span className="sky-cell-value">Waxing Gibbous</span>
            <span className="sky-cell-note">Sun in Sagittarius</span>
          </div>
          <div className="sky-cell">
            <span className="sky-cell-label">Card of the day</span>
            <span className="sky-cell-value">The Star</span>
            <span className="sky-cell-note">Hope, renewal</span>
          </div>
          <div className="sky-cell">
            <span className="sky-cell-label">Guide's note</span>
            <span className="sky-cell-value">Evening clarity</span>
            <span className="sky-cell-note">Sit with your question before asking it.</span>
          </div>
          <div className="sky-cell">
            <span className="sky-cell-label">Recommended</span>
            <span className="sky-cell-value">Tarot</span>
            <span className="sky-cell-note">Three-card spread</span>
          </div>
        </div>

        {/* Six Paths */}
        <section className="paths-section">
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 34, fontWeight: 300, marginBottom: 24, color: 'var(--text)', textAlign: 'center' }}>Paths of guidance</h2>
          <div className="paths-grid">
            {PATHS.map((p) => (
              <Link key={p.href} href={p.href} className={`path-card path-${p.href.replace('/', '')}`} style={{ borderColor: p.color }}>
                <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.6" style={{ width: 44, height: 44, marginBottom: 16, color: p.color }}>
                  <circle cx="32" cy="32" r="24" />
                  <path d="M32 14v36M14 32l36-36M14 32l36 36" strokeDasharray="6 4" />
                </svg>
                <h3 className="path-title">{p.label}</h3>
                <p className="path-desc">{p.forLabel}</p>
                <span className="path-for-label">For: {p.forLabel}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Meet Your Guide */}
        <div className="guide-section" style={{ margin: '80px 0' }}>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 34, fontWeight: 300, marginBottom: 16, color: 'var(--text)', textAlign: 'center' }}>Meet your guide</h2>
          <div style={{ maxWidth: 1000, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 400px', gap: 40, alignItems: 'center' }}>
            <div>
              <p style={{ fontSize: 16, color: 'var(--muted)', lineHeight: 1.8, marginBottom: 24 }}>
                I work with Astrology, Tarot, and Vastu as tools for clarity — never as promises
                of what must be. Every session ends with written notes, and every reading honours
                your free will. I do not guarantee outcomes, I do not work on another's will, and
                I refer to medical or legal professionals when that is what you need.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 30 }}>
                <div style={{ padding: '20px 18px', borderRadius: 18, border: '1px solid var(--line2)', background: 'rgba(255,255,255,0.03)', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <span style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--gold)', fontWeight: 600, display: 'block' }}>Vow 1</span>
                  <span style={{ fontSize: 14, color: 'var(--text)', lineHeight: 1.6 }}>No guaranteed results</span>
                </div>
                <div style={{ padding: '20px 18px', borderRadius: 18, border: '1px solid var(--line2)', background: 'rgba(255,255,255,0.03)', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <span style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--gold)', fontWeight: 600, display: 'block' }}>Vow 2</span>
                  <span style={{ fontSize: 14, color: 'var(--text)', lineHeight: 1.6 }}>No work on another's will</span>
                </div>
                <div style={{ padding: '20px 18px', borderRadius: 18, border: '1px solid var(--line2)', background: 'rgba(255,255,255,0.03)', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <span style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--gold)', fontWeight: 600, display: 'block' }}>Vow 3</span>
                  <span style={{ fontSize: 14, color: 'var(--text)', lineHeight: 1.6 }}>Written notes after every session</span>
                </div>
                <div style={{ padding: '20px 18px', borderRadius: 18, border: '1px solid var(--line2)', background: 'rgba(255,255,255,0.03)', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <span style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--gold)', fontWeight: 600, display: 'block' }}>Vow 4</span>
                  <span style={{ fontSize: 14, color: 'var(--text)', lineHeight: 1.6 }}>Referral to a doctor when needed</span>
                </div>
              </div>
            </div>
            <div className="hero-visual" style={{ height: 280 }}>
              <div style={{ width: 100, height: 100, borderRadius: '50%', border: '2px solid var(--gold)', margin: '0 auto 16px' }} />
              <p style={{ fontSize: 15, color: 'var(--muted)', textAlign: 'center', margin: 0 }}>
                Portrait of your guide — offered with honesty
              </p>
            </div>
          </div>
          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <Link href="/astrology?book=astro" className="btn btn-gold">
              Book a 15, 30 or 60 minute reading
            </Link>
          </div>
        </div>

        {/* Testimonials */}
        <section className="testimonial-section">
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 34, fontWeight: 300, marginBottom: 32, color: 'var(--text)', textAlign: 'center' }}>What seekers say</h2>
          <div className="testimonial-grid">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="testimonial-card">
                <p className="testimonial-quote">&ldquo;{t.quote}&rdquo;</p>
                <div className="testimonial-author">{t.name}</div>
                <div className="testimonial-city">{t.city}</div>
                <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 6 }}>{t.service}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Sacred Objects Teaser */}
        <section className="shop-teaser" style={{ margin: '80px 0' }}>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 34, fontWeight: 300, marginBottom: 24, color: 'var(--text)', textAlign: 'center' }}>Sacred objects</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
            {PRODUCTS.map((p, i) => (
              <div key={i} className="glass" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 2 }}>{p.category}</div>
                <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--text)' }}>{p.name}</div>
                <div style={{ fontSize: 17, color: 'var(--gold)', fontWeight: 600 }}>{p.price}</div>
                <div style={{ fontSize: 12, color: '#7fe0b0', marginTop: 4 }}>{p.stock}</div>
                <Link href="/shop" className="btn btn-line btn-sm" style={{ marginTop: 8, width: '100%', textAlign: 'center' }}>View on shelf</Link>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <Link href="/shop" className="btn btn-line btn-sm">See the full shelf</Link>
          </div>
        </section>

        {/* Free Consultation Form */}
        <section id="free-question" className="consultation-section" style={{ margin: '80px 0' }}>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 34, fontWeight: 300, marginBottom: 24, color: 'var(--text)', textAlign: 'center' }}>Ask a free question</h2>
          <div className="consultation-form">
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
          </div>
          <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 12, marginBottom: 40 }}>
            <a href="mailto:contact@tattvasangam.com">contact@tattvasangam.com</a> |
            <a href="tel:+919876543210">+91 98765 43210</a>
          </div>

          {/* Trust & Navigation Links */}
          <div style={{ margin: '40px 0', textAlign: 'center', padding: '30px', borderRadius: 20, border: '1px solid var(--line2)', background: 'rgba(255,255,255,0.02)' }}>
            <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 24, fontWeight: 300, marginBottom: 16, color: 'var(--text)' }}>
              About, Contact & Legal Information
            </h3>
            <p style={{ fontSize: 14, color: 'var(--muted)', marginBottom: 20 }}>
              Learn more about our practice, get in touch, or review our terms and privacy policy.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 16, flexWrap: 'wrap' }}>
              <Link href="/about" className="btn btn-line btn-sm">About Us</Link>
              <Link href="/contact" className="btn btn-line btn-sm">Contact Us</Link>
              <Link href="/terms" className="btn btn-line btn-sm">Terms of Service</Link>
              <Link href="/privacy" className="btn btn-line btn-sm">Privacy Policy</Link>
            </div>
          </div>

          <DisclaimerStrip />
        </section>
      </Container>
    </section>
  );
}
