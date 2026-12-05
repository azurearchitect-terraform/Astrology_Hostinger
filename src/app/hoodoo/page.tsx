'use client';

import { Container } from '@/components/layout/Container';
import { useApp } from '@/lib/AppContext';
import { useState, useEffect, useRef } from 'react';
import { ProductCard } from '@/app/shop/ProductCard';
import { HOODOO_CONTENT } from '@/lib/utils';

export interface HoodooInquiry {
  id: number;
  name: string;
  email: string;
  phone?: string;
  interest: string;
  message: string;
  consent: boolean;
  ethicsAck: boolean;
  status: 'new' | 'contacted' | 'closed';
  createdAt: string;
}

// ============================================================
// ORIGINAL LINE-ART SVGs - Hoodoo Motifs
// ============================================================

// Root & Herb Sprig
const rootHerbSvg = `<svg viewBox="0 0 100 160" fill="none" stroke="currentColor" stroke-width="1.5" style="width:100%;height:100%">
  <!-- Main root body -->
  <path d="M50 150 Q45 120 40 90 Q35 60 40 30 Q45 15 50 5 Q55 15 60 30 Q65 60 60 90 Q55 120 50 150" stroke="currentColor" stroke-width="2" fill="none"/>
  <!-- Root hairs -->
  <g stroke="currentColor" stroke-width="1" opacity="0.7">
    <line x1="42" y1="140" x2="30" y2="145"/>
    <line x1="45" y1="130" x2="32" y2="135"/>
    <line x1="40" y1="110" x2="25" y2="112"/>
    <line x1="38" y1="90" x2="22" y2="92"/>
    <line x1="58" y1="140" x2="70" y2="145"/>
    <line x1="55" y1="130" x2="68" y2="135"/>
    <line x1="60" y1="110" x2="75" y2="112"/>
    <line x1="62" y1="90" x2="78" y2="92"/>
  </g>
  <!-- Leaves at top -->
  <g stroke="currentColor" stroke-width="1.5" fill="none">
    <path d="M40 30 Q30 10 25 5"/>
    <path d="M60 30 Q70 10 75 5"/>
    <path d="M45 20 Q38 5 35 0"/>
    <path d="M55 20 Q62 5 65 0"/>
  </g>
</svg>`;

// Candle Flame
const candleSvg = `<svg viewBox="0 0 80 140" fill="none" stroke="currentColor" stroke-width="1.5" style="width:100%;height:100%">
  <!-- Candle body -->
  <rect x="28" y="40" width="24" height="90" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <!-- Wick -->
  <line x1="40" y1="40" x2="40" y2="25" stroke="currentColor" stroke-width="1.5"/>
  <!-- Flame outer -->
  <path d="M40 25 Q30 10 40 0 Q50 10 40 25" stroke="currentColor" stroke-width="1.5" fill="none" opacity="0.6"/>
  <!-- Flame inner -->
  <path d="M40 28 Q35 15 40 8 Q45 15 40 28" stroke="currentColor" stroke-width="1" fill="none" opacity="0.8"/>
  <!-- Flame core -->
  <path d="M40 26 Q38 18 40 14 Q42 18 40 26" stroke="currentColor" stroke-width="1" fill="none" opacity="1"/>
  <!-- Glow lines -->
  <g stroke="currentColor" stroke-width="0.5" opacity="0.4">
    <line x1="40" y1="0" x2="40" y2="-10"/>
    <line x1="35" y1="5" x2="30" y2="-5"/>
    <line x1="45" y1="5" x2="50" y2="-5"/>
  </g>
  <!-- Drip -->
  <path d="M30 55 Q28 60 30 65" stroke="currentColor" stroke-width="1" fill="none" opacity="0.5"/>
  <path d="M50 50 Q52 55 50 60" stroke="currentColor" stroke-width="1" fill="none" opacity="0.5"/>
</svg>`;

