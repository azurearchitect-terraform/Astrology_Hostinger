'use client';

import { Container } from '@/components/layout/Container';
import { useApp } from '@/lib/AppContext';
import { useState, useEffect, useRef } from 'react';
import { ProductCard } from '@/app/shop/ProductCard';

// ============================================================
// TYPE DEFINITIONS
// ============================================================

export interface DemonologyInquiry {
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

// ============================================================
// ORIGINAL SVG ARTWORK - Demonology Motifs (Scholarly/Protective)
// ============================================================

// Protective Seal - Original geometric design inspired by historical protective circles
const protectiveSealSvg = `<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="1.2" style="width:100%;height:100%">
  <!-- Outer protective circle -->
  <circle cx="100" cy="100" r="90" stroke="currentColor" stroke-width="2" fill="none"/>
  <!-- Middle circle -->
  <circle cx="100" cy="100" r="65" stroke="currentColor" stroke-width="1" fill="none" stroke-dasharray="4 4"/>
  <!-- Inner circle -->
  <circle cx="100" cy="100" r="35" stroke="currentColor" stroke-width="1.5" fill="none"/>
  <!-- Central bindu -->
  <circle cx="100" cy="100" r="6" fill="currentColor"/>
  <!-- Four cardinal protective crosses -->
  <g stroke="currentColor" stroke-width="1.5">
    <line x1="100" y1="10" x2="100" y2="30"/>
    <line x1="100" y1="170" x2="100" y2="190"/>
    <line x1="10" y1="100" x2="30" y2="100"/>
    <line x1="170" y1="100" x2="190" y2="100"/>
  </g>
  <!-- Intermediate protective marks -->
  <g stroke="currentColor" stroke-width="1">
    <line x1="55" y1="55" x2="75" y2="75"/>
    <line x1="125" y1="55" x2="145" y2="75"/>
    <line x1="55" y1="145" x2="75" y2="125"/>
    <line x1="125" y1="145" x2="145" y2="125"/>
  </g>
  <!-- Inner geometric pattern: interlocking squares (protection schema) -->
  <g stroke="currentColor" stroke-width="0.8" opacity="0.6">
    <rect x="65" y="65" width="70" height="70" fill="none"/>
    <rect x="55" y="55" width="90" height="90" fill="none"/>
  </g>
  <!-- Eight directional protective sigils (abstract, not historical) -->
  <g font-size="14" font-family="serif" fill="currentColor" text-anchor="middle" opacity="0.5">
    <text x="100" y="25">⛤</text>
    <text x="175" y="105">⛤</text>
    <text x="100" y="185">⛤</text>
    <text x="25" y="105">⛤</text>
  </g>
</svg>`;

// Manuscript Flourish - Decorative border element
const manuscriptFlourishSvg = `<svg viewBox="0 0 300 80" fill="none" stroke="currentColor" stroke-width="1.5" style="width:100%;height:100%">
  <g stroke="currentColor" stroke-width="1.5" fill="none">
    <!-- Central flourish -->
    <path d="M150 40 Q130 20 110 30 Q90 40 100 55 Q110 70 130 60 Q150 50 170 60 Q190 70 200 55 Q210 40 190 30 Q170 20 150 40" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- Side flourishes -->
    <path d="M50 40 Q35 25 25 40 Q15 55 20 65 Q25 75 40 70 Q55 65 65 70 Q75 75 80 65 Q90 55 80 40 Q70 25 50 40" stroke-width="1" opacity="0.6"/>
    <path d="M250 40 Q265 25 275 40 Q285 55 280 65 Q275 75 260 70 Q245 65 235 70 Q225 75 220 65 Q210 55 220 40 Q230 25 250 40" stroke-width="1" opacity="0.6"/>
  </g>
</svg>`;

// Wax Seal Shape
const waxSealSvg = `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.5" style="width:100%;height:100%">
  <!-- Wax seal outer drips -->
  <path d="M50 5 Q40 8 35 15 Q30 22 32 30 Q28 38 35 42 Q42 48 50 45 Q58 48 65 42 Q72 38 68 30 Q70 22 65 15 Q60 8 50 5" stroke="currentColor" stroke-width="2" fill="none"/>
  <!-- Inner seal impression area -->
  <circle cx="50" cy="50" r="28" stroke="currentColor" stroke-width="1" fill="none" stroke-dasharray="3 3"/>
  <!-- Central protective mark -->
  <g stroke="currentColor" stroke-width="2">
    <line x1="50" y1="30" x2="50" y2="55"/>
    <line x1="35" y1="42" x2="65" y2="42"/>
  </g>
  <!-- Small protective marks around -->
  <g stroke="currentColor" stroke-width="1" opacity="0.6">
    <circle cx="50" cy="25" r="3"/>
    <circle cx="65" cy="40" r="3"/>
    <circle cx="50" cy="55" r="3"/>
    <circle cx="35" cy="40" r="3"/>
  </g>
</svg>`;

// Apotropaic Symbol - Original protective symbol
const apotropaicSvg = `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2" style="width:100%;height:100%">
  <!-- Outer circle -->
  <circle cx="50" cy="50" r="42" stroke="currentColor" stroke-width="2" fill="none"/>
  <!-- Central vertical line -->
  <line x1="50" y1="15" x2="50" y2="85" stroke="currentColor" stroke-width="2"/>
  <!-- Central horizontal line -->
  <line x1="15" y1="50" x2="85" y2="50" stroke="currentColor" stroke-width="2"/>
  <!-- Diagonal lines (eight rays) -->
  <g stroke="currentColor" stroke-width="1.5">
    <line x1="25" y1="25" x2="35" y2="35"/>
    <line x1="65" y1="35" x2="75" y2="25"/>
    <line x1="25" y1="75" x2="35" y2="65"/>
    <line x1="65" y1="65" x2="75" y2="75"/>
  </g>
  <!-- Small protective circles at cardinal points -->
  <g stroke="currentColor" stroke-width="1.5" fill="currentColor">
    <circle cx="50" cy="15" r="4"/>
    <circle cx="85" cy="50" r="4"/>
    <circle cx="50" cy="85" r="4"/>
    <circle cx="15" cy="50" r="4"/>
  </g>
</svg>`;

// Salt and Iron - Protective elements
const saltIronSvg = `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.5" style="width:100%;height:100%">
  <!-- Salt crystal (cubic) -->
  <g transform="translate(20, 20)">
    <path d="M15 5 L25 15 L25 35 L15 45 L5 35 L5 15 Z" stroke="currentColor" stroke-width="1.5" fill="none"/>
    <line x1="15" y1="5" x2="15" y2="45" stroke="currentColor" stroke-width="1" opacity="0.6"/>
    <line x1="5" y1="15" x2="25" y2="15" stroke="currentColor" stroke-width="1" opacity="0.6"/>
    <line x1="5" y1="35" x2="25" y2="35" stroke="currentColor" stroke-width="1" opacity="0.6"/>
  </g>
  <!-- Iron nail -->
  <g transform="translate(55, 20)">
    <line x1="15" y1="15" x2="15" y2="65" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
    <path d="M8 20 L15 15 L22 20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="15" y1="15" x2="15" y2="10" stroke="currentColor" stroke-width="1" stroke-dasharray="2 2"/>
  </g>
  <!-- Salt line -->
  <path d="M10 85 Q25 75 50 85 Q75 95 90 85" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-dasharray="5 3"/>
  <g stroke="currentColor" stroke-width="1" opacity="0.5" fill="currentColor">
    <circle cx="15" cy="85" r="1.5"/>
    <circle cx="30" cy="80" r="1.5"/>
    <circle cx="45" cy="86" r="1.5"/>
    <circle cx="60" cy="84" r="1.5"/>
    <circle cx="75" cy="87" r="1.5"/>
    <circle cx="88" cy="85" r="1.5"/>
  </g>
</svg>`;

// Smoke Cleansing - Incense/smudge
const smokeSvg = `<svg viewBox="0 0 100 120" fill="none" stroke="currentColor" stroke-width="1.5" style="width:100%;height:100%">
  <!-- Abalone shell / bowl -->
  <path d="M20 85 Q20 70 35 60 Q50 50 65 60 Q80 70 80 85" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>
  <line x1="35" y1="60" x2="65" y2="60" stroke="currentColor" stroke-width="1" opacity="0.4"/>
  <!-- Herb bundle -->
  <g stroke="currentColor" stroke-width="1.5" fill="none">
    <line x1="40" y1="60" x2="38" y2="35" stroke-linecap="round"/>
    <line x1="45" y1="60" x2="42" y2="32" stroke-linecap="round"/>
    <line x1="50" y1="60" x2="48" y2="30" stroke-linecap="round"/>
    <line x1="55" y1="60" x2="55" y2="28" stroke-linecap="round"/>
    <line x1="60" y1="60" x2="62" y2="32" stroke-linecap="round"/>
  </g>
  <!-- Binding -->
  <line x1="35" y1="45" x2="65" y2="45" stroke="currentColor" stroke-width="1" opacity="0.5"/>
  <line x1="35" y1="50" x2="65" y2="50" stroke="currentColor" stroke-width="1" opacity="0.5"/>
  <!-- Smoke wisps -->
  <g stroke="currentColor" stroke-width="1" opacity="0.4" fill="none" stroke-linecap="round">
    <path d="M50 28 Q40 20 50 12 Q60 20 50 28"/>
    <path d="M42 32 Q35 25 42 18 Q49 25 42 32" opacity="0.3"/>
    <path d="M58 32 Q65 25 58 18 Q51 25 58 32" opacity="0.3"/>
  </g>
</svg>`;

// Prayer/Blessing - Hands in prayer
const prayerSvg = `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.5" style="width:100%;height:100%">
  <!-- Hands in prayer position -->
  <path d="M30 75 Q25 65 28 55 Q30 45 35 40 Q40 35 45 38 Q50 40 55 38 Q60 35 65 40 Q70 45 72 55 Q75 65 70 75" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- Fingers -->
  <g stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
    <line x1="35" y1="40" x2="33" y2="25"/>
    <line x1="40" y1="38" x2="39" y2="22"/>
    <line x1="45" y1="38" x2="45" y2="20"/>
    <line x1="50" y1="40" x2="51" y2="20"/>
    <line x1="55" y1="38" x2="57" y2="22"/>
    <line x1="60" y1="38" x2="61" y2="25"/>
    <line x1="65" y1="40" x2="67" y2="28"/>
  </g>
  <!-- Sleeve/cuff lines -->
  <g stroke="currentColor" stroke-width="1" opacity="0.4">
    <line x1="28" y1="70" x2="40" y2="70"/>
    <line x1="60" y1="70" x2="72" y2="70"/>
  </g>
  <!-- Radiant lines above (blessing) -->
  <g stroke="currentColor" stroke-width="1" opacity="0.3" stroke-linecap="round">
    <line x1="45" y1="20" x2="45" y2="8"/>
    <line x1="40" y1="22" x2="35" y2="12"/>
    <line x1="50" y1="22" x2="55" y2="12"/>
    <line x1="35" y1="25" x2="28" y2="18"/>
    <line x1="55" y1="25" x2="62" y2="18"/>
  </g>
</svg>`;

// Protective Talisman - Pentacle-like but original
const talismanSvg = `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.5" style="width:100%;height:100%">
  <!-- Outer circle -->
  <circle cx="50" cy="50" r="42" stroke="currentColor" stroke-width="2" fill="none"/>
  <!-- Inner circle -->
  <circle cx="50" cy="50" r="28" stroke="currentColor" stroke-width="1" fill="none" stroke-dasharray="3 3"/>
  <!-- Central protective geometry: upright diamond with cross -->
  <g stroke="currentColor" stroke-width="2">
    <path d="M50 20 L70 50 L50 80 L30 50 Z" fill="none"/>
    <line x1="50" y1="20" x2="50" y2="80"/>
    <line x1="30" y1="50" x2="70" y2="50"/>
  </g>
  <!-- Four corner protective marks -->
  <g stroke="currentColor" stroke-width="1.5" fill="currentColor">
    <circle cx="20" cy="20" r="3"/>
    <circle cx="80" cy="20" r="3"/>
    <circle cx="20" cy="80" r="3"/>
    <circle cx="80" cy="80" r="3"/>
  </g>
  <!-- Small inscription marks (abstract, not real text) -->
  <g stroke="currentColor" stroke-width="0.8" opacity="0.5" font-size="8" font-family="serif">
    <text x="50" y="48" text-anchor="middle">◆</text>
  </g>
</svg>`;

// Grounding - Tree roots / feet on earth
const groundingSvg = `<svg viewBox="0 0 100 120" fill="none" stroke="currentColor" stroke-width="1.5" style="width:100%;height:100%">
  <!-- Feet on ground -->
  <g stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round">
    <path d="M25 25 Q25 15 35 12 Q45 15 45 25" />
    <path d="M55 25 Q55 15 65 12 Q75 15 75 25" />
  </g>
  <!-- Ankles -->
  <g stroke="currentColor" stroke-width="1.5">
    <line x1="35" y1="25" x2="35" y2="35"/>
    <line x1="65" y1="25" x2="65" y2="35"/>
  </g>
  <!-- Root system extending down -->
  <g stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" opacity="0.7">
    <path d="M35 35 Q25 50 20 70 Q15 90 20 105"/>
    <path d="M35 35 Q30 55 28 80 Q25 100 30 115"/>
    <path d="M35 35 Q45 50 50 70 Q55 90 50 105"/>
    <path d="M65 35 Q55 55 52 80 Q50 100 55 115"/>
    <path d="M65 35 Q75 50 80 70 Q85 90 80 105"/>
    <path d="M65 35 Q70 55 72 80 Q75 100 70 115"/>
  </g>
  <!-- Earth line -->
  <line x1="10" y1="110" x2="90" y2="110" stroke="currentColor" stroke-width="2" opacity="0.5"/>
  <!-- Small grounding stones -->
  <g stroke="currentColor" stroke-width="1" fill="currentColor" opacity="0.6">
    <circle cx="15" cy="110" r="2"/>
    <circle cx="30" cy="110" r="2"/>
    <circle cx="70" cy="110" r="2"/>
    <circle cx="85" cy="110" r="2"/>
  </g>
</svg>`;

// Hierarchy Diagram - Classical organizational chart
const hierarchySvg = `<svg viewBox="0 0 400 300" fill="none" stroke="currentColor" stroke-width="1.2" style="width:100%;height:100%">
  <!-- Top tier: Supreme/Arch-level -->
  <ellipse cx="200" cy="40" rx="80" ry="30" stroke="currentColor" stroke-width="2" fill="none"/>
  <text x="200" y="45" text-anchor="middle" font-family="serif" font-size="12" fill="currentColor">Arch-Orders</text>

  <!-- Connector lines -->
  <g stroke="currentColor" stroke-width="1" stroke-dasharray="3 3">
    <line x1="140" y1="70" x2="80" y2="130"/>
    <line x1="200" y1="70" x2="200" y2="130"/>
    <line x1="260" y1="70" x2="320" y2="130"/>
  </g>

  <!-- Second tier: Three main divisions -->
  <g>
    <!-- Left: Celestial/Planetary -->
    <ellipse cx="80" cy="130" rx="70" ry="28" stroke="currentColor" stroke-width="1.5" fill="none"/>
    <text x="80" y="125" text-anchor="middle" font-family="serif" font-size="10" fill="currentColor">Celestial</text>
    <text x="80" y="138" text-anchor="middle" font-family="serif" font-size="10" fill="currentColor">Planetary</text>

    <!-- Middle: Elemental -->
    <ellipse cx="200" cy="130" rx="70" ry="28" stroke="currentColor" stroke-width="1.5" fill="none"/>
    <text x="200" y="125" text-anchor="middle" font-family="serif" font-size="10" fill="currentColor">Elemental</text>
    <text x="200" y="138" text-anchor="middle" font-family="serif" font-size="10" fill="currentColor">Orders</text>

    <!-- Right: Chthonic/Infernal -->
    <ellipse cx="320" cy="130" rx="70" ry="28" stroke="currentColor" stroke-width="1.5" fill="none"/>
    <text x="320" y="125" text-anchor="middle" font-family="serif" font-size="10" fill="currentColor">Chthonic</text>
    <text x="320" y="138" text-anchor="middle" font-family="serif" font-size="10" fill="currentColor">Infernal</text>
  </g>

  <!-- Third tier connectors -->
  <g stroke="currentColor" stroke-width="1" stroke-dasharray="3 3">
    <line x1="40" y1="158" x2="20" y2="210"/>
    <line x1="80" y1="158" x2="80" y2="210"/>
    <line x1="120" y1="158" x2="140" y2="210"/>
    <line x1="160" y1="158" x2="170" y2="210"/>
    <line x1="200" y1="158" x2="200" y2="210"/>
    <line x1="240" y1="158" x2="230" y2="210"/>
    <line x1="280" y1="158" x2="290" y2="210"/>
    <line x1="320" y1="158" x2="320" y2="210"/>
    <line x1="360" y1="158" x2="380" y2="210"/>
  </g>

  <!-- Fourth tier: Nine subdivisions (3x3) -->
  <g font-size="9" font-family="serif" fill="currentColor" text-anchor="middle" opacity="0.7">
    <text x="20" y="215">1st</text>
    <text x="80" y="215">2nd</text>
    <text x="140" y="215">3rd</text>
    <text x="170" y="215">4th</text>
    <text x="200" y="215">5th</text>
    <text x="230" y="215">6th</text>
    <text x="290" y="215">7th</text>
    <text x="320" y="215">8th</text>
    <text x="380" y="215">9th</text>
  </g>

  <!-- Bottom note -->
  <text x="200" y="260" text-anchor="middle" font-family="serif" font-size="10" fill="currentColor" opacity="0.5" font-style="italic">Historical classification schema (study only)</text>
</svg>`;

// ============================================================
// COMPONENT: Festival Banner Slot (admin-managed)
// ============================================================
function FestivalBanner() {
  const [campaign, setCampaign] = useState<{ name: string; code: string; start: string; end: string } | null>(null);

  useEffect(() => {
    // Check for active campaign from localStorage (mirroring admin panel)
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
      background: 'rgba(137, 193, 228, 0.1)',
      borderRadius: '16px 16px 0 0',
      border: '1px solid rgba(137, 193, 228, 0.22)',
      padding: '16px 24px',
      textAlign: 'center',
      color: '#89c1e4',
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
function HeroSection({ onInquire, onProducts }: { onInquire: (interest: string) => void; onProducts: () => void }) {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <span className="hero-eyebrow" style={{ color: '#89c1e4' }}>Historical Study · Protective Traditions</span>
        <h1 className="hero-headline">
          Demonology:<br />
          <em>History, Classification &amp; Protection</em>
        </h1>
        <p className="hero-lead">
          A scholarly exploration of demonology as the historical and theological study of beliefs about evil spirits
          across cultures and eras. This page presents protective traditions, historical texts as artefacts, and
          guidance for personal wellbeing — no summoning, no invocation, no spirit contact.
        </p>
        <div className="hero-actions">
          <button
            className="btn btn-gold"
            onClick={() => onInquire('Educational Sessions on the History')}
          >
            Send an Inquiry
          </button>
          <button
            className="btn btn-line"
            onClick={onProducts}
          >
            Explore Protective Items
          </button>
        </div>
        <div className="hero-labels">
          <span className="hero-label" style={{ background: 'rgba(137, 193, 228, 0.1)', borderColor: 'rgba(137, 193, 228, 0.22)', color: '#89c1e4' }}>
            Historical study
          </span>
          <span className="hero-label" style={{ background: 'rgba(137, 193, 228, 0.1)', borderColor: 'rgba(137, 193, 228, 0.22)', color: '#89c1e4' }}>
            Protective traditions
          </span>
          <span className="hero-label" style={{ background: 'rgba(137, 193, 228, 0.1)', borderColor: 'rgba(137, 193, 228, 0.22)', color: '#89c1e4' }}>
            No spirit contact
          </span>
        </div>
        <div className="proof-line" style={{
          padding: '12px 20px',
          background: 'rgba(255, 255, 255, 0.06)',
          border: '1px solid rgba(137, 193, 228, 0.2)',
          borderRadius: '16px',
          marginTop: '24px',
          fontSize: '14px',
          color: '#9aa3bd',
          lineHeight: 1.6,
        }}>
          [X] years of historical study
        </div>
      </div>

      {/* Animated Protective Seal visual on the right */}
      <div className="hero-visual">
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '85%',
            height: '85%',
            maxWidth: 380,
            maxHeight: 380,
            filter: 'drop-shadow(0 0 40px rgba(137, 193, 228, 0.3))',
            animation: 'rotate-120s linear infinite',
          }}
          dangerouslySetInnerHTML={{ __html: protectiveSealSvg }}
        />
      </div>
    </section>
  );
}

// ============================================================
// COMPONENT: What is Demonology
// ============================================================
function WhatIsDemonologySection() {
  return (
    <section className="sec">
      <div className="sec-h center">
        <span className="eyebrow" style={{ color: '#89c1e4' }}>What is Demonology?</span>
        <h2>Demonology as Historical Study</h2>
      </div>

      <div style={{ marginBottom: '32px', maxWidth: '900px', margin: '0 auto 32px' }}>
        <p style={{ fontSize: '16px', color: '#9aa3bd', lineHeight: 1.8, marginBottom: '24px' }}>
          Demonology is the historical and theological study of beliefs about evil spirits, demons, and malevolent
          supernatural entities across cultures, religions, and historical periods. The term derives from the Greek
          <em>daimon</em> (spirit, divine power) and <em>logia</em> (study of). As an academic discipline, it examines
          how societies have conceptualized, categorized, and responded to beliefs about harmful spiritual forces.
        </p>
        <p style={{ fontSize: '16px', color: '#9aa3bd', lineHeight: 1.8, marginBottom: '0' }}>
          This page approaches the subject as cultural history and comparative religion — not as a practical manual.
          We do not provide instructions for summoning, invocation, evocation, or spirit contact. Such practices are
          not offered, described, or endorsed. Our focus is on understanding historical texts as artefacts, exploring
          protective traditions across cultures, and supporting personal wellbeing through knowledge and grounding practices.
        </p>
      </div>

      <div className="glass" style={{ padding: '28px', margin: '0 auto', maxWidth: '900px' }}>
        <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '22px', marginBottom: '20px', color: '#fff', textAlign: 'center' }}>
          Key Ideas in the Study of Demonology
        </h3>
        <div style={{ display: 'grid', gap: '16px', gridTemplateColumns: 'repeat(4, 1fr)' }}>
          {[
            { title: 'Comparative Approach', desc: 'Beliefs about harmful spirits appear in Judaism, Christianity, Islam, Zoroastrianism, and folk traditions worldwide.' },
            { title: 'Historical Texts as Artefacts', desc: 'Grimoires like the Lemegeton and Pseudomonarchia Daemonum are studied as historical documents, not instruction manuals.' },
            { title: 'Protective Focus', desc: 'Across cultures, the dominant response to demonological belief has been protection, cleansing, and boundary-setting.' },
            { title: 'Wellbeing First', desc: 'Modern study emphasizes psychological, social, and spiritual wellbeing — not supernatural control or power.' },
          ].map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', padding: '18px', background: 'rgba(255,255,255,0.03)', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.04)' }}>
              <div style={{ width: '22px', height: '22px', borderRadius: '6px', background: 'rgba(137, 193, 228, 0.15)', flexShrink: 0, marginTop: 2 }} />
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
  );
}

