'use client';

import { Container } from '@/components/layout/Container';
import { useApp } from '@/lib/AppContext';
import { useState, useEffect, useRef } from 'react';
import { ProductCard } from '@/app/shop/ProductCard';
import { money } from '@/lib/utils';

export interface VastuInquiry {
  id: number;
  name: string;
  email: string;
  phone?: string;
  service: string;
  propertyType: string;
  message: string;
  floorPlanUrl?: string;
  floorPlanName?: string;
  consent: boolean;
  status: 'new' | 'contacted' | 'closed';
  createdAt: string;
}

// ============================================================
// SVG ICONS - Original line art
// ============================================================

// Vastu Purusha Mandala - simplified line art
const vastuPurushaMandalaSvg = `<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="1.2" style="width:100%;height:100%">
  <!-- Outer square -->
  <rect x="10" y="10" width="180" height="180" stroke="currentColor" stroke-width="1.5" fill="none"/>
  <!-- 8x8 grid lines -->
  <g stroke="currentColor" stroke-width="0.5" opacity="0.4">
    <line x1="32.5" y1="10" x2="32.5" y2="190"/>
    <line x1="55" y1="10" x2="55" y2="190"/>
    <line x1="77.5" y1="10" x2="77.5" y2="190"/>
    <line x1="100" y1="10" x2="100" y2="190"/>
    <line x1="122.5" y1="10" x2="122.5" y2="190"/>
    <line x1="145" y1="10" x2="145" y2="190"/>
    <line x1="167.5" y1="10" x2="167.5" y2="190"/>
    <line x1="10" y1="32.5" x2="190" y2="32.5"/>
    <line x1="10" y1="55" x2="190" y2="55"/>
    <line x1="10" y1="77.5" x2="190" y2="77.5"/>
    <line x1="10" y1="100" x2="190" y2="100"/>
    <line x1="10" y1="122.5" x2="190" y2="122.5"/>
    <line x1="10" y1="145" x2="190" y2="145"/>
    <line x1="10" y1="167.5" x2="190" y2="167.5"/>
  </g>
  <!-- Central Brahmasthan (4 squares) -->
  <rect x="85" y="85" width="30" height="30" stroke="currentColor" stroke-width="2" fill="none"/>
  <!-- Directional markers on edges -->
  <g font-size="10" font-family="serif" fill="currentColor" text-anchor="middle">
    <text x="100" y="28">N</text>
    <text x="172" y="105">E</text>
    <text x="100" y="182">S</text>
    <text x="28" y="105">W</text>
  </g>
  <!-- Vastu Purusha simplified figure in center -->
  <g stroke="currentColor" stroke-width="1.5" fill="none">
    <circle cx="100" cy="100" r="18" />
    <path d="M100 118 L100 145" />
    <path d="M85 130 L115 130" />
    <path d="M100 145 L80 170" />
    <path d="M100 145 L120 170" />
  </g>
</svg>`;

// Compass Rose - 8 directions
const compassRoseSvg = `<svg viewBox="0 0 300 300" fill="none" stroke="currentColor" stroke-width="1.5" style="width:100%;height:100%">
  <!-- Outer circle -->
  <circle cx="150" cy="150" r="140" stroke="currentColor" stroke-width="2" fill="none"/>
  <!-- Inner circle -->
  <circle cx="150" cy="150" r="80" stroke="currentColor" stroke-width="1" fill="none" stroke-dasharray="5 5"/>
  <!-- Center -->
  <circle cx="150" cy="150" r="8" fill="currentColor"/>
  <!-- 8 directional lines -->
  <g stroke="currentColor" stroke-width="1.2">
    <line x1="150" y1="150" x2="150" y2="20"/>
    <line x1="150" y1="150" x2="260" y2="20"/>
    <line x1="150" y1="150" x2="280" y2="150"/>
    <line x1="150" y1="150" x2="260" y2="280"/>
    <line x1="150" y1="150" x2="150" y2="280"/>
    <line x1="150" y1="150" x2="40" y2="280"/>
    <line x1="150" y1="150" x2="20" y2="150"/>
    <line x1="150" y1="150" x2="40" y2="20"/>
  </g>
  <!-- Direction labels with associations -->
  <g font-family="serif" fill="currentColor" text-anchor="middle" font-size="11">
    <!-- North - Water/Kuber -->
    <text x="150" y="35" font-weight="600">N</text>
    <text x="150" y="48" font-size="9" opacity="0.7">Water · Kuber</text>
    <!-- Northeast - Water/Ishan -->
    <text x="215" y="55" font-weight="600">NE</text>
    <text x="215" y="68" font-size="9" opacity="0.7">Water · Ishan</text>
    <!-- East - Air/Indra -->
    <text x="265" y="155" font-weight="600">E</text>
    <text x="265" y="168" font-size="9" opacity="0.7">Air · Indra</text>
    <!-- Southeast - Fire/Agni -->
    <text x="215" y="255" font-weight="600">SE</text>
    <text x="215" y="268" font-size="9" opacity="0.7">Fire · Agni</text>
    <!-- South - Fire/Yama -->
    <text x="150" y="275" font-weight="600">S</text>
    <text x="150" y="288" font-size="9" opacity="0.7">Fire · Yama</text>
    <!-- Southwest - Earth/Nairutya -->
    <text x="85" y="255" font-weight="600">SW</text>
    <text x="85" y="268" font-size="9" opacity="0.7">Earth · Nairutya</text>
    <!-- West - Space/Varun -->
    <text x="35" y="155" font-weight="600">W</text>
    <text x="35" y="168" font-size="9" opacity="0.7">Space · Varun</text>
    <!-- Northwest - Air/Vayu -->
    <text x="85" y="55" font-weight="600">NW</text>
    <text x="85" y="68" font-size="9" opacity="0.7">Air · Vayu</text>
  </g>
</svg>`;