// Mojo Bag
const mojoBagSvg = `<svg viewBox="0 0 100 120" fill="none" stroke="currentColor" stroke-width="1.5" style="width:100%;height:100%">
  <!-- Bag body -->
  <path d="M25 100 Q25 80 35 65 Q45 50 50 45 Q55 50 65 65 Q75 80 75 100" stroke="currentColor" stroke-width="2" fill="none"/>
  <!-- Drawstring channel -->
  <path d="M30 60 Q40 55 50 54 Q60 55 70 60" stroke="currentColor" stroke-width="1" fill="none" opacity="0.6"/>
  <!-- Drawstrings -->
  <g stroke="currentColor" stroke-width="1.5">
    <path d="M35 58 Q30 45 25 35"/>
    <path d="M65 58 Q70 45 75 35"/>
  </g>
  <!-- Tassels -->
  <g stroke="currentColor" stroke-width="1.5">
    <line x1="25" y1="35" x2="20" y2="20"/>
    <line x1="25" y1="35" x2="30" y2="20"/>
    <line x1="75" y1="35" x2="70" y2="20"/>
    <line x1="75" y1="35" x2="80" y2="20"/>
  </g>
  <!-- Stitching -->
  <g stroke="currentColor" stroke-width="0.5" opacity="0.4">
    <line x1="35" y1="90" x2="35" y2="70"/>
    <line x1="45" y1="95" x2="45" y2="70"/>
    <line x1="55" y1="95" x2="55" y2="70"/>
    <line x1="65" y1="90" x2="65" y2="70"/>
  </g>
</svg>`;

// Mason Jar
const masonJarSvg = `<svg viewBox="0 0 80 120" fill="none" stroke="currentColor" stroke-width="1.5" style="width:100%;height:100%">
  <!-- Jar body -->
  <path d="M20 100 L20 25 Q20 15 30 15 L50 15 Q60 15 60 25 L60 100" stroke="currentColor" stroke-width="2" fill="none"/>
  <!-- Lid band -->
  <rect x="18" y="13" width="44" height="8" rx="1" fill="none" stroke="currentColor" stroke-width="1"/>
  <!-- Lid top -->
  <ellipse cx="40" cy="13" rx="28" ry="4" fill="none" stroke="currentColor" stroke-width="1"/>
  <!-- Contents: herbs/roots -->
  <g stroke="currentColor" stroke-width="1" opacity="0.5">
    <path d="M30 80 Q28 70 32 60"/>
    <path d="M35 85 Q38 75 35 65"/>
    <path d="M45 80 Q42 70 48 62"/>
    <path d="M50 85 Q52 75 50 68"/>
  </g>
  <!-- Liquid level -->
  <line x1="24" y1="88" x2="56" y2="88" stroke="currentColor" stroke-width="1" opacity="0.3" stroke-dasharray="3 2"/>
</svg>`;

// Stitched border pattern
const stitchPatternSvg = `<svg viewBox="0 0 200 20" fill="none" stroke="currentColor" stroke-width="1" style="width:100%;height:100%">
  <g stroke="currentColor" stroke-width="1" opacity="0.3">
    <line x1="10" y1="10" x2="190" y2="10" stroke-dasharray="8 4"/>
    <line x1="10" y1="10" x2="190" y2="10" stroke-dasharray="4 8"/>
    <!-- X stitches -->
    <g stroke-width="0.8">
      <line x1="20" y1="4" x2="26" y2="16"/>
      <line x1="26" y1="4" x2="20" y2="16"/>
      <line x1="50" y1="4" x2="56" y2="16"/>
      <line x1="56" y1="4" x2="50" y2="16"/>
      <line x1="80" y1="4" x2="86" y2="16"/>
      <line x1="86" y1="4" x2="80" y2="16"/>
      <line x1="110" y1="4" x2="116" y2="16"/>
      <line x1="116" y1="4" x2="110" y2="16"/>
      <line x1="140" y1="4" x2="146" y2="16"/>
      <line x1="146" y1="4" x2="140" y2="16"/>
      <line x1="170" y1="4" x2="176" y2="16"/>
      <line x1="176" y1="4" x2="170" y2="16"/>
    </g>
  </g>
</svg>`;

