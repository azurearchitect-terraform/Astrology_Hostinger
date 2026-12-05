'use client';

import { useState, useEffect, useRef } from 'react';
import { Container } from '@/components/layout/Container';
import { useApp } from '@/lib/AppContext';
import { TAROT_CONTENT } from '@/lib/utils';
import { formatPrice } from '@/data/tarot';
import { MajorArcanaGrid } from '@/components/tarot/MajorArcanaCard';
import { TarotBookingModal } from '@/components/tarot/TarotBookingModal';
import { heroTarotCardsSvg, getIcon, coreConceptIcons } from '@/components/tarot/TarotIcons';

// ============================================================
// COMPONENT: Festival Banner Slot (reused from Hoodoo)
// ============================================================
function FestivalBanner() {
  const [campaign, setCampaign] = useState<{ name: string; code: string; start: string; end: string } | null>(null);

  useEffect(() => {
    try {
      const campaigns = JSON.parse(localStorage.getItem('ts2_campaigns') || '[]');
      const now = new Date().toISOString();
      const active = campaigns.find((c: any) => c.start <= now && c.end >= now);
      if (active) setCampaign(active);
    } catch {
      // Ignore localStorage errors
    }
  }, []);

  if (!campaign) return null;

  return (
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
      <span style={{ fontWeight: 600 }}>{campaign.name}. Use code {campaign.code}.</span>
    </div>
  );
}

// ============================================================
// COMPONENT: Hero Section
// ============================================================
function HeroSection({ onBookClick }: { onBookClick: () => void }) {
  const { hero } = TAROT_CONTENT;

  return (
    <section className="hero-section">
      <div className="hero-content">
        <span className="hero-eyebrow" style={{ color: '#d9b75c' }}>Clarity · Guidance · Self-Discovery</span>
        <h1 className="hero-headline">
          {hero.headline}
          <br />
          <span style={{ color: '#d9b75c' }}>{hero.subheading}</span>
        </h1>
        <p style={{ fontSize: '18px', lineHeight: 1.7, color: '#c4cbd5', marginBottom: '32px', maxWidth: '520px' }}>
          A Tarot reading offers a space to explore what lies beneath the surface. Through reflection and intuitive guidance,
          discover patterns in love, career, and personal growth — and find clarity for the decisions that matter most.
        </p>
        <div className="hero-actions" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '24px' }}>
          <button
            className="btn btn-gold"
            onClick={onBookClick}
            style={{ padding: '16px 32px', fontSize: '15px' }}
          >
            Book a Reading
          </button>
          <button
            className="btn btn-line"
            onClick={() => {
              const servicesSection = document.getElementById('tarot-services');
              if (servicesSection) servicesSection.scrollIntoView({ behavior: 'smooth' });
            }}
            style={{ padding: '16px 32px', fontSize: '15px' }}
          >
            Explore Reading Types
          </button>
        </div>
        <div className="hero-labels" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <span className="hero-label" style={{ background: 'rgba(217, 183, 92, 0.1)', borderColor: 'rgba(217, 183, 92, 0.22)', color: '#d9b75c' }}>
            Private consultations
          </span>
          <span className="hero-label" style={{ background: 'rgba(169, 120, 196, 0.1)', borderColor: 'rgba(169, 120, 196, 0.22)', color: '#a978c4' }}>
            Thoughtful guidance
          </span>
          <span className="hero-label" style={{ background: 'rgba(255, 143, 163, 0.1)', borderColor: 'rgba(255, 143, 163, 0.22)', color: '#ff8fa3' }}>
            No fear-based predictions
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
          {hero.proofLine}
        </div>
      </div>

      <div className="hero-visual">
        <div style={{
          position: 'relative',
          width: '100%',
          maxWidth: 500,
          aspectRatio: '4/5',
          margin: '0 auto',
          filter: 'drop-shadow(0 0 60px rgba(217, 183, 92, 0.15))',
        }}>
          <div
            style={{
              width: '100%',
              height: '100%',
            }}
            dangerouslySetInnerHTML={{ __html: heroTarotCardsSvg }}
          />
        </div>
      </div>
    </section>
  );
}