// Five Element Symbols
const elementSymbols = {
  earth: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2" style="width:100%;height:100%"><path d="M20 80 L50 20 L80 80 Z M50 20 L50 80 M35 50 L65 50" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  water: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2" style="width:100%;height:100%"><path d="M20 50 Q35 30 50 50 Q65 70 80 50" stroke-linecap="round"/><path d="M20 65 Q35 45 50 65 Q65 85 80 65" stroke-linecap="round" opacity="0.6"/></svg>`,
  fire: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2" style="width:100%;height:100%"><path d="M50 15 Q30 55 50 85 Q70 55 50 15 Z" stroke-linecap="round" stroke-linejoin="round"/><path d="M50 30 Q40 55 50 70" stroke-linecap="round" opacity="0.6"/></svg>`,
  air: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2" style="width:100%;height:100%"><path d="M20 50 Q50 20 80 50" stroke-linecap="round"/><path d="M20 65 Q50 35 80 65" stroke-linecap="round" opacity="0.6"/></svg>`,
  space: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.5" style="width:100%;height:100%"><circle cx="50" cy="50" r="35" stroke-dasharray="5 5"/><circle cx="50" cy="50" r="15"/><circle cx="50" cy="50" r="5" fill="currentColor"/></svg>`,
};

// ============================================================
// CONTENT DATA
// ============================================================

function getServiceCards() {
  return [
    {
      title: 'Home Vastu Analysis',
      description: 'Comprehensive analysis of your home\'s layout against Vastu principles. Identify energy blockages and receive practical, non-destructive remedies to harmonize your living space.',
      whatYouReceive: ['Detailed floor plan analysis', 'Directional zone assessment', 'Prioritized remedy list (no demolition)', 'Follow-up consultation'],
      serviceValue: 'Home Vastu Analysis',
    },
    {
      title: 'Office & Business Vastu',
      description: 'Optimize your workplace for productivity, prosperity, and employee wellbeing. From entrance placement to cabin positioning, align your business space with Vastu.',
      whatYouReceive: ['Workspace layout review', 'Entrance and reception analysis', 'Department placement guidance', 'Remedy recommendations'],
      serviceValue: 'Office & Business Vastu',
    },
    {
      title: 'Property Selection (Pre-Purchase)',
      description: 'Before you buy a plot, flat, or commercial space, get a Vastu evaluation. Avoid costly corrections later by choosing a property with favorable fundamentals.',
      whatYouReceive: ['Site/plot assessment', 'Building orientation check', 'Surrounding environment review', 'Go/No-go recommendation'],
      serviceValue: 'Property Selection (Pre-Purchase)',
    },
    {
      title: 'Remedies Without Demolition',
      description: 'Practical Vastu corrections using yantras, pyramids, crystals, mirrors, colors, and placement changes. No structural work required.',
      whatYouReceive: ['Customized remedy plan', 'Product recommendations with placement', 'Installation guidance', '30-day follow-up support'],
      serviceValue: 'Remedies Without Demolition',
    },
  ];
}

function getProcessSteps() {
  return [
    { step: 1, title: 'Share Your Floor Plan', description: 'Upload a clear floor plan (PDF, JPG, or PNG) with dimensions and North marked. Hand-drawn sketches work too.' },
    { step: 2, title: 'Discussion of Goals', description: 'A 15-minute call to understand your concerns — health, finances, relationships, sleep, or general harmony.' },
    { step: 3, title: 'Analysis', description: 'We map your space onto the Vastu Purusha Mandala, assess all 8 directions, 5 elements, and the Brahmasthan.' },
    { step: 4, title: 'Report & Remedies', description: 'Receive a detailed PDF report with zone-by-zone findings, prioritized remedies, and product links.' },
    { step: 5, title: 'Follow-up', description: 'A check-in after 30 days to review progress, adjust remedies if needed, and answer questions.' },
  ];
}