// Petition Paper
const petitionSvg = `<svg viewBox="0 0 80 100" fill="none" stroke="currentColor" stroke-width="1.5" style="width:100%;height:100%">
  <!-- Paper -->
  <rect x="10" y="10" width="60" height="80" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <!-- Fold line -->
  <line x1="40" y1="10" x2="40" y2="90" stroke="currentColor" stroke-width="0.5" opacity="0.3" stroke-dasharray="3 3"/>
  <!-- Writing lines -->
  <g stroke="currentColor" stroke-width="0.5" opacity="0.4">
    <line x1="18" y1="25" x2="62" y2="25"/>
    <line x1="18" y1="35" x2="62" y2="35"/>
    <line x1="18" y1="45" x2="62" y2="45"/>
    <line x1="18" y1="55" x2="55" y2="55"/>
    <line x1="18" y1="65" x2="50" y2="65"/>
  </g>
  <!-- Cross mark -->
  <g stroke="currentColor" stroke-width="1.5" opacity="0.8">
    <line x1="35" y1="75" x2="45" y2="85"/>
    <line x1="45" y1="75" x2="35" y2="85"/>
  </g>
</svg>`;

// Ancestor Candle on Altar
const ancestorAltarSvg = `<svg viewBox="0 0 120 100" fill="none" stroke="currentColor" stroke-width="1.5" style="width:100%;height:100%">
  <!-- Table -->
  <path d="M10 85 L10 75 Q10 70 15 70 L105 70 Q110 70 110 75 L110 85" stroke="currentColor" stroke-width="2" fill="none"/>
  <!-- Legs -->
  <line x1="20" y1="85" x2="20" y2="95" stroke="currentColor" stroke-width="2"/>
  <line x1="100" y1="85" x2="100" y2="95" stroke="currentColor" stroke-width="2"/>
  <!-- Candle 1 -->
  <g>
    <rect x="30" y="45" width="12" height="30" rx="1" fill="none" stroke="currentColor" stroke-width="1"/>
    <line x1="36" y1="45" x2="36" y2="38" stroke="currentColor" stroke-width="1"/>
    <path d="M36 38 Q32 28 36 22 Q40 28 36 38" stroke="currentColor" stroke-width="1" fill="none" opacity="0.6"/>
  </g>
  <!-- Candle 2 -->
  <g>
    <rect x="54" y="40" width="12" height="35" rx="1" fill="none" stroke="currentColor" stroke-width="1"/>
    <line x1="60" y1="40" x2="60" y2="33" stroke="currentColor" stroke-width="1"/>
    <path d="M60 33 Q56 23 60 17 Q64 23 60 33" stroke="currentColor" stroke-width="1" fill="none" opacity="0.6"/>
  </g>
  <!-- Candle 3 -->
  <g>
    <rect x="78" y="45" width="12" height="30" rx="1" fill="none" stroke="currentColor" stroke-width="1"/>
    <line x1="84" y1="45" x2="84" y2="38" stroke="currentColor" stroke-width="1"/>
    <path d="M84 38 Q80 28 84 22 Q88 28 84 38" stroke="currentColor" stroke-width="1" fill="none" opacity="0.6"/>
  </g>
  <!-- Water glass -->
  <path d="M20 55 Q20 45 25 40 L35 40 Q40 45 40 55" stroke="currentColor" stroke-width="1" fill="none"/>
  <!-- Photo frame -->
  <rect x="50" y="50" width="20" height="25" rx="1" fill="none" stroke="currentColor" stroke-width="1"/>
  <line x1="55" y1="55" x2="65" y2="65" stroke="currentColor" stroke-width="0.5" opacity="0.3"/>
  <line x1="65" y1="55" x2="55" y2="65" stroke="currentColor" stroke-width="0.5" opacity="0.3"/>
</svg>`;

// Crossed Condition - Crossing symbol
const crossSvg = `<svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="1.5" style="width:100%;height:100%">
  <!-- Crossed sticks -->
  <line x1="20" y1="20" x2="60" y2="60" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
  <line x1="60" y1="20" x2="20" y2="60" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
  <!-- Binding cord wrapping -->
  <path d="M20 20 Q25 25 30 20 Q35 25 40 20 Q45 25 50 20" stroke="currentColor" stroke-width="1" fill="none" opacity="0.6"/>
  <path d="M20 60 Q25 55 30 60 Q35 55 40 60 Q45 55 50 60" stroke="currentColor" stroke-width="1" fill="none" opacity="0.6"/>
  <line x1="30" y1="20" x2="30" y2="60" stroke="currentColor" stroke-width="1" opacity="0.4" stroke-dasharray="3 3"/>
  <line x1="50" y1="20" x2="50" y2="60" stroke="currentColor" stroke-width="1" opacity="0.4" stroke-dasharray="3 3"/>
</svg>`;