// ============================================================
// COMPONENT: Historical Traditions Timeline
// ============================================================
function HistoricalTraditionsSection() {
  const timeline = [
    {
      era: 'Early Theological Writings',
      period: 'c. 500 BCE – 300 CE',
      description: 'Jewish apocalyptic literature (Enoch, Jubilees), early Christian texts, and Zoroastrian dualism establish foundational concepts of spiritual opposition. The figure of Satan evolves from adversary to personified evil.',
    },
    {
      era: 'Medieval Scholasticism',
      period: 'c. 1100 – 1500 CE',
      description: 'Thomas Aquinas and other scholastics systematize demonology within Christian theology. The <em>Summa Theologica</em> treats demons as fallen angels with specific natures. This becomes the framework for later grimoire traditions.',
    },
    {
      era: 'The Grimoire Tradition',
      period: 'c. 1500 – 1700 CE',
      description: 'Texts such as the <em>Lemegeton</em> (Lesser Key of Solomon) and the <em>Pseudomonarchia Daemonum</em> (False Monarchy of Demons) by Johann Weyer appear. These are historical artefacts reflecting Renaissance magic, not practical guides. Weyer notably argued against witch persecutions.',
    },
    {
      era: 'Witch-Trial Era',
      period: 'c. 1450 – 1750 CE',
      description: 'Demonology becomes entangled with witch hunts. The <em>Malleus Maleficarum</em> (1487) codifies prosecutorial demonology. Thousands are executed. Modern scholarship views this as a tragedy of fear, politics, and misogyny — not evidence of actual demonic activity.',
    },
    {
      era: 'Cross-Cultural & Folklore Studies',
      period: '1800s – Present',
      description: 'Anthropology and comparative religion document beliefs in Judaism (<em>shedim</em>, <em>dybbuk</em>), Islam (<em>jinn</em>, <em>shayatin</em>), Christianity, and global folk traditions. The focus shifts to cultural meaning, psychological function, and protective practices.',
    },
  ];

  return (
    <section className="sec">
      <div className="sec-h center">
        <span className="eyebrow" style={{ color: '#89c1e4' }}>Historical Traditions</span>
        <h2>A Vertical Timeline of Demonological Thought</h2>
      </div>

      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '32px',
        maxWidth: '900px',
        margin: '0 auto',
        position: 'relative',
      }}>
        {/* Connecting line */}
        <div style={{
          position: 'absolute',
          left: '32px',
          top: '0',
          bottom: '0',
          width: '2px',
          background: 'linear-gradient(180deg, transparent, rgba(137, 193, 228, 0.3), transparent)',
        }} />

        {timeline.map((entry, i) => (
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
              position: 'relative',
              display: 'grid',
              gridTemplateColumns: 'auto 1fr',
              gap: '24px',
              alignItems: 'start',
            }}
          >
            {/* Timeline marker */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              position: 'relative',
              zIndex: 1,
            }}>
              <div style={{
                width: '14px',
                height: '14px',
                borderRadius: '50%',
                background: '#89c1e4',
                border: '3px solid #05060c',
                boxShadow: '0 0 0 2px rgba(137, 193, 228, 0.5)',
              }} />
              <div style={{
                marginTop: '8px',
                fontSize: '12px',
                color: '#89c1e4',
                fontWeight: 600,
                whiteSpace: 'nowrap',
                textAlign: 'center',
              }}>
                {entry.period}
              </div>
            </div>

            {/* Content */}
            <div>
              <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '20px', fontWeight: 500, color: '#fff', marginBottom: '8px' }}>
                {entry.era}
              </h3>
              <p style={{ fontSize: '14px', color: '#9aa3bd', lineHeight: 1.7, margin: 0 }}>
                {entry.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ============================================================
// COMPONENT: Classifications and Hierarchies
// ============================================================
function ClassificationsSection() {
  return (
    <section className="sec">
      <div className="sec-h center">
        <span className="eyebrow" style={{ color: '#89c1e4' }}>Classifications &amp; Hierarchies</span>
        <h2>How Historical Sources Organized Spirits</h2>
      </div>

      <div style={{ marginBottom: '32px', maxWidth: '900px', margin: '0 auto 32px' }}>
        <p style={{ fontSize: '16px', color: '#9aa3bd', lineHeight: 1.8, marginBottom: '24px' }}>
          Historical demonological texts attempted to classify and rank spirits into hierarchies, often mirroring
          angelic hierarchies (such as Pseudo-Dionysius' nine choirs) in inverted form. These classifications are
          presented here as historical study material only — they reflect the worldview of their authors, not
          objective reality.
        </p>
        <p style={{ fontSize: '16px', color: '#9aa3bd', lineHeight: 1.8, marginBottom: '0' }}>
          Common organizational schemes include: planetary associations (spirits linked to the seven classical planets),
          elemental divisions (fire, air, water, earth), hierarchical ranks (kings, princes, dukes, marquises, counts,
          presidents), and functional categories (deception, knowledge, destruction, love, etc.). The
          <em>Lemegeton</em> lists 72 spirits with such rankings; the <em>Pseudomonarchia Daemonum</em> lists 69.
          These numbers and structures vary between manuscripts, underscoring their nature as literary constructs.
        </p>
      </div>

      <div className="glass" style={{ padding: '28px', margin: '0 auto', maxWidth: '1000px' }}>
        <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '20px', marginBottom: '20px', color: '#fff', textAlign: 'center' }}>
          Classical Hierarchy Diagram (Historical Schema)
        </h3>
        <div style={{
          position: 'relative',
          width: '100%',
          maxWidth: 800,
          aspectRatio: '4/3',
          margin: '0 auto',
          background: 'rgba(5,6,12,0.4)',
          borderRadius: '16px',
          border: '1px solid rgba(255,255,255,0.04)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <div
            style={{
              width: '95%',
              height: '95%',
            }}
            dangerouslySetInnerHTML={{ __html: hierarchySvg }}
          />
        </div>
        <p style={{ fontSize: '12px', color: '#666', marginTop: '16px', textAlign: 'center', fontStyle: 'italic' }}>
          Simplified representation of historical classification schemes. Not a summoning diagram. Numbers and ranks vary between sources.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px', marginTop: '32px' }}>
        {[
          { title: 'Planetary Correspondences', desc: 'Seven classical planets (Saturn, Jupiter, Mars, Sun, Venus, Mercury, Moon) each associated with specific spirits and functions in Renaissance texts.' },
          { title: 'Elemental Divisions', desc: 'Spirits assigned to Fire, Air, Water, Earth — reflecting Paracelsian and alchemical frameworks rather than older theological models.' },
          { title: 'Rank Structures', desc: 'Kings, Princes, Dukes, Marquises, Earls/Counts, Presidents — mirroring feudal nobility, not spiritual ontology.' },
          { title: 'Functional Categories', desc: 'Knowledge, love, destruction, invisibility, treasure, Familiars — pragmatic categories reflecting the concerns of grimoire users.' },
        ].map((item, i) => (
          <div key={i} className="glass" style={{ padding: '24px', borderRadius: '20px' }}>
            <h4 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '18px', fontWeight: 500, color: '#fff', marginBottom: '12px' }}>
              {item.title}
            </h4>
            <p style={{ fontSize: '13px', color: '#9aa3bd', lineHeight: 1.6, margin: 0 }}>
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ============================================================
// COMPONENT: Protection and Cleansing Traditions
// ============================================================
function ProtectionTraditionsSection() {
  const traditions = [
    {
      title: 'Apotropaic Symbols',
      icon: apotropaicSvg,
      description: 'Protective marks — crosses, circles, pentangles, hexafoils — carved on thresholds, hearths, and doorways across Europe, the Mediterranean, and beyond. They turn away harm by marking sacred boundaries.',
      practices: ['Threshold crosses', 'Compass-drawn circles', 'Daisy wheels (hexafoils)', 'Marian marks (M, AM)'],
    },
    {
      title: 'Salt & Iron Traditions',
      icon: saltIronSvg,
      description: 'Salt (purity, preservation) and iron (cold iron, meteoritic) are near-universal protective materials. Salt lines at doors/windows; iron nails, horseshoes, and blades placed for defense.',
      practices: ['Salt thresholds', 'Iron nails in doorframes', 'Horseshoes above doors', 'Cold iron carried on person'],
    },
    {
      title: 'Smoke & Sound Cleansing',
      icon: smokeSvg,
      description: 'Burning herbs, resins, and woods (frankincense, sage, cedar, juniper, benzoin) to purify space. Bells, singing bowls, and spoken words of power clear stagnant energy through vibration.',
      practices: ['Resin fumigation', 'Herb smudging', 'Bell/chime clearing', 'Chanted purification'],
    },
    {
      title: 'Prayer & Blessing',
      icon: prayerSvg,
      description: 'Formal and informal prayer across traditions: Psalms (esp. 91, 23, 68), the Lord\'s Prayer, Islamic <em>du\'a</em>, Jewish <em>tefillah</em>, and personal petition. Blessing water, oil, and salt for protective use.',
      practices: ['Psalm recitation', 'Blessed water/oil/salt', 'Protective prayer', 'Ancestral invocation'],
    },
    {
      title: 'Protective Talismans',
      icon: talismanSvg,
      description: 'Worn or placed objects inscribed with protective symbols, divine names, or geometric patterns. Mezuzah, hamsa, Saint Benedict medal, tao fu, and countless folk charms serve as portable boundaries.',
      practices: ['Inscribed medals', 'Geometric seals', 'Divine name amulets', 'Herb/mineral packets'],
    },
    {
      title: 'Personal Grounding',
      icon: groundingSvg,
      description: 'Somatic and psychological practices: breath awareness, earthing (barefoot on soil), centering visualization, boundary-setting exercises, and maintaining routine. The most reliable protection is a grounded self.',
      practices: ['Breath centering', 'Barefoot earthing', 'Visualization shields', 'Daily routine anchors'],
    },
  ];

  return (
    <section className="sec">
      <div className="sec-h center">
        <span className="eyebrow" style={{ color: '#89c1e4' }}>Protection &amp; Cleansing</span>
        <h2>Protective Practices Across Cultures</h2>
      </div>

      <p style={{ fontSize: '15px', color: '#9aa3bd', lineHeight: 1.7, maxWidth: '800px', margin: '0 auto 32px', textAlign: 'center' }}>
        Protection is the universal human response to fear of unseen harm. These traditions are presented for educational
        and personal wellbeing purposes. They are not guarantees against supernatural forces, but time-tested practices
        for cultivating safety, clarity, and peace of mind.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
        {traditions.map((t, i) => (
          <div key={i} className="glass" style={{ padding: '24px', borderRadius: '20px', display: 'flex', flexDirection: 'column', height: '100%' }}>
            <div style={{ width: '70px', height: '70px', margin: '0 auto 16px', color: '#89c1e4', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div dangerouslySetInnerHTML={{ __html: t.icon }} style={{ width: '100%', height: '100%' }} />
            </div>
            <h4 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '18px', fontWeight: 500, color: '#fff', margin: '0 0 12px', textAlign: 'center' }}>
              {t.title}
            </h4>
            <p style={{ fontSize: '13px', color: '#9aa3bd', lineHeight: 1.6, margin: '0 0 16px', flex: 1, textAlign: 'center' }}>
              {t.description}
            </p>
            <div style={{ marginTop: 'auto', paddingTop: '16px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#89c1e4', marginBottom: '8px', fontWeight: 600, textAlign: 'center' }}>
                Common Forms
              </div>
              <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '12px', color: '#9aa3bd', lineHeight: 1.8, textAlign: 'left' }}>
                {t.practices.map((p, idx) => (
                  <li key={idx}>{p}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ============================================================
// COMPONENT: How We Can Help (Services)
// ============================================================
function ServicesSection({ onInquire }: { onInquire: (service: string) => void }) {
  const services = [
    {
      title: 'Educational Sessions on the History',
      description: 'Structured sessions exploring demonology as history, theology, and cultural study. Understand the texts, the context, and the evolution of ideas — scholarly, not practical.',
      interestValue: 'Educational Sessions on the History',
    },
    {
      title: 'Guidance on Protective Practice',
      description: 'Personalized guidance on traditional protective methods: apotropaic symbols, salt/iron customs, smoke cleansing, prayer, talismans, and grounding. Tailored to your background and needs.',
      interestValue: 'Guidance on Protective Practice',
    },
    {
      title: 'Space Cleansing Consultation',
      description: 'A consultation to assess your space and recommend cleansing approaches — fumigation, sound, salt, prayer, and boundary-setting. Practical, non-dogmatic, and focused on felt wellbeing.',
      interestValue: 'Space Cleansing Consultation',
    },
    {
      title: 'Study Path Guidance for Beginners',
      description: 'Where to start reading: primary sources in translation, scholarly histories, comparative religion texts, and folklore collections. A curated path to build accurate knowledge without sensationalism.',
      interestValue: 'Study Path Guidance for Beginners',
    },
  ];

  return (
    <section className="sec">
      <div className="sec-h center">
        <span className="eyebrow" style={{ color: '#89c1e4' }}>How We Can Help</span>
        <h2>Educational &amp; Protective Guidance</h2>
      </div>

      <p style={{ fontSize: '15px', color: '#9aa3bd', lineHeight: 1.7, maxWidth: '800px', margin: '0 auto 32px', textAlign: 'center' }}>
        We offer historical education and protective guidance — never summoning, invocation, or spirit contact.
        All sessions are scholarly, practical, and focused on your wellbeing.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
        {services.map((service, i) => (
          <div key={i} className="glass" style={{ padding: '24px', borderRadius: '20px', display: 'flex', flexDirection: 'column', height: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(137, 193, 228, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <span style={{ fontSize: '18px', color: '#89c1e4' }}>•</span>
              </div>
              <h4 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '16px', fontWeight: 500, color: '#fff', margin: 0 }}>
                {service.title}
              </h4>
            </div>
            <p style={{ fontSize: '13px', color: '#9aa3bd', lineHeight: 1.6, margin: '0 0 16px', flex: 1 }}>
              {service.description}
            </p>
            <button
              className="btn btn-gold w-full"
              style={{ marginTop: 'auto', justifyContent: 'center', gap: '8px' }}
              onClick={() => onInquire(service.interestValue)}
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
function DemonologyProductsSection() {
  const { products: ctxProducts, addToCart } = useApp();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const res = await fetch('/api/products?category=Protection');
        const data = await res.json();
        if (mounted) {
          setProducts(data.filter((p: any) => p.category === 'Protection' || p.cat === 'Protection').slice(0, 8));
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
    <section className="sec" id="demonology-products">
      <div className="sec-h center">
        <span className="eyebrow" style={{ color: '#89c1e4' }}>Recommended Products</span>
        <h2>Protective Items from the Shop</h2>
      </div>

      <div style={{ marginBottom: '32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
          {products.map((p) => (
            <ProductCard key={p.id} p={p} addToCart={addToCart} />
          ))}
        </div>
      </div>

      <div style={{ textAlign: 'center', marginTop: '32px' }}>
        <a href="/shop?category=Protection" className="btn btn-line btn-sm" style={{ padding: '12px 24px', fontSize: '14px' }}>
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
  const steps = [
    { step: 1, title: 'Inquire', description: 'Submit an inquiry with your interest area and a brief description of what you\'re seeking.' },
    { step: 2, title: 'Discussion', description: 'We review your request and respond with options — a reading list, a protective practice plan, or a consultation format.' },
    { step: 3, title: 'Guidance', description: 'Receive your chosen guidance: educational materials, protective practice instruction, or a space cleansing protocol.' },
    { step: 4, title: 'Follow-up', description: 'Check-in after an agreed period to review progress, adjust practices if needed, and answer questions.' },
  ];

  return (
    <section className="sec">
      <div className="sec-h center">
        <span className="eyebrow" style={{ color: '#89c1e4' }}>Our Process</span>
        <h2>Four Steps to Guidance</h2>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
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
          background: 'linear-gradient(90deg, transparent, rgba(137, 193, 228, 0.3), transparent)',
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
                background: 'linear-gradient(135deg, rgba(137, 193, 228, 0.2), transparent)',
                border: '1px solid rgba(137, 193, 228, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 12px',
                fontSize: '18px',
                color: '#89c1e4',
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
  const testimonials = [
    {
      quote: 'The historical approach was exactly what I needed — no fear, just context. The protective practices have genuinely helped my peace of mind.',
      name: 'E. V.',
      location: 'UK',
      service: 'Educational Sessions',
    },
    {
      quote: 'A rare space that takes demonology seriously as study, not spectacle. The space cleansing consultation was practical and calming.',
      name: 'M. K.',
      location: 'Canada',
      service: 'Space Cleansing Consultation',
    },
    {
      quote: 'Finally, a guide that doesn\'t sensationalize. The study path recommendations saved me months of sorting through nonsense.',
      name: 'J. T.',
      location: 'Australia',
      service: 'Study Path Guidance',
    },
  ];

  return (
    <section className="sec">
      <div className="sec-h center">
        <span className="eyebrow" style={{ color: '#89c1e4' }}>Testimonials</span>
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
              <span style={{ fontSize: '13px', color: '#89c1e4', fontWeight: 500 }}>{t.name}</span>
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
  const faqs = [
    {
      question: 'Is studying demonology safe?',
      answer: 'Yes. Studying demonology as history, theology, and folklore is an academic and intellectual pursuit. It involves reading texts, understanding cultural contexts, and learning about protective traditions. No spirits are contacted, summoned, or invoked in any part of this study.',
    },
    {
      question: 'Do you summon or contact spirits?',
      answer: 'Absolutely not. We do not offer, describe, or facilitate any form of summoning, invocation, evocation, or spirit contact. This page and all our services are explicitly focused on historical study, protective traditions, and personal wellbeing. Any request for spirit contact will be declined.',
    },
    {
      question: 'Is this page connected to a religion?',
      answer: 'No. This page takes a comparative, historical, and educational approach. It references beliefs from Judaism, Christianity, Islam, Zoroastrianism, and folk traditions without endorsing any as true or false. Visitors of all faiths and none are welcome.',
    },
    {
      question: 'Can you remove a curse or clear a space?',
      answer: 'We offer guidance on traditional cleansing and protective practices — fumigation, salt, prayer, boundary-setting, and grounding. These are wellbeing practices, not guarantees of supernatural intervention. For serious distress or crisis, we refer to qualified mental health professionals and, where relevant, clergy or religious advisors.',
    },
    {
      question: 'Is this content suitable for everyone?',
      answer: 'The content is scholarly and non-graphic. However, the subject matter — historical beliefs about evil spirits — may be unsettling for some. We recommend parental guidance for minors. Anyone experiencing acute fear, paranoia, or spiritual distress should seek professional support before engaging with this material.',
    },
    {
      question: 'Where should a complete beginner start?',
      answer: 'Begin with scholarly overviews: <em>The Encyclopedia of Demons and Demonology</em> (Guiley), <em>Demons: A Biblical and Historical Study</em> (Merrill), or <em>The Devil Within</em> (Levack) for witch-trial history. For protective traditions, see <em>The Book of Protection</em> (various folk collections). Our "Study Path Guidance" service can curate a personalized reading list.',
    },
  ];

  return (
    <section className="sec">
      <div className="sec-h center">
        <span className="eyebrow" style={{ color: '#89c1e4' }}>Frequently Asked</span>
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
function InquiryFormSection({ initialInterest }: { initialInterest?: string }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [selectedInterest, setSelectedInterest] = useState(initialInterest || '');

  const services = [
    'Educational Sessions on the History',
    'Guidance on Protective Practice',
    'Space Cleansing Consultation',
    'Study Path Guidance for Beginners',
  ];
  const interestOptions = [...services, 'General Inquiry'];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formRef.current) return;

    const formData = new FormData(formRef.current);
    const name = formData.get('name');
    const email = formData.get('email');
    const phone = formData.get('phone') || '';
    const interest = formData.get('interest');
    const message = formData.get('message');
    const consent = formData.get('consent') === 'on';
    const honeypot = formData.get('honeypot');

    // Honeypot check
    if (honeypot && honeypot.toString().trim()) {
      return;
    }

    if (!name || !email || !interest || !message || !consent) {
      setError('Please fill all required fields and consent');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.toString())) {
      setError('Invalid email format');
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch('/api/demonology-inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: String(name).trim(),
          email: String(email).trim().toLowerCase(),
          phone: phone ? String(phone).trim() : '',
          interest: String(interest).trim(),
          message: String(message).trim(),
          consent: true,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Submission failed');
      }

      setSubmitted(true);
      if (formRef.current) formRef.current.reset();
      setSelectedInterest('');
    } catch (err: any) {
      setError(err.message || 'Failed to submit inquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <section id="demonology-inquiry" style={{ padding: '64px 0', textAlign: 'center' }}>
        <div className="glass" style={{ padding: '48px 32px', maxWidth: '500px', margin: '0 auto', borderRadius: '24px' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(127, 224, 176, 0.15)', border: '1px solid rgba(127, 224, 176, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', fontSize: '28px', color: '#7fe0b0' }}>✓</div>
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '28px', fontWeight: 300, marginBottom: '16px', color: '#fff' }}>
            Inquiry Received
          </h2>
          <p style={{ fontSize: '15px', color: '#9aa3bd', lineHeight: 1.7, marginBottom: '24px' }}>
            Thank you for reaching out. We&apos;ll review your details and respond within 24 hours with next steps.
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
    <section id="demonology-inquiry" style={{ padding: '64px 0' }}>
      <div className="sec-h center">
        <span className="eyebrow" style={{ color: '#89c1e4' }}>Send an Inquiry</span>
        <h2>Connect with Us</h2>
      </div>

      <form
        ref={formRef}
        onSubmit={handleSubmit}
        style={{ margin: '0 auto', maxWidth: '1000px', width: '100%', padding: '0 24px' }}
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

        <div className="field" style={{ marginBottom: '24px' }}>
          <label htmlFor="interest" style={{ display: 'block', fontSize: '13px', color: '#9aa3bd', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Interest *</label>
          <select
            id="interest"
            name="interest"
            required
            value={selectedInterest}
            onChange={(e) => setSelectedInterest(e.target.value)}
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
            <option value="" disabled>Select your interest</option>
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
            placeholder="Share a bit about what you&apos;re seeking. We&apos;ll respond with guidance and options."
          ></textarea>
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
            I consent to receive educational and protective guidance communications. I understand this is not a substitute for medical, legal, psychological, or financial advice. No spirit contact or summoning is offered. Outcomes vary and no results are guaranteed.
          </label>
        </div>

        {error && (
          <div style={{ marginBottom: '16px', padding: '12px', borderRadius: '12px', background: 'rgba(255, 143, 163, 0.15)', color: '#ff8fa3', fontSize: '14px' }}>
            {error}
          </div>
        )}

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
// COMPONENT: Disclaimer Strip
// ============================================================
function DisclaimerStrip() {
  return (
    <div style={{
      margin: '32px -24px 0',
      background: 'rgba(5, 6, 12, 0.9)',
      borderRadius: '0 0 16px 16px',
      border: '1px solid rgba(255, 255, 255, 0.04)',
      padding: '12px 24px',
      fontSize: '12px',
      color: '#9aa3bd',
      lineHeight: 1.5,
    }}>
      <span style={{ fontWeight: 600, color: '#89c1e4' }}>
        Demonology content on this site is offered for historical study, cultural understanding and protective guidance.
      </span>
      <span style={{ marginLeft: '12px' }}>
        It is not medical, psychological, legal or religious counsel. If you are in distress or crisis, please contact a qualified professional or an emergency service in your area. No supernatural outcomes are claimed or guaranteed.
      </span>
    </div>
  );
}

// ============================================================
// MAIN PAGE COMPONENT
// ============================================================
export default function DemonologyPage() {
  const [selectedInterest, setSelectedInterest] = useState<string>('');

  const handleInquire = (interest: string) => {
    setSelectedInterest(interest);
    setTimeout(() => {
      const formSection = document.getElementById('demonology-inquiry');
      if (formSection) formSection.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleProducts = () => {
    const productsSection = document.getElementById('demonology-products');
    if (productsSection) productsSection.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="p-demonology" className="min-h-screen">
      <div className="starfield-bg"></div>

      <Container>
        {/* ============================================================
         * 1. Festival Banner Slot (admin-managed)
         * ============================================================ */}
        <FestivalBanner />

        {/* ============================================================
         * 2. Hero Section
         * ============================================================ */}
        <HeroSection onInquire={handleInquire} onProducts={handleProducts} />

        {/* ============================================================
         * 3. What is Demonology
         * ============================================================ */}
        <WhatIsDemonologySection />

        {/* ============================================================
         * 4. Historical Traditions: Vertical Timeline
         * ============================================================ */}
        <HistoricalTraditionsSection />

        {/* ============================================================
         * 5. Classifications and Hierarchies
         * ============================================================ */}
        <ClassificationsSection />

        {/* ============================================================
         * 6. Protection and Cleansing Traditions
         * ============================================================ */}
        <ProtectionTraditionsSection />

        {/* ============================================================
         * 7. How We Can Help
         * ============================================================ */}
        <ServicesSection onInquire={handleInquire} />

        {/* ============================================================
         * 8. Recommended Products (Protection category)
         * ============================================================ */}
        <DemonologyProductsSection />

        {/* ============================================================
         * 9. Process: 4 Steps
         * ============================================================ */}
        <ProcessSection />

        {/* ============================================================
         * 10. Testimonials
         * ============================================================ */}
        <TestimonialsSection />

        {/* ============================================================
         * 11. FAQ: Accessible Accordion
         * ============================================================ */}
        <FAQSection />

        {/* ============================================================
         * 12. Inquiry Form
         * ============================================================ */}
        <InquiryFormSection initialInterest={selectedInterest} />

        {/* ============================================================
         * 13. Closing CTA Band
         * ============================================================ */}
        <div className="glass" style={{ padding: '48px', margin: '64px -24px 0', borderRadius: '24px 24px 0 0', textAlign: 'center', border: '1px solid rgba(137, 193, 228, 0.2)', borderBottom: 'none', background: 'linear-gradient(150deg, rgba(26, 63, 207, 0.16), rgba(137, 193, 228, 0.08) 60%)' }}>
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 300, marginBottom: 16, color: '#fff' }}>
            Ready to Begin Your Study?
          </h2>
          <p style={{ fontSize: 17, color: '#9aa3bd', maxWidth: 540, margin: '0 auto 32px', lineHeight: 1.8 }}>
            Share your interest. We&apos;ll respond with a clear, honest path forward — no fear, no pressure.
          </p>
          <button
            className="btn btn-gold"
            style={{ padding: '16px 36px', fontSize: 16 }}
            onClick={() => {
              setSelectedInterest('Educational Sessions on the History');
              const formSection = document.getElementById('demonology-inquiry');
              if (formSection) formSection.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Send an Inquiry
          </button>
        </div>

        {/* ============================================================
         * 14. Disclaimer Strip
         * ============================================================ */}
        <DisclaimerStrip />

      </Container>
    </section>
  );
}