function getTestimonials() {
  return [
    {
      quote: 'The Vastu analysis was thorough and practical. No fear-based talk, just clear explanations and simple remedies. Our home feels calmer now.',
      name: 'Priya S.',
      location: 'Bangalore, India',
      service: 'Home Vastu Analysis',
    },
    {
      quote: 'We consulted before buying our flat. The pre-purchase check saved us from a property with serious Southwest issues. Highly recommended.',
      name: 'Rajesh M.',
      location: 'Mumbai, India',
      service: 'Property Selection',
    },
    {
      quote: 'Office Vastu made a noticeable difference in team morale. The remedies were affordable and non-invasive. Professional and honest guidance.',
      name: 'Anita K.',
      location: 'Delhi, India',
      service: 'Office & Business Vastu',
    },
  ];
}

function getFAQs() {
  return [
    {
      question: 'Can Vastu be corrected without demolition?',
      answer: 'Yes. Most Vastu imbalances can be addressed through non-destructive remedies such as yantras, pyramids, crystals, mirrors, color therapy, furniture repositioning, and elemental balancing. Demolition is rarely necessary and we always explore gentle corrections first.',
    },
    {
      question: 'Does Vastu apply to apartments and rented homes?',
      answer: 'Absolutely. The principles of direction, energy flow, and the five elements apply to any enclosed space. While you may not control structural elements in a rental, remedies like placement, colors, and energy tools work effectively in apartments and leased premises.',
    },
    {
      question: 'Is Vastu religious?',
      answer: 'Vastu Shastra is a traditional Indian system of architecture and spatial design. While it has cultural and spiritual roots, its principles — orientation, proportion, energy flow, and elemental balance — are practical and can be applied regardless of personal faith or belief system.',
    },
    {
      question: 'Can I consult before buying a plot or flat?',
      answer: 'Yes, and we strongly recommend it. A pre-purchase Vastu evaluation helps you assess the land\'s orientation, surrounding environment, building placement, and fundamental energy quality. This can save significant cost and effort compared to correcting issues after purchase.',
    },
    {
      question: 'How long does an analysis take?',
      answer: 'A standard home or office analysis takes 3–5 business days after we receive your floor plan and have the initial discussion. Complex commercial properties or multi-building campuses may take longer. You\'ll receive a clear timeline during the goal-setting call.',
    },
    {
      question: 'Do you visit the site or work from the floor plan?',
      answer: 'We primarily work from accurate floor plans with dimensions and North marked, supplemented by photos and video walkthroughs. This allows us to serve clients globally. On-site visits are available for local projects (within NCR) by prior arrangement and at additional cost.',
    },
  ];
}

// ============================================================
// COMPONENT: Hero Visual with animated Mandala
// ============================================================
function HeroVisual() {
  const [rotate, setRotate] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf: number;
    function tick() {
      setRotate(r => (r + 0.02) % 360);
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="hero-visual" style={{ overflow: 'visible' }}>
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: `translate(-50%, -50%) rotate(${rotate}deg)`,
          width: '85%',
          height: '85%',
          maxWidth: 380,
          maxHeight: 380,
          filter: 'drop-shadow(0 0 40px rgba(143, 214, 166, 0.3))',
        }}
        dangerouslySetInnerHTML={{ __html: vastuPurushaMandalaSvg }}
      />
    </div>
  );
}

// ============================================================
// COMPONENT: Five Elements Grid
// ============================================================
function FiveElementsGrid() {
  const elements = [
    { key: 'earth', name: 'Earth (Prithvi)', meaning: 'Stability, grounding, nourishment', zones: 'SW (Master bedroom, safe, heavy storage), Centre (Brahmasthan)', color: '#c9a962' },
    { key: 'water', name: 'Water (Jala)', meaning: 'Flow, clarity, wealth, emotions', zones: 'N (Wealth zone, cash counter, living room), NE (Prayer room, water source)', color: '#5aa9e6' },
    { key: 'fire', name: 'Fire (Agni)', meaning: 'Energy, transformation, digestion, reputation', zones: 'SE (Kitchen, electricals, inverter), S (Bedroom, heavy furniture)', color: '#e87d4a' },
    { key: 'air', name: 'Air (Vayu)', meaning: 'Movement, communication, breath, support', zones: 'NW (Guest room, store, toilet), E (Entrance, living room)', color: '#a8d5ba' },
    { key: 'space', name: 'Space (Akasha)', meaning: 'Expansion, connection, spirituality, openness', zones: 'Centre (Brahmasthan — keep open), W (Dining, children\'s room, study)', color: '#d4b8e6' },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
      {elements.map((el) => (
        <div key={el.key} className="glass" style={{ padding: '24px', borderRadius: '20px' }}>
          <div style={{ width: '70px', height: '70px', margin: '0 auto 16px', color: el.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {el.key === 'earth' && <div dangerouslySetInnerHTML={{ __html: elementSymbols.earth }} />}
            {el.key === 'water' && <div dangerouslySetInnerHTML={{ __html: elementSymbols.water }} />}
            {el.key === 'fire' && <div dangerouslySetInnerHTML={{ __html: elementSymbols.fire }} />}
            {el.key === 'air' && <div dangerouslySetInnerHTML={{ __html: elementSymbols.air }} />}
            {el.key === 'space' && <div dangerouslySetInnerHTML={{ __html: elementSymbols.space }} />}
          </div>
          <h4 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '18px', fontWeight: 500, color: '#fff', margin: '0 0 8px', textAlign: 'center' }}>
            {el.name}
          </h4>
          <p style={{ fontSize: '13px', color: '#9aa3bd', lineHeight: 1.6, margin: '0 0 12px', textAlign: 'center' }}>
            {el.meaning}
          </p>
          <div style={{ fontSize: '12px', color: '#8fd6a6', lineHeight: 1.5, borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '12px' }}>
            <strong>Governs:</strong> {el.zones}
          </div>
        </div>
      ))}
    </div>
  );
}