// Heart with ribbon - Love work
const heartSvg = `<svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="1.5" style="width:100%;height:100%">
  <!-- Heart shape -->
  <path d="M40 60 Q30 55 25 45 Q20 30 25 20 Q30 10 40 20 Q50 10 55 20 Q60 30 55 45 Q50 55 40 60" stroke="currentColor" stroke-width="1.5" fill="none"/>
  <!-- Ribbon across -->
  <path d="M15 40 Q40 35 65 40" stroke="currentColor" stroke-width="1" fill="none" opacity="0.6"/>
  <!-- Small hearts -->
  <path d="M55 30 Q52 27 50 30 Q48 27 45 30" stroke="currentColor" stroke-width="0.8" fill="none" opacity="0.4"/>
  <path d="M65 45 Q62 42 60 45 Q58 42 55 45" stroke="currentColor" stroke-width="0.8" fill="none" opacity="0.4"/>
</svg>`;

// ============================================================
// COMPONENT: Festival Banner Slot
// ============================================================
function FestivalBanner() {
  const [campaign, setCampaign] = useState<{ name: string; code: string; start: string; end: string } | null>(null);

  useEffect(() => {
    // In production, this would fetch from an admin-managed campaign API
    // For now, we'll check localStorage for active campaigns (mirroring the admin panel)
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
      background: 'rgba(255, 173, 101, 0.1)',
      borderRadius: '16px 16px 0 0',
      border: '1px solid rgba(255, 173, 101, 0.22)',
      padding: '16px 24px',
      textAlign: 'center',
      color: '#ffad65',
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
function HeroSection() {
  const { hero } = HOODOO_CONTENT;

  return (
    <section className="hero-section">
      <div className="hero-content">
        <span className="hero-eyebrow" style={{ color: '#ffad65' }}>Conjure · Rootwork · Folk Tradition</span>
        <h1 className="hero-headline">
          {hero.headline}
          <br />
          <em>{hero.subheading}</em>
        </h1>
        <div className="hero-actions">
          <button
            className="btn btn-gold"
            onClick={() => {
              const formSection = document.getElementById('hoodoo-inquiry');
              if (formSection) formSection.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Send an Inquiry
          </button>
          <button
            className="btn btn-line"
            onClick={() => {
              const productsSection = document.getElementById('hoodoo-products');
              if (productsSection) productsSection.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Explore Rootwork Supplies
          </button>
        </div>
        <div className="hero-labels">
          <span className="hero-label" style={{ background: 'rgba(255, 173, 101, 0.1)', borderColor: 'rgba(255, 173, 101, 0.22)', color: '#ffad65' }}>
            African American tradition
          </span>
          <span className="hero-label" style={{ background: 'rgba(255, 173, 101, 0.1)', borderColor: 'rgba(255, 173, 101, 0.22)', color: '#ffad65' }}>
            Practical folk practice
          </span>
          <span className="hero-label" style={{ background: 'rgba(255, 173, 101, 0.1)', borderColor: 'rgba(255, 173, 101, 0.22)', color: '#ffad65' }}>
            No guaranteed outcomes
          </span>
        </div>
        <div className="proof-line" style={{
          padding: '12px 20px',
          background: 'rgba(255, 255, 255, 0.06)',
          border: '1px solid rgba(255, 173, 101, 0.2)',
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
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '90%',
          height: '90%',
          maxWidth: 420,
          maxHeight: 420,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '20px',
          alignItems: 'center',
          justifyItems: 'center',
        }}>
          <div style={{ gridColumn: '1 / -1', width: '100%', maxWidth: 180, aspectRatio: '1' }}>
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '100%',
                height: '100%',
                filter: 'drop-shadow(0 0 40px rgba(255, 173, 101, 0.3))',
              }}
              dangerouslySetInnerHTML={{ __html: candleSvg }}
            />
          </div>
          <div style={{ width: '100%', aspectRatio: '1', maxWidth: 100 }}>
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '100%',
                height: '100%',
              }}
              dangerouslySetInnerHTML={{ __html: rootHerbSvg }}
            />
          </div>
          <div style={{ width: '100%', aspectRatio: '1', maxWidth: 100 }}>
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '100%',
                height: '100%',
              }}
              dangerouslySetInnerHTML={{ __html: mojoBagSvg }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// COMPONENT: What is Hoodoo
// ============================================================
function WhatIsHoodooSection() {
  const { whatIsHoodoo } = HOODOO_CONTENT;

  return (
    <section className="sec">
      <div className="sec-h center">
        <span className="eyebrow" style={{ color: '#ffad65' }}>What is Hoodoo?</span>
        <h2>Conjure, Rootwork, and the Southern Folk Tradition</h2>
      </div>

      <div style={{ marginBottom: '32px', maxWidth: '900px', margin: '0 auto 32px' }}>
        {whatIsHoodoo.paragraphs.map((para, i) => (
          <p key={i} style={{ fontSize: '16px', color: '#9aa3bd', lineHeight: 1.8, marginBottom: '24px' }}>
            {para}
          </p>
        ))}
      </div>

      {/* Distinction Card */}
      <div className="glass" style={{ padding: '28px', margin: '0 auto', maxWidth: '900px' }}>
        <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '22px', marginBottom: '20px', color: '#fff', textAlign: 'center' }}>
          {whatIsHoodoo.distinctionCard.title}
        </h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255, 173, 101, 0.3)', color: '#ffad65', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                <th style={{ padding: '12px 16px', textAlign: 'left' }}>Aspect</th>
                <th style={{ padding: '12px 16px', textAlign: 'left' }}>Hoodoo (Conjure/Rootwork)</th>
                <th style={{ padding: '12px 16px', textAlign: 'left' }}>Vodou</th>
                <th style={{ padding: '12px 16px', textAlign: 'left' }}>Wicca</th>
              </tr>
            </thead>
            <tbody>
              {whatIsHoodoo.distinctionCard.rows.map((row, i) => (
                <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                  <td style={{ padding: '12px 16px', fontWeight: 500, color: '#fff' }}>{row.aspect}</td>
                  <td style={{ padding: '12px 16px', color: '#ffad65' }}>{row.hoodoo}</td>
                  <td style={{ padding: '12px 16px', color: '#9aa3bd' }}>{row.vodou}</td>
                  <td style={{ padding: '12px 16px', color: '#9aa3bd' }}>{row.wicca}</td>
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
// COMPONENT: Core Practices
// ============================================================
function CorePracticesSection() {
  const { corePractices } = HOODOO_CONTENT;

  // Icon mapping
  const icons: Record<string, string> = {
    root: rootHerbSvg,
    candle: candleSvg,
    mojo: mojoBagSvg,
    bath: masonJarSvg,
    petition: petitionSvg,
    ancestor: ancestorAltarSvg,
    cross: crossSvg,
    heart: heartSvg,
  };

  return (
    <section className="sec">
      <div className="sec-h center">
        <span className="eyebrow" style={{ color: '#ffad65' }}>Core Practices</span>
        <h2>Foundational Practices of Rootwork</h2>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '20px',
        maxWidth: '1100px',
        margin: '0 auto',
      }}>
        {corePractices.map((practice, i) => (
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
            <div style={{ width: '60px', height: '60px', margin: '0 auto 8px', color: '#ffad65', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div dangerouslySetInnerHTML={{ __html: icons[practice.icon] }} style={{ width: '100%', height: '100%' }} />
            </div>
            <div className="path-title" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '18px', fontWeight: 500, color: '#fff', margin: '0', textAlign: 'center' }}>
              {practice.title}
            </div>
            <div className="path-desc" style={{ fontSize: '13px', color: '#9aa3bd', lineHeight: 1.6, marginBottom: '0', textAlign: 'center' }}>
              {practice.description}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ============================================================
// COMPONENT: Rootwork Cabinet
// ============================================================
function RootworkCabinetSection() {
  const { rootworkCabinet } = HOODOO_CONTENT;

  return (
    <section className="sec">
      <div className="sec-h center">
        <span className="eyebrow" style={{ color: '#ffad65' }}>The Rootwork Cabinet</span>
        <h2>Classic Herbs, Roots &amp; Curios</h2>
      </div>

      <p style={{ fontSize: '15px', color: '#9aa3bd', lineHeight: 1.7, maxWidth: '800px', margin: '0 auto 32px', textAlign: 'center' }}>
        Educational overview of traditional ingredients. Each has specific associations in the Hoodoo/conjure tradition.
        This is reference material — not instructions for spellwork.
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: '20px',
        maxWidth: '1100px',
        margin: '0 auto',
      }}>
        {rootworkCabinet.map((item, i) => (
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
              gap: '12px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(255, 173, 101, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: '#ffad65' }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 18, height: 18 }}>
                  <path d="M12 22c0-5 4-8 8-8s8 3 8 8"/><path d="M4 18c0-4 3-6 6-6s6 2 6 6"/><line x1="12" y1="2" x2="12" y2="22"/><line x1="4" y1="18" x2="20" y2="18"/>
                </svg>
              </div>
              <h4 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '16px', fontWeight: 500, color: '#fff', margin: 0 }}>
                {item.name}
              </h4>
            </div>
            <p style={{ fontSize: '13px', color: '#9aa3bd', lineHeight: 1.6, margin: 0 }}>
              {item.association}
            </p>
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
  const { services } = HOODOO_CONTENT;

  return (
    <section className="sec">
      <div className="sec-h center">
        <span className="eyebrow" style={{ color: '#ffad65' }}>How We Can Help</span>
        <h2>Guidance &amp; Consultation Services</h2>
      </div>

      <p style={{ fontSize: '15px', color: '#9aa3bd', lineHeight: 1.7, maxWidth: '800px', margin: '0 auto 32px', textAlign: 'center' }}>
        We offer educational guidance and consultation — not spellcasting services. All work is rooted in tradition,
        explained clearly, and offered with honesty about what can and cannot be promised.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', maxWidth: '1100px', margin: '0 auto' }}>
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
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(255, 173, 101, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <span style={{ fontSize: '18px', color: '#ffad65' }}>•</span>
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
function HoodooProductsSection() {
  const { products: ctxProducts, addToCart } = useApp();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const res = await fetch('/api/products?category=Hoodoo');
        const data = await res.json();
        if (mounted) {
          setProducts(data.filter((p: any) => p.category === 'Hoodoo' || p.cat === 'Hoodoo').slice(0, 8));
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
    <section className="sec" id="hoodoo-products">
      <div className="sec-h center">
        <span className="eyebrow" style={{ color: '#ffad65' }}>Recommended Products</span>
        <h2>Rootwork Supplies &amp; Curios</h2>
      </div>

      <div style={{ marginBottom: '32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
          {products.map((p) => (
            <ProductCard key={p.id} p={p} addToCart={addToCart} />
          ))}
        </div>
      </div>

      <div style={{ textAlign: 'center', marginTop: '32px' }}>
        <a href="/shop?category=Hoodoo" className="btn btn-line btn-sm" style={{ padding: '12px 24px', fontSize: '14px' }}>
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
  const { process } = HOODOO_CONTENT;

  return (
    <section className="sec">
      <div className="sec-h center">
        <span className="eyebrow" style={{ color: '#ffad65' }}>Our Process</span>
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
          background: 'linear-gradient(90deg, transparent, rgba(255, 173, 101, 0.3), transparent)',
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
                background: 'linear-gradient(135deg, rgba(255, 173, 101, 0.2), transparent)',
                border: '1px solid rgba(255, 173, 101, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 12px',
                fontSize: '18px',
                color: '#ffad65',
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
  const { testimonials } = HOODOO_CONTENT;

  return (
    <section className="sec">
      <div className="sec-h center">
        <span className="eyebrow" style={{ color: '#ffad65' }}>Testimonials</span>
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
              <span style={{ fontSize: '13px', color: '#ffad65', fontWeight: 500 }}>{t.name}</span>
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
  const { faqs } = HOODOO_CONTENT;

  return (
    <section className="sec">
      <div className="sec-h center">
        <span className="eyebrow" style={{ color: '#ffad65' }}>Frequently Asked</span>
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

  const services = HOODOO_CONTENT.services.map(s => s.interestValue);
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
    const ethicsAck = formData.get('ethicsAck') === 'on';
    const honeypot = formData.get('honeypot');

    // Honeypot check
    if (honeypot && honeypot.toString().trim()) {
      return;
    }

    if (!name || !email || !interest || !message || !consent || !ethicsAck) {
      setError('Please fill all required fields, including both consent checkboxes');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.toString())) {
      setError('Invalid email format');
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch('/api/hoodoo-inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: String(name).trim(),
          email: String(email).trim().toLowerCase(),
          phone: phone ? String(phone).trim() : '',
          interest: String(interest).trim(),
          message: String(message).trim(),
          consent: true,
          ethicsAck: true,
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
      <section id="hoodoo-inquiry" style={{ padding: '64px 0', textAlign: 'center' }}>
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
    <section id="hoodoo-inquiry" style={{ padding: '64px 0' }}>
      <div className="sec-h center">
        <span className="eyebrow" style={{ color: '#ffad65' }}>Send an Inquiry</span>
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

        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '16px' }}>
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

        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '24px' }}>
          <input
            type="checkbox"
            id="ethicsAck"
            name="ethicsAck"
            required
            style={{ width: 'auto', marginTop: '4px' }}
          />
          <label htmlFor="ethicsAck" style={{ fontSize: '13px', color: '#ffad65', cursor: 'pointer', lineHeight: 1.6, fontWeight: 500 }}>
            I understand that no outcomes are guaranteed, and that work targeting another person without their consent is not offered.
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
      background: 'rgba(5, 6, 12, 0.8)',
      borderRadius: '0 0 16px 16px',
      border: '1px solid rgba(255, 255, 255, 0.04)',
      padding: '12px 24px',
      fontSize: '12px',
      color: '#9aa3bd',
      lineHeight: 1.5,
    }}>
      <span style={{ fontWeight: 500, color: '#ffad65' }}>
        Hoodoo services and content on this site are offered as spiritual and cultural practice, honouring the tradition&apos;s African American roots.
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
export default function HoodooPage() {
  const [selectedInterest, setSelectedInterest] = useState<string>('');

  const handleInquire = (interest: string) => {
    setSelectedInterest(interest);
    setTimeout(() => {
      const formSection = document.getElementById('hoodoo-inquiry');
      if (formSection) formSection.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <section id="p-hoodoo" className="min-h-screen">
      <div className="starfield-bg"></div>

      <Container>
        {/* ============================================================
         * 1. Festival Banner Slot (admin-managed)
         * ============================================================ */}
        <FestivalBanner />

        {/* ============================================================
         * 2. Hero Section
         * ============================================================ */}
        <HeroSection />

        {/* ============================================================
         * 3. What is Hoodoo
         * ============================================================ */}
        <WhatIsHoodooSection />

        {/* ============================================================
         * 4. Core Practices
         * ============================================================ */}
        <CorePracticesSection />

        {/* ============================================================
         * 5. The Rootwork Cabinet
         * ============================================================ */}
        <RootworkCabinetSection />

        {/* ============================================================
         * 6. How We Can Help
         * ============================================================ */}
        <ServicesSection onInquire={handleInquire} />

        {/* ============================================================
         * 7. Recommended Products (Hoodoo category)
         * ============================================================ */}
        <HoodooProductsSection />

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
         * 11. Inquiry Form
         * ============================================================ */}
        <InquiryFormSection initialInterest={selectedInterest} />

        {/* ============================================================
         * 12. Closing CTA Band
         * ============================================================ */}
        <div className="glass" style={{ padding: '48px', margin: '64px -24px 0', borderRadius: '24px 24px 0 0', textAlign: 'center', border: '1px solid rgba(255, 173, 101, 0.2)', borderBottom: 'none', background: 'linear-gradient(150deg, rgba(26, 63, 207, 0.16), rgba(255, 173, 101, 0.08) 60%)' }}>
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 300, marginBottom: 16, color: '#fff' }}>
            Ready to Begin?
          </h2>
          <p style={{ fontSize: 17, color: '#9aa3bd', maxWidth: 540, margin: '0 auto 32px', lineHeight: 1.8 }}>
            Share your situation. We&apos;ll respond with a clear, honest path forward — no fear, no pressure.
          </p>
          <button
            className="btn btn-gold"
            style={{ padding: '16px 36px', fontSize: 16 }}
            onClick={() => {
              setSelectedInterest('Rootwork Consultation');
              const formSection = document.getElementById('hoodoo-inquiry');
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