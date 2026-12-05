'use client';

import { Container } from '@/components/layout/Container';
import { useApp } from '@/lib/AppContext';
import { useState, useEffect, useRef } from 'react';
import { ProductCard } from '@/app/shop/ProductCard';

export interface TantraInquiry {
  id: number;
  name: string;
  email: string;
  phone?: string;
  interest: string;
  message: string;
  consent: boolean;
  status: 'new' | 'contacted' | 'closed';
  createdAt: string;
}

function getInterestOptions() {
  return [
    'Mantra Practice',
    'Yantra Energisation',
    'Meditation & Dhyana',
    'Ritual & Puja Guidance',
    'Chakra Awareness',
    'Mudra Work',
    'General Inquiry',
  ];
}

function getServiceCards() {
  return [
    {
      title: 'Guidance Sessions',
      description: 'Personalized Tantra guidance sessions tailored to your spiritual journey. One-on-one support for your practice and questions.',
      interestValue: 'Mantra Practice',
    },
    {
      title: 'Yantra Energisation Guidance',
      description: 'Learn to energize and work with yantras for specific intentions. Receive traditional methods and ongoing support.',
      interestValue: 'Yantra Energisation',
    },
    {
      title: 'Ritual Learning',
      description: 'Study traditional puja and ritual practices. Understand the symbolism and proper methods for personal practice.',
      interestValue: 'Ritual & Puja Guidance',
    },
    {
      title: 'Personalised Remedies',
      description: 'Individualized recommendations for yantras, rudraksha, mantras, and practices suited to your unique path and intentions.',
      interestValue: 'Personalised Remedies',
    },
  ];
}

function getFrequentlyAsked() {
  return [
    {
      question: 'Is Tantra safe?',
      answer: 'Tantra is a legitimate spiritual tradition with centuries of practice. All guidance offered here is educational and traditional in nature. We do not provide medical, psychological, or legal advice, and we always encourage consulting qualified professionals for those needs.',
    },
    {
      question: 'Is Tantra only about rituals?',
      answer: 'No. While ritual (puja) is one aspect, Tantra is a broad tradition encompassing mantra recitation, meditation (dhyana), energy center work (chakra awareness), symbolic hand gestures (mudra), and yantra visualization. It is a path of spiritual growth, self-transformation, and deeper connection to the divine.',
    },
    {
      question: 'Do I need prior experience?',
      answer: 'Not at all. Guidance is offered at all levels, from newcomers exploring the tradition for the first time to experienced practitioners deepening their sadhana. Every practice is adapted to where you are on your path.',
    },
    {
      question: 'Do you guarantee results?',
      answer: 'No. Outcomes vary greatly depending on individual commitment, practice, and circumstances. We offer guidance and support for your spiritual journey, but we do not promise specific results, fix love, money, health, or any outcomes. Tantra is a path of personal transformation, not a quick-fix system.',
    },
    {
      question: 'How long do guidance sessions take?',
      answer: 'Sessions are available in 15, 30, or 60 minute formats. The duration is chosen based on your needs and the depth of exploration desired. The first session typically includes understanding your intention and outlining a personalized approach.',
    },
    {
      question: 'Can I buy items without a session?',
      answer: 'Yes. All shop products — yantras, rudraksha malas, incense, puja kits, and other sacred objects — are available for purchase directly. Guidance sessions are separate from product ownership. You are welcome to browse and buy items at any time.',
    },
  ];
}

const sriYantraSvg = `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M50 5 L50 15 M50 85 L50 95 M15 50 L5 50 M85 50 L95 50 M21 21 L79 21 M21 79 L79 79 M33 33 L67 33 M33 67 L67 67" stroke="currentColor" stroke-width="1.5"/></svg>`;

function getProcessStep(step: number) {
  const steps = [
    'Submit your inquiry with your intentions and questions',
    'We review your request and match you with appropriate guidance',
    'Receive personalized Tantra guidance through your chosen modality',
    'Follow-up support and resources for continued practice',
  ];
  return steps[step - 1] || '';
}