// ============================================================
// COMPONENT: What is Tarot
// ============================================================
function WhatIsTarotSection() {
  const { whatIsTarot } = TAROT_CONTENT;

  return (
    <section className="sec">
      <div className="sec-h center">
        <span className="eyebrow" style={{ color: '#d9b75c' }}>What is Tarot?</span>
        <h2>A Mirror for the Subconscious</h2>
      </div>

      <div style={{ marginBottom: '32px', maxWidth: '900px', margin: '0 auto 32px' }}>
        {whatIsTarot.paragraphs.map((para, i) => (
          <p key={i} style={{ fontSize: '18px', color: '#c4cbd5', lineHeight: 1.8, marginBottom: '24px' }}>
            {para}
          </p>
        ))}
      </div>

      {/* Distinction Card */}
      <div className="glass" style={{ padding: '28px', margin: '0 auto', maxWidth: '900px' }}>
        <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '22px', marginBottom: '20px', color: '#fff', textAlign: 'center' }}>
          {whatIsTarot.distinctionCard.title}
        </h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '15px' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(217, 183, 92, 0.3)', color: '#d9b75c', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                <th style={{ padding: '14px 16px', textAlign: 'left' }}>Aspect</th>
                <th style={{ padding: '14px 16px', textAlign: 'left' }}>Tarot</th>
                <th style={{ padding: '14px 16px', textAlign: 'left' }}>Oracle Cards</th>
                <th style={{ padding: '14px 16px', textAlign: 'left' }}>Psychic Reading</th>
                <th style={{ padding: '14px 16px', textAlign: 'left' }}>Horoscope</th>
              </tr>
            </thead>
            <tbody>
              {whatIsTarot.distinctionCard.rows.map((row, i) => (
                <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                  <td style={{ padding: '14px 16px', fontWeight: 500, color: '#fff' }}>{row.aspect}</td>
                  <td style={{ padding: '14px 16px', color: '#d9b75c' }}>{row.tarot}</td>
                  <td style={{ padding: '14px 16px', color: '#c4cbd5' }}>{row.oracle}</td>
                  <td style={{ padding: '14px 16px', color: '#c4cbd5' }}>{row.psychic}</td>
                  <td style={{ padding: '14px 16px', color: '#c4cbd5' }}>{row.horoscope}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// COMPONENT: Core Concepts
// ============================================================
function CoreConceptsSection() {
  const { coreConcepts } = TAROT_CONTENT;

  return (
    <section className="sec">
      <div className="sec-h center">
        <span className="eyebrow" style={{ color: '#d9b75c' }}>Core Concepts</span>
        <h2>Foundations of the Tarot System</h2>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: '20px',
        maxWidth: '1100px',
        margin: '0 auto',
      }}>
        {coreConcepts.map((concept, i) => (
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
              transition: 'all 0.3s ease',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            <div style={{ width: '60px', height: '60px', margin: '0 auto 8px', color: '#d9b75c', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div dangerouslySetInnerHTML={{ __html: coreConceptIcons[concept.icon] }} style={{ width: '100%', height: '100%' }} />
            </div>
            <div className="path-title" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '20px', fontWeight: 500, color: '#fff', margin: '0', textAlign: 'center' }}>
              {concept.title}
            </div>
            <div className="path-desc" style={{ fontSize: '15px', color: '#c4cbd5', lineHeight: 1.7, marginBottom: '0', textAlign: 'center' }}>
              {concept.description}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ============================================================
// COMPONENT: Major Arcana Overview
// ============================================================
function MajorArcanaSection() {
  return (
    <section className="sec">
      <div className="sec-h center">
        <span className="eyebrow" style={{ color: '#d9b75c' }}>The Major Arcana</span>
        <h2>The Fool's Journey Through 22 Archetypes</h2>
      </div>

      <p style={{ fontSize: '18px', color: '#c4cbd5', lineHeight: 1.7, maxWidth: '800px', margin: '0 auto 32px', textAlign: 'center' }}>
        The Major Arcana traces the soul's evolution from innocent beginning (The Fool) to integrated wholeness (The World).
        Click any card to explore its symbolism, keywords, and reversed meaning.
      </p>

      <MajorArcanaGrid />
    </section>
  );
}

// ============================================================
// COMPONENT: Reading Types / Services
// ============================================================
function ServicesSection({ onBookReading }: { onBookReading: (readingId: string) => void }) {
  const { services } = TAROT_CONTENT;

  return (
    <section className="sec" id="tarot-services">
      <div className="sec-h center">
        <span className="eyebrow" style={{ color: '#d9b75c' }}>Reading Types</span>
        <h2>Choose Your Guidance</h2>
      </div>

      <p style={{ fontSize: '18px', color: '#c4cbd5', lineHeight: 1.7, maxWidth: '800px', margin: '0 auto 32px', textAlign: 'center' }}>
        Each reading type is tailored to a specific area of inquiry. Select the one that resonates with your current question.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', maxWidth: '1100px', margin: '0 auto' }}>
        {services.map((service, i) => (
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
              display: 'flex',
              flexDirection: 'column',
              height: '100%',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '16px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(217, 183, 92, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: '#d9b75c' }}>
                <span style={{ fontSize: '18px' }}>•</span>
              </div>
              <div style={{ flex: 1 }}>
                <h4 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '20px', fontWeight: 500, color: '#fff', margin: '0 0 8px' }}>
                  {service.title}
                </h4>
                <span style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#d9b75c', fontWeight: 500 }}>
                  {service.category}
                </span>
              </div>
            </div>
            <p style={{ fontSize: '15px', color: '#c4cbd5', lineHeight: 1.7, margin: '0 0 20px', flex: 1 }}>
              {service.description}
            </p>
            <button
              className="btn btn-gold w-full"
              style={{ marginTop: 'auto', justifyContent: 'center', gap: '8px' }}
              onClick={() => onBookReading(service.interestValue)}
            >
              Book This Reading
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

// ============================================================
// COMPONENT: Process
// ============================================================
function ProcessSection() {
  const { process } = TAROT_CONTENT;

  return (
    <section className="sec">
      <div className="sec-h center">
        <span className="eyebrow" style={{ color: '#d9b75c' }}>Our Process</span>
        <h2>Four Steps to Clarity</h2>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '24px',
        maxWidth: '1000px',
        margin: '0 auto',
        position: 'relative',
      }}>
        {/* Connecting line */}
        <div style={{
          position: 'absolute',
          top: '24px',
          left: '5%',
          right: '5%',
          height: '2px',
          background: 'linear-gradient(90deg, transparent, rgba(217, 183, 92, 0.3), transparent)',
          zIndex: 0,
        }} />

        {process.map((step) => (
          <div
            key={step.step}
            className="glass"
            style={{
              padding: '24px',
              borderRadius: '20px',
              border: '1px solid var(--line)',
              background: 'linear-gradient(150deg, rgba(26, 63, 207, 0.12), rgba(255, 255, 255, 0.02) 60%)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              textAlign: 'center',
              position: 'relative',
              zIndex: 1,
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
                fontWeight: 600,
              }}
            >
              {step.step}
            </div>
            <h4 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '16px', marginBottom: '8px', color: '#fff' }}>
              {step.title}
            </h4>
            <p style={{ fontSize: '13px', color: '#9aa3bd', lineHeight: 1.5 }}>
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ============================================================
// COMPONENT: Testimonials
// ============================================================
function TestimonialsSection() {
  const { testimonials } = TAROT_CONTENT;

  return (
    <section className="sec">
      <div className="sec-h center">
        <span className="eyebrow" style={{ color: '#d9b75c' }}>Testimonials</span>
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
            className="glass"
            style={{ padding: '24px', borderRadius: '20px' }}
          >
            <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '18px', fontStyle: 'italic', color: '#fff', lineHeight: 1.7, marginBottom: '20px' }}>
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
  );
}

// ============================================================
// COMPONENT: FAQ Accordion
// ============================================================
function FAQSection() {
  const { faqs } = TAROT_CONTENT;

  return (
    <section className="sec">
      <div className="sec-h center">
        <span className="eyebrow" style={{ color: '#d9b75c' }}>Frequently Asked</span>
        <h2>Frequently Asked Questions</h2>
      </div>

      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        {faqs.map((faq, i) => (
          <details key={i} className="accordion" style={{ marginBottom: '12px' }}>
            <summary style={{ padding: '16px 20px', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--line)', borderRadius: '12px', cursor: 'pointer', fontSize: '15px', color: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              {faq.question}
            </summary>
            <div style={{ padding: '20px', fontSize: '13px', color: '#9aa3bd', lineHeight: 1.6 }}>
              <p>{faq.answer}</p>
            </div>
          </details>
        ))}
      </div>

      {/* FAQPage JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          }),
        }}
      />
    </section>
  );
}

// ============================================================
// COMPONENT: Closing CTA Band
// ============================================================
function ClosingCTA({ onBookClick }: { onBookClick: () => void }) {
  return (
    <div className="glass" style={{ padding: '48px', margin: '64px -24px 0', borderRadius: '24px 24px 0 0', textAlign: 'center', border: '1px solid rgba(217, 183, 92, 0.2)', borderBottom: 'none', background: 'linear-gradient(150deg, rgba(26, 63, 207, 0.16), rgba(217, 183, 92, 0.08) 60%)' }}>
      <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 300, marginBottom: 16, color: '#fff' }}>
        Ready for Clarity?
      </h2>
      <p style={{ fontSize: 17, color: '#9aa3bd', maxWidth: 540, margin: '0 auto 32px', lineHeight: 1.8 }}>
        Share your question. We&apos;ll respond with a thoughtful reading tailored to your situation — no fear, no pressure.
      </p>
      <button
        className="btn btn-gold"
        style={{ padding: '16px 36px', fontSize: 16 }}
        onClick={onBookClick}
      >
        Book a Reading
      </button>
    </div>
  );
}

// ============================================================
// COMPONENT: Disclaimer Strip
// ============================================================
function DisclaimerStrip() {
  return (
    <div style={{
      margin: '32px -24px 0',
      background: 'rgba(5, 6, 12, 0.8)',
      borderRadius: '0 0 16px 16px',
      border: '1px solid rgba(255, 255, 255, 0.04)',
      padding: '12px 24px',
      fontSize: '12px',
      color: '#9aa3bd',
      lineHeight: 1.5,
    }}>
      <span style={{ fontWeight: 500, color: '#d9b75c' }}>
        Tarot readings are for guidance and self-reflection only, honouring the tradition's symbolic and psychological roots.
      </span>
      <span style={{ marginLeft: '12px' }}>
        No outcomes are guaranteed, and nothing here is a substitute for medical, legal, psychological or financial advice.
      </span>
    </div>
  );
}

// ============================================================
// MAIN PAGE COMPONENT
// ============================================================
export default function TarotPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalInitialReading, setModalInitialReading] = useState<string | null>(null);

  const handleBookClick = (readingId?: string) => {
    setModalInitialReading(readingId || null);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setModalInitialReading(null);
  };

  const handleBookingComplete = () => {
    // Optionally track conversion or show toast
    console.log('Tarot booking completed');
  };

  return (
    <section id="p-tarot" className="min-h-screen">
      <div className="starfield-bg"></div>

      <Container>
        {/* ============================================================
         * 1. Festival Banner Slot (admin-managed)
         * ============================================================ */}
        <FestivalBanner />

        {/* ============================================================
         * 2. Hero Section
         * ============================================================ */}
        <HeroSection onBookClick={() => handleBookClick()} />

        {/* ============================================================
         * 3. What is Tarot
         * ============================================================ */}
        <WhatIsTarotSection />

        {/* ============================================================
         * 4. Core Concepts
         * ============================================================ */}
        <CoreConceptsSection />

        {/* ============================================================
         * 5. Major Arcana Overview
         * ============================================================ */}
        <MajorArcanaSection />

        {/* ============================================================
         * 6. Reading Types / Services
         * ============================================================ */}
        <ServicesSection onBookReading={handleBookClick} />

        {/* ============================================================
         * 7. Testimonials
         * ============================================================ */}
        <TestimonialsSection />

        {/* ============================================================
         * 8. Process: 4 Steps
         * ============================================================ */}
        <ProcessSection />

        {/* ============================================================
         * 9. Testimonials
         * ============================================================ */}
        <TestimonialsSection />

        {/* ============================================================
         * 10. FAQ: Accessible Accordion
         * ============================================================ */}
        <FAQSection />

        {/* ============================================================
         * 11. Closing CTA Band
         * ============================================================ */}
        <ClosingCTA onBookClick={() => handleBookClick()} />

        {/* ============================================================
         * 12. Disclaimer Strip
         * ============================================================ */}
        <DisclaimerStrip />

        {/* ============================================================
         * 13. Booking Modal
         * ============================================================ */}
        <TarotBookingModal
          isOpen={isModalOpen}
          onClose={handleModalClose}
          initialReadingType={modalInitialReading}
          onBookingComplete={handleBookingComplete}
        />
      </Container>
    </section>
  );
}