// ============================================================
// COMPONENT: Compass Diagram Section
// ============================================================
function DirectionsMandalaSection() {
  return (
    <section className="sec">
      <div className="sec-h center">
        <span className="eyebrow" style={{ color: '#8fd6a6' }}>Directions &amp; Mandala</span>
        <h2>The Eight Directions &amp; The Vastu Purusha Mandala</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'start' }}>
        {/* Left: Compass Diagram */}
        <div className="glass" style={{ padding: '24px', borderRadius: '20px', minHeight: 420 }}>
          <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '18px', marginBottom: '20px', color: '#fff', textAlign: 'center' }}>
            Compass Rose: Eight Directions
          </h3>
          <div style={{ position: 'relative', width: '100%', aspectRatio: '1', maxWidth: 380, margin: '0 auto' }}>
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '100%',
                height: '100%',
              }}
              dangerouslySetInnerHTML={{ __html: compassRoseSvg }}
            />
          </div>
          <p style={{ fontSize: '13px', color: '#9aa3bd', lineHeight: 1.6, marginTop: '20px', textAlign: 'center' }}>
            Each of the eight directions is governed by a deity and an element. Aligning rooms and functions with their natural direction creates harmony. The center (Brahmasthan) belongs to Space — keep it open and uncluttered.
          </p>
        </div>

        {/* Right: Mandala Explainer */}
        <div>
          <div className="glass" style={{ padding: '24px', marginBottom: '24px', borderRadius: '20px' }}>
            <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '18px', marginBottom: '16px', color: '#fff' }}>
              The Vastu Purusha Mandala
            </h3>
            <p style={{ fontSize: '13px', color: '#9aa3bd', lineHeight: 1.7, marginBottom: '16px' }}>
              The Vastu Purusha Mandala is the metaphysical blueprint of any building. It is an 8×8 grid (64 squares) representing the cosmic being (Purusha) lying with his head in the Northeast and feet in the Southwest. Each square corresponds to a specific deity and energy quality.
            </p>
            <p style={{ fontSize: '13px', color: '#9aa3bd', lineHeight: 1.7, marginBottom: '16px' }}>
              The central 4 squares (Brahmasthan) are the heart of the space — belonging to Brahma and the element of Space. This zone must remain open, well-lit, and free of pillars, toilets, or heavy storage. It is the lungs of the building.
            </p>
            <p style={{ fontSize: '13px', color: '#9aa3bd', lineHeight: 1.7, marginBottom: '0' }}>
              When you overlay this mandala onto your floor plan, each room falls into a specific zone. We assess whether the room's function matches the zone's natural energy. Misalignments create stress; corrections restore flow.
            </p>
          </div>

          <div className="glass" style={{ padding: '24px', borderRadius: '20px' }}>
            <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '18px', marginBottom: '16px', color: '#fff' }}>
              Mapping the Mandala to Your Floor Plan
            </h3>
            <div style={{ display: 'grid', gap: '12px' }}>
              {[
                'Mark true North on your floor plan (compass, not sunrise).',
                'Divide the plan into a 3×3 grid (9 zones) for practical use.',
                'Identify which room falls in each directional zone.',
                'Compare room function to the zone\'s ideal use (see compass above).',
                'Note the Brahmasthan (center) — is it open, cluttered, or has a toilet/pillar?',
                'Prioritize corrections: Brahmasthan first, then NE, then SW, then others.',
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '13px', color: '#9aa3bd', lineHeight: 1.6 }}>
                  <div style={{ width: '20px', height: '20px', borderRadius: '4px', background: 'rgba(143, 214, 166, 0.15)', color: '#8fd6a6', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2, fontSize: '11px', fontWeight: 600 }}>
                    {i + 1}
                  </div>
                  <div>{item}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// COMPONENT: Services Section