function getTestimonials() {
  return [
    {
      quote: 'The guidance brought such clarity to my spiritual path. I felt heard, respected, and never sold to.',
      name: 'Aditi M.',
      location: 'Pune, India',
      service: 'Tantra guidance',
    },
    {
      quote: 'A genuine, grounded introduction to Tantra. The practices are accessible and the tradition is honored with respect.',
      name: 'Rohan K.',
      location: 'Delhi, India',
      service: 'Tantra guidance',
    },
    {
      quote: 'Honest teaching without fear-mongering. The mantra and yantra explanations were exactly what I needed.',
      name: 'Sneha R.',
      location: 'Chennai, India',
      service: 'Tantra guidance',
    },
  ];
}

export default function TantraPage() {
  const { submitLead } = useApp();
  const [inquiries, setInquiries] = useState<TantraInquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const res = await fetch('/api/leads');
        const data = await res.json();
        if (mounted) {
          setInquiries(data);
        }
      } catch {
        if (mounted) setInquiries([]);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => { mounted = false; };
  }, []);

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formRef.current) {
      const formData = new FormData(formRef.current);
      const name = formData.get('name');
      const email = formData.get('email');
      const phone = formData.get('phone') || '';
      const interest = formData.get('interest') || 'General Inquiry';
      const message = formData.get('message');
      const consent = formData.get('consent') === 'on';

      // Honeypot check
      const honeypot = formData.get('honeypot');
      if (honeypot && honeypot.toString().trim()) {
        return;
      }

      if (!name || !email || !interest || !message || !consent) {
        alert('Please fill all required fields and consent');
        return;
      }

      try {
        await submitLead({
          name: String(name),
          email: String(email),
          phone: phone ? String(phone) : '',
          problem: `Tantra Inquiry - ${String(interest)}`,
          section: 'tantra',
        });
        // Refresh inquiries
        const res = await fetch('/api/leads');
        const newInquiries = await res.json();
        setInquiries(newInquiries);
        if (formRef.current) formRef.current.reset();
      } catch (error) {
        alert('Failed to submit inquiry. Please try again.');
      }
    }
  };

  const interestOptions = getInterestOptions();
  const serviceCards = getServiceCards();
  const faqs = getFrequentlyAsked();
  const testimonials = getTestimonials();
  const processSteps = [1, 2, 3, 4];

  return (
    <section id="p-tantra" className="min-h-screen">
      <div className="starfield-bg"></div>

      <Container>
        {/* ============================================================
         * 1. Festival Banner Slot (admin-managed)
         * ============================================================ */}
        <div id="fest-banner" style={{
          margin: '0 -24px 24px',
          background: 'rgba(217, 183, 92, 0.1)',
          borderRadius: '16px 16px 0 0',
          border: '1px solid rgba(217, 183, 92, 0.22)',
          padding: '16px 24px',
          textAlign: 'center',
          color: '#d9b75c',
          fontSize: '14px',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          backdropFilter: 'blur(12px)',
        }}>
          <span style={{ fontWeight: 600 }}>🪷 Diwali Light Sale: 20% off all yantras and lamps. Use code DIWALI20.</span>
        </div>

        {/* ============================================================
         * 2. Hero Section
         * ============================================================ */}
        <section className="hero-section">
          <div className="hero-content">
            <span className="hero-eyebrow">Sacred Path · Tantra</span>
            <h1 className="hero-headline">
              The Inner Fire<br />
              <em>Tantric Guidance for Spiritual Growth</em>
            </h1>
            <p className="hero-lead">
              Tantra is a legitimate spiritual tradition of ritual, meditation, mantra and symbolism. It is not only what popular culture assumes. Explore authentic practices rooted in centuries of tradition.
            </p>
            <div className="hero-actions">
              <button
                className="btn btn-gold"
                onClick={() => {
                  const formSection = document.getElementById('tantra-inquiry');
                  if (formSection) formSection.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Send an Inquiry
              </button>
              <button
                className="btn btn-line"
                onClick={() => {
                  const productsSection = document.getElementById('tantra-products');
                  if (productsSection) productsSection.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Explore Tantra Products
              </button>
            </div>
            <div className="hero-labels">
              <span className="hero-label">Ancient tradition</span>
              <span className="hero-label" style={{ background: 'rgba(139, 139, 206, 0.1)', borderColor: 'rgba(139, 139, 206, 0.22)', color: '#c4a7dc' }}>
                Spiritual guidance
              </span>
            </div>
            <div className="proof-line" style={{
              padding: '12px 20px',
              background: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid rgba(217, 183, 92, 0.2)',
              borderRadius: '16px',
              marginTop: '24px',
              fontSize: '14px',
              color: '#9aa3bd',
              lineHeight: 1.6,
            }}>
              Guided by 15 years of traditional practice
            </div>
          </div>

          {/* Animated Sri Yantra visual on the right */}
          <div className="hero-visual">
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '80%',
                height: '80%',
                background: 'url("data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(sriYantraSvg) + '")',
                backgroundSize: 'contain',
                backgroundRepeat: 'no-repeat',
              }}
            />
          </div>
        </section>

        {/* ============================================================
         * 3. What is Tantra
         * ============================================================ */}
        <section className="sec">
          <div className="sec-h">
            <span className="eyebrow">What is Tantra?</span>
            <h2>Tantra: A Spiritual Tradition</h2>
          </div>

          <div style={{ marginBottom: '32px' }}>
            <p style={{ fontSize: '16px', color: '#9aa3bd', lineHeight: 1.8, marginBottom: '24px' }}>
              Tantra is a spiritual tradition thousands of years old, rooted in the pursuit of consciousness expansion through disciplined practice. It encompasses mantra (sacred sound vibration), yantra (geometric sacred geometry), meditation (dhyana), ritual (puja), chakra awareness, and mudra (symbolic hand gestures).
            </p>
            <p style={{ fontSize: '16px', color: '#9aa3bd', lineHeight: 1.8, marginBottom: '0' }}>
              Far from popular misconceptions, Tantra is not about sensationalism or shortcuts. It is a path of sincere sadhana (spiritual practice), ethical discipline, and gradual transformation. The word itself means &quot;loom&quot; or &quot;weaving&quot; — the weaving of higher awareness into every aspect of life.
            </p>
          </div>

          <div className="glass" style={{ padding: '24px' }}>
            <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '18px', marginBottom: '16px', color: '#fff' }}>Key Ideas of Tantra</h3>
            <div style={{ display: 'grid', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <div style={{ width: '20px', height: '20px', borderRadius: '4px', background: 'var(--gold)', flexShrink: 0, marginTop: 2 }} />
                <div>
                  <span style={{ fontSize: '14px', color: '#fff', fontWeight: 500 }}>Mantra</span>
                  <span style={{ fontSize: '12px', color: '#9aa3bd' }}>Sacred sound vibration used to focus and transform consciousness.</span>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <div style={{ width: '20px', height: '20px', borderRadius: '4px', background: 'var(--gold)', flexShrink: 0, marginTop: 2 }} />
                <div>
                  <span style={{ fontSize: '14px', color: '#fff', fontWeight: 500 }}>Yantra</span>
                  <span style={{ fontSize: '12px', color: '#9aa3bd' }}>Sacred geometry used as a focal point for meditation and energy work.</span>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <div style={{ width: '20px', height: '20px', borderRadius: '4px', background: 'var(--gold)', flexShrink: 0, marginTop: 2 }} />
                <div>
                  <span style={{ fontSize: '14px', color: '#fff', fontWeight: 500 }}>Chakra</span>
                  <span style={{ fontSize: '12px', color: '#9aa3bd' }}>Energy centers in the subtle body, used for awareness and balance.</span>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <div style={{ width: '20px', height: '20px', borderRadius: '4px', background: 'var(--gold)', flexShrink: 0, marginTop: 2 }} />
                <div>
                  <span style={{ fontSize: '14px', color: '#fff', fontWeight: 500 }}>Puja</span>
                  <span style={{ fontSize: '12px', color: '#9aa3bd' }}>Ritual offering and worship, connecting the practitioner to the divine.</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
         * 4. Core Practices
         * ============================================================ */}
        <section className="sec">
          <div className="sec-h">
            <span className="eyebrow">Core Practices</span>
            <h2>Six Foundational Practices</h2>
          </div>

          <div className="paths-grid" style={{
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '20px',
          }}>
            {['Mantra', 'Yantra', 'Meditation (Dhyana)', 'Ritual & Puja', 'Chakra & Energy', 'Mudra'].map((practice, i) => (
              <div
                key={i}
                className="path-card"
                style={{
                  padding: '24px 20px',
                  borderRadius: '22px',
                  border: '1px solid var(--line)',
                  background: 'linear-gradient(150deg, rgba(26, 63, 207, 0.12), rgba(255, 255, 255, 0.02) 60%)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                }}
              >
                <div className="path-sigil" style={{ width: '40px', height: '40px', background: 'rgba(217, 183, 92, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '12px', marginBottom: '8px' }}>
                  <span style={{ fontSize: '22px', color: '#d9b75c' }}>•</span>
                </div>
                <div className="path-title" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '16px', fontWeight: 400, color: '#fff', margin: '0 0 4px' }}>
                  {practice}
                </div>
                <div className="path-desc" style={{ fontSize: '12px', color: '#9aa3bd', lineHeight: 1.5, marginBottom: '0' }}>
                  {getPracticeDesc(practice)}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ============================================================
         * 5. Yantras and Mantras
         * ============================================================ */}
        <section className="sec">
          <div className="sec-h">
            <span className="eyebrow">Yantras &amp; Mantras</span>
            <h2>Sacred Geometry and Sound</h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '48px',
            alignItems: 'start',
          }}>
            {/* Left: Featured Yantra Explainer */}
            <div>
              <div className="glass" style={{ padding: '24px', marginBottom: '24px' }}>
                <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '18px', marginBottom: '16px', color: '#fff' }}>
                  Sri Yantra: The Triangle of Manifestation
                </h3>
                <div style={{ marginBottom: '16px', display: 'flex', justifyContent: 'center' }}>
                  <svg viewBox="0 0 100 100" style={{ width: 120, height: 120 }} fill="none" stroke="var(--gold)" strokeWidth="1.5">
                    <circle cx="50" cy="50" r="42" fill="none" stroke="var(--gold)" strokeWidth="1.5"/>
                    <path d="M50 5 L50 15 M50 85 L50 95 M15 50 L5 50 M85 50 L95 50 M21 21 L79 21 M21 79 L79 79 M33 33 L67 33 M33 67 L67 67" stroke="var(--gold)" strokeWidth="1.5"/>
                  </svg>
                </div>
                <p style={{ fontSize: '13px', color: '#9aa3bd', lineHeight: 1.6 }}>
                  The Sri Yantra is the king of all yantras, featuring nine interlocking triangles that surround and radiate from the central point (bindu). It represents the union of the masculine and feminine divine and the entire cosmos contained within. Practitioners use it as a focus for meditation, visualizing the triangles and the central bindu to align their energy with the universal flow.
                </p>
              </div>

              <div className="glass" style={{ padding: '24px' }}>
                <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '18px', marginBottom: '16px', color: '#fff' }}>
                  Panchadasi Mantra
                </h3>
                <div style={{ fontFamily: 'Manrope, sans-serif', fontSize: '14px', color: '#d9b75c', marginBottom: '12px', background: 'rgba(255, 255, 255, 0.05)', padding: '12px', borderRadius: '8px', border: '1px solid rgba(217, 183, 92, 0.2)' }}>
                  <strong>Om Mani Padme Hum</strong><br />
                  <span style={{ fontSize: '12px', color: '#9aa3bd', display: 'block' }}>Om / Ma-ni / Pad-me / Hum</span>
                </div>
                <p style={{ fontSize: '13px', color: '#9aa3bd', lineHeight: 1.6 }}>
                  The most widely recited Sanskrit mantra, &quot;Om Mani Padme Hum&quot; translates to &quot;Hail the jewel in the lotus.&quot; It invokes the qualities of compassion and wisdom, purifying the heart and transforming ordinary experience into the path of awakening.
                </p>
              </div>
            </div>

            {/* Right: Well-Known Mantras List */}
            <div>
              <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '18px', marginBottom: '20px', color: '#fff' }}>Well-Known Mantras</h3>
              <div style={{ display: 'grid', gap: '16px' }}>
                {[
                  { mantra: 'Gayatri Mantra', transliteration: 'Om Bhur Bhuvah Svah', note: 'The Mother of all Vedas' },
                  { mantra: 'Om Namah Shivaya', transliteration: 'Om Na-ma-ca Shi-va-ya', note: 'Salutation to Shiva' },
                  { mantra: 'Om Tare Ture Soha', transliteration: 'Om Ta-re Tu-re So-ha', note: 'Tara, liberator from suffering' },
                  { mantra: 'Om Mani Padme Hum', transliteration: 'Om Ma-ni Pad-me Hum', note: 'The jewel in the lotus' },
                ].map((m, i) => (
                  <div key={i} style={{ background: 'rgba(255, 255, 255, 0.05)', borderRadius: '12px', padding: '16px', border: '1px solid rgba(217, 183, 92, 0.2)' }}>
                    <div style={{ fontFamily: 'Manrope, sans-serif', fontSize: '14px', color: '#d9b75c', fontWeight: 500, marginBottom: '8px' }}>
                      {m.mantra}
                    </div>
                    <div style={{ fontFamily: 'Manrope, sans-serif', fontSize: '13px', color: '#9aa3bd' }}>
                      <strong>{m.transliteration}</strong><br />
                      <span style={{ fontSize: '11px', color: '#666' }}>{m.note}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
         * 6. How We Can Help
         * ============================================================ */}
        <section className="sec">
          <div className="sec-h">
            <span className="eyebrow">How We Can Help</span>
            <h2>Personalized Support for Your Path</h2>
          </div>

          <div style={{ display: 'grid', gap: '24px' }}>
            {serviceCards.map((card, i) => (
              <div
                key={i}
                className="glass"
                style={{
                  padding: '24px',
                  borderRadius: '20px',
                  border: '1px solid var(--line)',
                  background: 'linear-gradient(150deg, rgba(26, 63, 207, 0.12), rgba(255, 255, 255, 0.02) 60%)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(217, 183, 92, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <span style={{ fontSize: '18px', color: '#d9b75c' }}>•</span>
                  </div>
                  <div>
                    <h4 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '16px', fontWeight: 500, color: '#fff', margin: '0 0 4px' }}>
                      {card.title}
                    </h4>
                    <p style={{ fontSize: '13px', color: '#9aa3bd', lineHeight: 1.5, margin: '0' }}>
                      {card.description}
                    </p>
                  </div>
                </div>

                <button
                  className="btn btn-gold w-full"
                  style={{
                    marginTop: '16px',
                    justifyContent: 'center',
                    gap: '8px',
                  }}
                  onClick={() => {
                    const interestIndex = serviceCards.indexOf(card);
                    const selectedInterest = interestOptions[interestIndex] || 'General Inquiry';
                    if (formRef.current) {
                      const interestSelect = formRef.current.querySelector('select[name="interest"]') as HTMLSelectElement;
                      if (interestSelect) {
                        interestSelect.value = selectedInterest;
                      }
                      const formSection = document.getElementById('tantra-inquiry');
                      if (formSection) formSection.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                >
                  Inquire
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* ============================================================
         * 7. Recommended Products (Tantra category)
         * ============================================================ */}
        <section className="sec" id="tantra-products">
          <div className="sec-h">
            <span className="eyebrow">Recommended Products</span>
            <h2>Tantra Tools &amp; Sacred Objects</h2>
          </div>

          <div style={{ marginBottom: '32px' }}>
            <TantraProducts />
          </div>

          <div style={{ textAlign: 'center', marginTop: '32px' }}>
            <a href="/shop" className="btn btn-line btn-sm" style={{ padding: '12px 24px', fontSize: '14px' }}>
              View all in shop
            </a>
          </div>
        </section>

        {/* ============================================================
         * 8. Process: 4 Steps to Guidance
         * ============================================================ */}
        <section className="sec">
          <div className="sec-h center">
            <span className="eyebrow">Our Process</span>
            <h2>Four Steps to Guidance</h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '24px',
            maxWidth: '1000px',
            margin: '0 auto',
          }}>
            {processSteps.map((step) => (
              <div
                key={step}
                className="glass"
                style={{
                  padding: '24px',
                  borderRadius: '20px',
                  border: '1px solid var(--line)',
                  background: 'linear-gradient(150deg, rgba(26, 63, 207, 0.12), rgba(255, 255, 255, 0.02) 60%)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, rgba(217, 183, 92, 0.2), transparent)',
                    border: '1px solid rgba(217, 183, 92, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 12px',
                    fontSize: '18px',
                    color: '#d9b75c',
                  }}
                >
                  {step}
                </div>
                <h4 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '16px', marginBottom: '8px', color: '#fff' }}>
                  Step {step}
                </h4>
                <p style={{ fontSize: '13px', color: '#9aa3bd', lineHeight: 1.5 }}>
                  {getProcessStep(step)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ============================================================
         * 9. Testimonials
         * ============================================================ */}
        <section className="sec">
          <div className="sec-h">
            <span className="eyebrow">Testimonials</span>
            <h2>What Seekers Say</h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '20px',
          }}>
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="testimonial-card"
              >
                <p className="testimonial-quote">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                  <span style={{ fontSize: '13px', color: '#d9b75c', fontWeight: 500 }}>{t.name}</span>
                  <span style={{ fontSize: '11px', color: '#666' }}>{t.location}</span>
                </div>
                <div style={{ fontSize: '11px', color: '#9aa3bd', marginTop: '4' }}>{t.service}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ============================================================
         * 10. FAQ: Accessible Accordion
         * ============================================================ */}
        <section className="sec">
          <div className="sec-h center">
            <span className="eyebrow">Frequently Asked</span>
            <h2>Frequently Asked Questions</h2>
          </div>

          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            {faqs.map((faq, i) => (
              <details key={i} className="accordion">
                <summary>{faq.question}</summary>
                <div>
                  <p style={{ fontSize: '13px', color: '#9aa3bd', lineHeight: 1.6 }}>{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* ============================================================
         * 11. Inquiry Form
         * ============================================================ */}
        <section id="tantra-inquiry" style={{ padding: '64px 0' }}>
          <div className="sec-h center">
            <span className="eyebrow">Send an Inquiry</span>
            <h2>Connect with Us</h2>
          </div>

          <form
            ref={formRef}
            onSubmit={handleInquirySubmit}
            style={{
              maxWidth: '1000px',
              margin: '0 auto',
              width: '100%',
              padding: '0 24px',
            }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
              <div className="field">
                <label htmlFor="name" style={{ display: 'block', fontSize: '13px', color: '#9aa3bd', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    borderRadius: '14px',
                    border: '1px solid var(--line2)',
                    background: 'rgba(5, 6, 12, 0.55)',
                    color: '#fff',
                    fontFamily: 'Manrope, sans-serif',
                    fontSize: '15px',
                    outline: 'none',
                    transition: '0.2s',
                  }}
                  placeholder="Your full name"
                />
              </div>
              <div className="field">
                <label htmlFor="email" style={{ display: 'block', fontSize: '13px', color: '#9aa3bd', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    borderRadius: '14px',
                    border: '1px solid var(--line2)',
                    background: 'rgba(5, 6, 12, 0.55)',
                    color: '#fff',
                    fontFamily: 'Manrope, sans-serif',
                    fontSize: '15px',
                    outline: 'none',
                    transition: '0.2s',
                  }}
                  placeholder="you@email.com"
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="phone" style={{ display: 'block', fontSize: '13px', color: '#9aa3bd', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Phone Number (optional)</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  borderRadius: '14px',
                  border: '1px solid var(--line2)',
                  background: 'rgba(5, 6, 12, 0.55)',
                  color: '#fff',
                  fontFamily: 'Manrope, sans-serif',
                  fontSize: '15px',
                  outline: 'none',
                  transition: '0.2s',
                }}
                placeholder="10-digit mobile (optional)"
                maxLength={15}
              />
            </div>

            <div className="field" style={{ marginBottom: '24px' }}>
              <label htmlFor="interest" style={{ display: 'block', fontSize: '13px', color: '#9aa3bd', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Interest *</label>
              <select
                id="interest"
                name="interest"
                required
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  borderRadius: '14px',
                  border: '1px solid var(--line2)',
                  background: 'rgba(5, 6, 12, 0.55)',
                  color: '#fff',
                  fontFamily: 'Manrope, sans-serif',
                  fontSize: '15px',
                  outline: 'none',
                  transition: '0.2s',
                }}
              >
                <option value="" disabled selected>Select your interest</option>
                {interestOptions.map((opt, i) => (
                  <option key={i} value={opt}>{opt}</option>
                ))}
              </select>
            </div>

            <div className="field" style={{ marginBottom: '24px' }}>
              <label htmlFor="message" style={{ display: 'block', fontSize: '13px', color: '#9aa3bd', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Message *</label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  borderRadius: '14px',
                  border: '1px solid var(--line2)',
                  background: 'rgba(5, 6, 12, 0.55)',
                  color: '#fff',
                  fontFamily: 'Manrope, sans-serif',
                  fontSize: '15px',
                  outline: 'none',
                  resize: 'vertical',
                  transition: '0.2s',
                }}
                placeholder="Share a bit about what you're seeking. We'll respond with guidance and options."
              ></textarea>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}>
              <input
                type="checkbox"
                id="consent"
                name="consent"
                required
                style={{ width: 'auto', marginTop: '4px' }}
              />
              <label htmlFor="consent" style={{ fontSize: '13px', color: '#9aa3bd', cursor: 'pointer', lineHeight: 1.6 }}>
                I consent to receive spiritual guidance communications. I understand this is not a substitute for medical, legal, or financial advice. Outcomes vary and no results are guaranteed.
              </label>
            </div>

            <button
              type="submit"
              className="btn btn-gold w-full"
              style={{
                marginTop: '16px',
                justifyContent: 'center',
                gap: '8px',
                padding: '16px',
                fontSize: '15px',
              }}
            >
              <span>Send Inquiry</span>
            </button>
          </form>
        </section>

        {/* ============================================================
         * 12. Disclaimer Strip
         * ============================================================ */}
        <div style={{
          margin: '-24px -24px 0',
          background: 'rgba(5, 6, 12, 0.8)',
          borderRadius: '0 0 16px 16px',
          border: '1px solid rgba(255, 255, 255, 0.04)',
          padding: '12px 24px',
          fontSize: '12px',
          color: '#9aa3bd',
          lineHeight: 1.5,
        }}>
          <span style={{ fontWeight: 500, color: '#d9b75c' }}>Tantra content on this site is offered for spiritual learning and cultural understanding.</span>
          <span style={{ marginLeft: '12px' }}>It is not a substitute for medical, legal, psychological or financial advice. Outcomes vary and no results are guaranteed.</span>
        </div>

      </Container>
    </section>
  );
}

function getPracticeDesc(practice: string) {
  const descriptions: Record<string, string> = {
    'Mantra': 'Sacred sound vibration for consciousness transformation.',
    'Yantra': 'Sacred geometry as focal point for meditation.',
    'Meditation (Dhyana)': 'Focused awareness practices for inner stillness.',
    'Ritual & Puja': 'Traditional offerings connecting to the divine.',
    'Chakra & Energy': 'Energy center awareness and balance practices.',
    'Mudra': 'Symbolic hand gestures directing subtle energy.',
  };
  return descriptions[practice] || '';
}

function TantraProducts() {
  const { products: ctxProducts, addToCart } = useApp();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const res = await fetch('/api/products?category=Yantra');
        const data = await res.json();
        if (mounted) {
          setProducts(data.filter((p: any) => p.category === 'Yantra' || p.cat === 'Yantra').slice(0, 8));
        }
      } catch {
        if (mounted) setProducts([]);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => { mounted = false; };
  }, []);

  if (loading) return <div style={{ padding: 20, textAlign: 'center', color: '#9aa3bd' }}>Loading...</div>;

  if (products.length === 0) return null;

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
      {products.map((p) => (
        <ProductCard key={p.id} p={p} addToCart={addToCart} />
      ))}
    </div>
  );
}