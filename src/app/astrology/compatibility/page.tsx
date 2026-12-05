'use client';

import { useState } from 'react';
import { Container } from '@/components/layout/Container';
import Link from 'next/link';

const SIGNS = [
  'Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo',
  'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'
];

const SIGN_GLYPHS: Record<string, string> = {
  Aries: '♈', Taurus: '♉', Gemini: '♊', Cancer: '♋',
  Leo: '♌', Virgo: '♍', Libra: '♎', Scorpio: '♏',
  Sagittarius: '♐', Capricorn: '♑', Aquarius: '♒', Pisces: '♓'
};

const ELEMENTS: Record<string, string> = {
  Aries: 'Fire', Leo: 'Fire', Sagittarius: 'Fire',
  Taurus: 'Earth', Virgo: 'Earth', Capricorn: 'Earth',
  Gemini: 'Air', Libra: 'Air', Aquarius: 'Air',
  Cancer: 'Water', Scorpio: 'Water', Pisces: 'Water'
};

export default function ZodiacCompatibilityPage() {
  const [sign1, setSign1] = useState('Aries');
  const [sign2, setSign2] = useState('Leo');
  const [result, setResult] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);

  const handleCalculate = () => {
    setLoading(true);
    setTimeout(() => {
      const el1 = ELEMENTS[sign1];
      const el2 = ELEMENTS[sign2];

      let baseScore = 75;
      if (el1 === el2) baseScore = 90;
      else if ((el1 === 'Fire' && el2 === 'Air') || (el1 === 'Air' && el2 === 'Fire')) baseScore = 88;
      else if ((el1 === 'Earth' && el2 === 'Water') || (el1 === 'Water' && el2 === 'Earth')) baseScore = 86;
      else if ((el1 === 'Fire' && el2 === 'Water') || (el1 === 'Water' && el2 === 'Fire')) baseScore = 68;
      else if ((el1 === 'Earth' && el2 === 'Air') || (el1 === 'Air' && el2 === 'Earth')) baseScore = 70;
      else baseScore = 78;

      const hash = (sign1 + sign2).split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
      const score = Math.min(98, Math.max(62, baseScore + (hash % 7) - 3));

      setResult({
        sign1,
        sign2,
        score,
        element1: el1,
        element2: el2,
        summary: `${sign1} (${el1}) and ${sign2} (${el2}) share a fascinating astrological dynamic characterized by mutual curiosity and elemental interplay.`,
        communication: `Communication between ${sign1} and ${sign2} flows naturally when both respect each other's pace. ${sign1} brings direct passion while ${sign2} adds nuance and depth.`,
        emotionalHarmony: `Emotional resonance is anchored in how both signs process vulnerability. There is natural warmth and supportive energy available when challenges arise.`,
        strengths: [
          `Strong elemental harmony between ${el1} and ${el2} energies.`,
          `Complementary strengths in decision-making and vision.`,
          `Mutual respect for individual autonomy and shared goals.`
        ],
        challenges: [
          `Potential friction when balancing ${sign1}'s impulsiveness with ${sign2}'s deliberation.`,
          `Mindful communication required during stressful planetary transits.`
        ]
      });
      setLoading(false);
    }, 400);
  };

  return (
    <div style={{ minHeight: '100vh', paddingBottom: '80px' }}>
      <Container>
        <div style={{ padding: '40px 0 20px' }}>
          <Link href="/astrology" style={{ color: 'var(--gold)', fontSize: '14px', textDecoration: 'none' }}>
            ← Back to Astrology Hub
          </Link>
          <span className="eyebrow" style={{ marginTop: '16px', display: 'block' }}>Zodiac Compatibility</span>
          <h1>Explore Elemental & Zodiac Synergy</h1>
          <p className="lead">Select two zodiac signs to discover their astrological compatibility, elemental chemistry, and relationship insights.</p>
        </div>

        <div className="glass" style={{ padding: '32px', maxWidth: '700px', margin: '20px auto', borderRadius: '24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.08em' }}>First Zodiac Sign</label>
              <select
                value={sign1}
                onChange={(e) => setSign1(e.target.value)}
                style={{ width: '100%', padding: '14px 16px', borderRadius: '14px', border: '1px solid var(--line2)', background: 'rgba(5,6,12,.6)', color: '#fff', fontSize: '16px' }}
              >
                {SIGNS.map(s => <option key={s} value={s}>{SIGN_GLYPHS[s]} {s}</option>)}
              </select>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.08em' }}>Second Zodiac Sign</label>
              <select
                value={sign2}
                onChange={(e) => setSign2(e.target.value)}
                style={{ width: '100%', padding: '14px 16px', borderRadius: '14px', border: '1px solid var(--line2)', background: 'rgba(5,6,12,.6)', color: '#fff', fontSize: '16px' }}
              >
                {SIGNS.map(s => <option key={s} value={s}>{SIGN_GLYPHS[s]} {s}</option>)}
              </select>
            </div>
          </div>

          <button
            onClick={handleCalculate}
            disabled={loading}
            className="btn btn-gold"
            style={{ width: '100%', padding: '16px', fontSize: '16px' }}
          >
            {loading ? 'Analyzing Astrological Alignment...' : 'Calculate Compatibility'}
          </button>

          {result && (
            <div style={{ marginTop: '32px', animation: 'fadeIn 0.5s ease' }}>
              <div style={{ textAlign: 'center', padding: '24px', background: 'rgba(217,183,92,0.08)', borderRadius: '20px', border: '1px solid var(--line2)', marginBottom: '24px' }}>
                <div style={{ fontSize: '13px', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.12em', marginBottom: '8px' }}>Compatibility Score</div>
                <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '56px', fontWeight: 700, color: 'var(--gold)' }}>{result.score}%</div>
                <div style={{ fontSize: '16px', fontWeight: 500, color: '#fff', marginTop: '4px' }}>{sign1} ({result.element1}) & {sign2} ({result.element2})</div>
              </div>

              <div style={{ display: 'grid', gap: '16px', marginBottom: '24px' }}>
                <div className="glass" style={{ padding: '20px', borderRadius: '16px' }}>
                  <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '20px', color: 'var(--gold)', marginBottom: '8px' }}>Overview</h3>
                  <p style={{ color: 'var(--muted)', lineHeight: 1.7, fontSize: '15px' }}>{result.summary}</p>
                </div>
                <div className="glass" style={{ padding: '20px', borderRadius: '16px' }}>
                  <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '20px', color: 'var(--gold)', marginBottom: '8px' }}>Communication & Connection</h3>
                  <p style={{ color: 'var(--muted)', lineHeight: 1.7, fontSize: '15px' }}>{result.communication}</p>
                </div>
                <div className="glass" style={{ padding: '20px', borderRadius: '16px' }}>
                  <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '20px', color: 'var(--gold)', marginBottom: '8px' }}>Emotional Synergy</h3>
                  <p style={{ color: 'var(--muted)', lineHeight: 1.7, fontSize: '15px' }}>{result.emotionalHarmony}</p>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="glass" style={{ padding: '20px', borderRadius: '16px', background: 'rgba(50,200,100,0.05)' }}>
                  <h4 style={{ color: '#50c878', marginBottom: '10px', fontSize: '15px' }}>Core Strengths</h4>
                  <ul style={{ paddingLeft: '18px', color: 'var(--muted)', fontSize: '14px', lineHeight: 1.6 }}>
                    {result.strengths.map((s: string, idx: number) => <li key={idx} style={{ marginBottom: '6px' }}>{s}</li>)}
                  </ul>
                </div>
                <div className="glass" style={{ padding: '20px', borderRadius: '16px', background: 'rgba(255,100,100,0.05)' }}>
                  <h4 style={{ color: '#ff6b6b', marginBottom: '10px', fontSize: '15px' }}>Growth Areas</h4>
                  <ul style={{ paddingLeft: '18px', color: 'var(--muted)', fontSize: '14px', lineHeight: 1.6 }}>
                    {result.challenges.map((c: string, idx: number) => <li key={idx} style={{ marginBottom: '6px' }}>{c}</li>)}
                  </ul>
                </div>
              </div>

              <div style={{ marginTop: '24px', textAlign: 'center', fontSize: '12px', color: 'var(--muted)' }}>
                Disclaimer: Zodiac compatibility readings are intended for self-reflection, entertainment, and personal insight.
              </div>
            </div>
          )}
        </div>
      </Container>
    </div>
  );
}