// ============================================================
function ServicesSection({ onInquire }: { onInquire: (service: string) => void }) {
  const services = getServiceCards();
  return (
    <section className="sec">
      <div className="sec-h center">
        <span className="eyebrow" style={{ color: '#8fd6a6' }}>Our Services</span>
        <h2>How We Can Help</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
        {services.map((service, i) => (
          <div key={i} className="glass" style={{ padding: '24px', borderRadius: '20px', display: 'flex', flexDirection: 'column', height: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(143, 214, 166, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <span style={{ fontSize: '18px', color: '#8fd6a6' }}>•</span>
              </div>
              <h4 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '16px', fontWeight: 500, color: '#fff', margin: 0 }}>
                {service.title}
              </h4>
            </div>
            <p style={{ fontSize: '13px', color: '#9aa3bd', lineHeight: 1.6, margin: '0 0 16px', flex: 1 }}>
              {service.description}
            </p>
            <div style={{ marginBottom: '16px', paddingTop: '16px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8fd6a6', marginBottom: '8px', fontWeight: 600 }}>
                What You Receive
              </div>
              <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '12px', color: '#9aa3bd', lineHeight: 1.8 }}>
                {service.whatYouReceive.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
            <button
              className="btn btn-gold w-full"
              style={{ marginTop: 'auto', justifyContent: 'center', gap: '8px' }}
              onClick={() => onInquire(service.serviceValue)}
            >
              Inquire
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

// ============================================================
// COMPONENT: Recommended Products
// ============================================================
function VastuProductsSection() {
  const { products: ctxProducts, addToCart } = useApp();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const res = await fetch('/api/products?category=Vastu');
        const data = await res.json();
        if (mounted) {
          setProducts(data.filter((p: any) => p.category === 'Vastu' || p.cat === 'Vastu').slice(0, 8));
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
    <section className="sec" id="vastu-products">
      <div className="sec-h center">
        <span className="eyebrow" style={{ color: '#8fd6a6' }}>Recommended Products</span>
        <h2>Vastu Remedies &amp; Tools</h2>
      </div>

      <div style={{ marginBottom: '32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
          {products.map((p) => (
            <ProductCard key={p.id} p={p} addToCart={addToCart} />
          ))}
        </div>
      </div>

      <div style={{ textAlign: 'center', marginTop: '32px' }}>
        <a href="/shop?category=Vastu" className="btn btn-line btn-sm" style={{ padding: '12px 24px', fontSize: '14px' }}>
          View all in shop
        </a>
      </div>
    </section>
  );
}

// ============================================================
// COMPONENT: Process Timeline
// ============================================================
function ProcessSection() {
  const steps = getProcessSteps();
  return (
    <section className="sec">
      <div className="sec-h center">
        <span className="eyebrow" style={{ color: '#8fd6a6' }}>Our Process</span>
        <h2>Five Steps to a Harmonious Space</h2>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: '24px',
        maxWidth: '1100px',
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
          background: 'linear-gradient(90deg, transparent, rgba(143, 214, 166, 0.3), transparent)',
          zIndex: 0,
        }} />

        {steps.map((step) => (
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
                background: 'linear-gradient(135deg, rgba(143, 214, 166, 0.2), transparent)',
                border: '1px solid rgba(143, 214, 166, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 12px',
                fontSize: '18px',
                color: '#8fd6a6',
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
  const testimonials = getTestimonials();
  return (
    <section className="sec">
      <div className="sec-h center">
        <span className="eyebrow" style={{ color: '#8fd6a6' }}>Testimonials</span>
        <h2>What Clients Say</h2>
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
              <span style={{ fontSize: '13px', color: '#8fd6a6', fontWeight: 500 }}>{t.name}</span>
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
  const faqs = getFAQs();
  return (
    <section className="sec">
      <div className="sec-h center">
        <span className="eyebrow" style={{ color: '#8fd6a6' }}>Frequently Asked</span>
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
// COMPONENT: Inquiry Form
// ============================================================
function InquiryFormSection({ initialService }: { initialService?: string }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [fileInfo, setFileInfo] = useState<{ name: string; size: number } | null>(null);
  const [selectedService, setSelectedService] = useState(initialService || '');

  const services = getServiceCards().map(s => s.serviceValue);
  const propertyTypes = ['Home', 'Apartment', 'Office', 'Plot', 'Other'];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        setError('File size must be under 10 MB');
        e.target.value = '';
        setFileInfo(null);
        return;
      }
      const validTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
      if (!validTypes.includes(file.type)) {
        setError('Only PDF, JPG, or PNG files are allowed');
        e.target.value = '';
        setFileInfo(null);
        return;
      }
      setFileInfo({ name: file.name, size: file.size });
      setError('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formRef.current) return;

    const formData = new FormData(formRef.current);
    const name = formData.get('name');
    const email = formData.get('email');
    const phone = formData.get('phone') || '';
    const service = formData.get('service');
    const propertyType = formData.get('propertyType');
    const message = formData.get('message');
    const consent = formData.get('consent') === 'on';
    const honeypot = formData.get('honeypot');

    // Honeypot check
    if (honeypot && honeypot.toString().trim()) {
      return;
    }

    if (!name || !email || !service || !propertyType || !message || !consent) {
      setError('Please fill all required fields and consent');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.toString())) {
      setError('Invalid email format');
      return;
    }

    // In production, you'd upload the file to a storage service and get a URL
    // For now, we'll store the file info in the inquiry
    const floorPlanName = fileInfo?.name;
    const floorPlanUrl = floorPlanName ? `/uploads/${floorPlanName}` : undefined;

    setSubmitting(true);

    try {
      const res = await fetch('/api/vastu-inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: String(name).trim(),
          email: String(email).trim().toLowerCase(),
          phone: phone ? String(phone).trim() : '',
          service: String(service).trim(),
          propertyType: String(propertyType).trim(),
          message: String(message).trim(),
          consent: true,
          floorPlanUrl,
          floorPlanName,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Submission failed');
      }

      setSubmitted(true);
      if (formRef.current) formRef.current.reset();
      setFileInfo(null);
      setSelectedService('');
    } catch (err: any) {
      setError(err.message || 'Failed to submit inquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <section id="vastu-inquiry" style={{ padding: '64px 0', textAlign: 'center' }}>
        <div className="glass" style={{ padding: '48px 32px', maxWidth: '500px', margin: '0 auto', borderRadius: '24px' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(127, 224, 176, 0.15)', border: '1px solid rgba(127, 224, 176, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', fontSize: '28px', color: '#7fe0b0' }}>✓</div>
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '28px', fontWeight: 300, marginBottom: '16px', color: '#fff' }}>
            Inquiry Received
          </h2>
          <p style={{ fontSize: '15px', color: '#9aa3bd', lineHeight: 1.7, marginBottom: '24px' }}>
            Thank you for reaching out. We\'ll review your details and respond within 24 hours with next steps.
          </p>
          <button
            className="btn btn-gold btn-sm"
            onClick={() => setSubmitted(false)}
            style={{ padding: '12px 28px' }}
          >
            Send Another Inquiry
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="vastu-inquiry" style={{ padding: '64px 0' }}>
      <div className="sec-h center">
        <span className="eyebrow" style={{ color: '#8fd6a6' }}>Send an Inquiry</span>
        <h2>Connect with Us</h2>
      </div>

      <form
        ref={formRef}
        onSubmit={handleSubmit}
        style={{ margin: '0 auto' }}
      >
        <input type="hidden" name="honeypot" />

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

        <div className="field" style={{ marginBottom: '24px' }}>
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

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
          <div className="field">
            <label htmlFor="service" style={{ display: 'block', fontSize: '13px', color: '#9aa3bd', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Service *</label>
            <select
              id="service"
              name="service"
              required
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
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
              <option value="" disabled>Select a service</option>
              {services.map((s, i) => (
                <option key={i} value={s}>{s}</option>
              ))}
              <option value="General">General Inquiry</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="propertyType" style={{ display: 'block', fontSize: '13px', color: '#9aa3bd', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Property Type *</label>
            <select
              id="propertyType"
              name="propertyType"
              defaultValue=""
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
              <option value="" disabled>Select property type</option>
              {propertyTypes.map((t, i) => (
                <option key={i} value={t}>{t}</option>
              ))}
            </select>
          </div>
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
            placeholder="Describe your concern — e.g., sleep issues, financial stress, health concerns, general harmony, or pre-purchase check."
          ></textarea>
        </div>

        <div className="field" style={{ marginBottom: '24px' }}>
          <label htmlFor="floorPlan" style={{ display: 'block', fontSize: '13px', color: '#9aa3bd', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Floor Plan (PDF, JPG, or PNG — max 10 MB, optional)</label>
          <input
            type="file"
            id="floorPlan"
            name="floorPlan"
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={handleFileChange}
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
          />
          {fileInfo && (
            <div style={{ marginTop: '8px', fontSize: '12px', color: '#8fd6a6', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>✓</span>
              <span>{fileInfo.name} ({(fileInfo.size / 1024).toFixed(1)} KB)</span>
            </div>
          )}
          {error && (
            <div style={{ marginTop: '8px', fontSize: '12px', color: '#ff8fa3' }}>{error}</div>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '24px' }}>
          <input
            type="checkbox"
            id="consent"
            name="consent"
            required
            style={{ width: 'auto', marginTop: '4px' }}
          />
          <label htmlFor="consent" style={{ fontSize: '13px', color: '#9aa3bd', cursor: 'pointer', lineHeight: 1.6 }}>
            I consent to receive Vastu guidance communications. I understand this is not a substitute for professional architectural, structural, legal, medical, or financial advice. Outcomes vary and no results are guaranteed.
          </label>
        </div>

        <button
          type="submit"
          className="btn btn-gold w-full"
          disabled={submitting}
          style={{
            marginTop: '16px',
            justifyContent: 'center',
            gap: '8px',
            padding: '16px',
            fontSize: '15px',
          }}
        >
          <span>{submitting ? 'Sending...' : 'Send Inquiry'}</span>
        </button>
      </form>
    </section>
  );
}

// ============================================================
// COMPONENT: Festival Banner Slot
// ============================================================
function FestivalBanner() {
  // In production, this would fetch from an admin-managed campaign API
  // For now, we'll show a placeholder that can be replaced by admin content
  const [campaign, setCampaign] = useState<{ name: string; code: string; start: string; end: string } | null>(null);

  useEffect(() => {
    // Check for active campaign
    const campaigns = [
      {
        name: 'Diwali Light Sale: 20% off all yantras and lamps',
        code: 'DIWALI20',
        start: new Date(Date.now() - 36e5).toISOString(),
        end: new Date(Date.now() + 5 * 864e5).toISOString(),
      },
    ];
    const now = new Date().toISOString();
    const active = campaigns.find(c => c.start <= now && c.end >= now);
    if (active) setCampaign(active);
  }, []);

  if (!campaign) return null;

  return (
    <div id="fest-banner" style={{
      margin: '0 -24px 24px',
      background: 'rgba(143, 214, 166, 0.1)',
      borderRadius: '16px 16px 0 0',
      border: '1px solid rgba(143, 214, 166, 0.22)',
      padding: '16px 24px',
      textAlign: 'center',
      color: '#8fd6a6',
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
// COMPONENT: Disclaimer Strip
// ============================================================
function DisclaimerStrip() {
  return (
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
      <span style={{ fontWeight: 500, color: '#8fd6a6' }}>
        Vastu Shastra guidance on this site is offered for wellbeing and cultural interest.
      </span>
      <span style={{ marginLeft: '12px' }}>
        It is not a substitute for professional architectural, structural, legal, medical or financial advice. Outcomes vary and no results are guaranteed.
      </span>
    </div>
  );
}

// ============================================================
// MAIN PAGE COMPONENT
// ============================================================
export default function VastuPage() {
  const [selectedService, setSelectedService] = useState<string>('');

  const handleInquire = (service: string) => {
    setSelectedService(service);
    // Scroll to form
    setTimeout(() => {
      const formSection = document.getElementById('vastu-inquiry');
      if (formSection) formSection.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <section id="p-vastu" className="min-h-screen">
      <div className="starfield-bg"></div>

      <Container>
        {/* ============================================================
         * 1. Festival Banner Slot (admin-managed)
         * ============================================================ */}
        <FestivalBanner />

        {/* ============================================================
         * 2. Hero Section
         * ============================================================ */}
        <section className="hero-section">
          <div className="hero-content">
            <span className="hero-eyebrow" style={{ color: '#8fd6a6' }}>Sacred Space · Vastu Shastra</span>
            <h1 className="hero-headline">
              Harmonize Your Space<br />
              <em>With the Wisdom of Vastu</em>
            </h1>
            <p className="hero-lead">
              Vastu Shastra is the traditional Indian system of architecture and spatial harmony.
              It aligns your home or workplace with the five elements and eight directions to support
              health, prosperity, and peace of mind — without demolition or dogma.
            </p>
            <div className="hero-actions">
              <button
                className="btn btn-gold"
                onClick={() => {
                  setSelectedService('Home Vastu Analysis');
                  const formSection = document.getElementById('vastu-inquiry');
                  if (formSection) formSection.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Send an Inquiry
              </button>
              <button
                className="btn btn-line"
                onClick={() => {
                  const productsSection = document.getElementById('vastu-products');
                  if (productsSection) productsSection.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Explore Vastu Products
              </button>
            </div>
            <div className="hero-labels">
              <span className="hero-label" style={{ background: 'rgba(143, 214, 166, 0.1)', borderColor: 'rgba(143, 214, 166, 0.22)', color: '#8fd6a6' }}>
                Ancient architecture
              </span>
              <span className="hero-label" style={{ background: 'rgba(143, 214, 166, 0.1)', borderColor: 'rgba(143, 214, 166, 0.22)', color: '#8fd6a6' }}>
                Non-destructive remedies
              </span>
              <span className="hero-label" style={{ background: 'rgba(143, 214, 166, 0.1)', borderColor: 'rgba(143, 214, 166, 0.22)', color: '#8fd6a6' }}>
                Practical guidance
              </span>
            </div>
            <div className="proof-line" style={{
              padding: '12px 20px',
              background: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid rgba(143, 214, 166, 0.2)',
              borderRadius: '16px',
              marginTop: '24px',
              fontSize: '14px',
              color: '#9aa3bd',
              lineHeight: 1.6,
            }}>
              [X] homes and workplaces analysed
            </div>
          </div>

          {/* Animated Vastu Purusha Mandala visual on the right */}
          <HeroVisual />
        </section>

        {/* ============================================================
         * 3. What is Vastu Shastra
         * ============================================================ */}
        <section className="sec">
          <div className="sec-h center">
            <span className="eyebrow" style={{ color: '#8fd6a6' }}>What is Vastu?</span>
            <h2>Vastu Shastra: Architecture as Wellbeing</h2>
          </div>

          <div style={{ marginBottom: '32px', margin: '0 auto 32px' }}>
            <p style={{ fontSize: '16px', color: '#9aa3bd', lineHeight: 1.8, marginBottom: '24px' }}>
              Vastu Shastra is a traditional Indian system of architecture that treats buildings as living organisms.
              It maps the relationship between the built environment, the five elements (Earth, Water, Fire, Air, Space),
              the eight directions, and human wellbeing. The word "Vastu" means dwelling, and "Shastra" means science or teaching.
            </p>
            <p style={{ fontSize: '16px', color: '#9aa3bd', lineHeight: 1.8, marginBottom: '0' }}>
              Far from superstition, Vastu principles address orientation, proportion, ventilation, natural light,
              spatial flow, and elemental balance — factors that modern building biology and environmental psychology
              also recognize as essential for health and comfort. Our approach is practical, non-dogmatic, and
              focused on remedies that work with your existing space.
            </p>
          </div>

          <div className="glass" style={{ padding: '28px', margin: '0 auto' }}>
            <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '22px', marginBottom: '20px', color: '#fff', textAlign: 'center' }}>
              Key Ideas of Vastu
            </h3>
            <div className="key-ideas-grid" style={{ display: 'grid', gap: '16px', gridTemplateColumns: 'repeat(4, 1fr)' }}>
              {[
                { title: 'Directions', desc: 'Each of the 8 directions carries specific energy qualities governed by a deity and element.' },
                { title: 'Five Elements', desc: 'Earth, Water, Fire, Air, Space balanced in their zones.' },
                { title: 'Brahmasthan', desc: 'Central zone (Space element) — keep it open and uncluttered.' },
                { title: 'Remedies First', desc: 'Yantras, pyramids, colors, mirrors, placement — rarely demolition.' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', padding: '18px', background: 'rgba(255,255,255,0.03)', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.04)' }}>
                  <div style={{ width: '22px', height: '22px', borderRadius: '6px', background: 'rgba(143, 214, 166, 0.15)', flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <span style={{ fontSize: '16px', color: '#fff', fontWeight: 500, display: 'block', marginBottom: '6px' }}>{item.title}</span>
                    <span style={{ fontSize: '14px', color: '#9aa3bd', lineHeight: 1.5 }}>{item.desc}</span>
                  </div>
                </div>
              ))}
            </div>
            <style>{`
              @media (max-width: 1060px) {
                .key-ideas-grid { grid-template-columns: repeat(2, 1fr) !important; }
              }
              @media (max-width: 480px) {
                .key-ideas-grid { grid-template-columns: 1fr !important; }
              }
            `}</style>
          </div>
        </section>

        {/* ============================================================
         * 4. The Five Elements (Pancha Mahabhutas)
         * ============================================================ */}
        <section className="sec">
          <div className="sec-h center">
            <span className="eyebrow" style={{ color: '#8fd6a6' }}>Pancha Mahabhutas</span>
            <h2>The Five Elements</h2>
          </div>

          <p style={{ fontSize: '15px', color: '#9aa3bd', lineHeight: 1.7, maxWidth: '800px', margin: '0 auto 32px', textAlign: 'center' }}>
            Every direction in Vastu is governed by one of the five elements. Balancing these elements in their
            natural zones creates a space that supports the occupants' physical, mental, and financial wellbeing.
          </p>

          <FiveElementsGrid />
        </section>

        {/* ============================================================
         * 5. Directions and the Mandala
         * ============================================================ */}
        <DirectionsMandalaSection />

        {/* ============================================================
         * 6. Our Services
         * ============================================================ */}
        <ServicesSection onInquire={handleInquire} />

        {/* ============================================================
         * 7. Recommended Products (Vastu category)
         * ============================================================ */}
        <VastuProductsSection />

        {/* ============================================================
         * 8. Process: 5 Steps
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
         * 11. Inquiry Form
         * ============================================================ */}
        <InquiryFormSection initialService={selectedService} />

        {/* ============================================================
         * 12. Closing CTA Band
         * ============================================================ */}
        <div className="glass" style={{ padding: '48px', margin: '64px -24px 0', borderRadius: '24px 24px 0 0', textAlign: 'center', border: '1px solid rgba(143, 214, 166, 0.2)', borderBottom: 'none', background: 'linear-gradient(150deg, rgba(26, 63, 207, 0.16), rgba(143, 214, 166, 0.08) 60%)' }}>
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 300, marginBottom: 16, color: '#fff' }}>
            Ready to Harmonize Your Space?
          </h2>
          <p style={{ fontSize: 17, color: '#9aa3bd', maxWidth: 540, margin: '0 auto 32px', lineHeight: 1.8 }}>
            Share your floor plan and concerns. We\'ll respond with a clear path forward — no fear, no pressure.
          </p>
          <button
            className="btn btn-gold"
            style={{ padding: '16px 36px', fontSize: 16 }}
            onClick={() => {
              setSelectedService('Home Vastu Analysis');
              const formSection = document.getElementById('vastu-inquiry');
              if (formSection) formSection.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Send an Inquiry
          </button>
        </div>

        {/* ============================================================
         * 13. Disclaimer Strip
         * ============================================================ */}
        <DisclaimerStrip />

      </Container>
    </section>
  );
}