'use client';

import { useState } from 'react';
import { Container } from '@/components/layout/Container';
import Link from 'next/link';

export default function MatchmakingPage() {
  const [personA, setPersonA] = useState({ name: '', dob: '', tob: '', place: '' });
  const [personB, setPersonB] = useState({ name: '', dob: '', tob: '', place: '' });
  const [result, setResult] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!personA.name || !personA.dob || !personB.name || !personB.dob) {
      setError('Please provide birth details for both partners.');
      return;
    }
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/kundli-milan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ personA, personB })
      });
      const data = await res.json();
      if (data.error) {
        setError(data.error);
      } else {
        setResult(data);
      }
    } catch (err: any) {
      setError(err.message || 'Unable to calculate matchmaking.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', paddingBottom: '80px' }}>
      <Container>
        <div style={{ padding: '40px 0 20px' }}>
          <Link href="/astrology" style={{ color: 'var(--gold)', fontSize: '14px', textDecoration: 'none' }}>
            ← Back to Astrology Hub
          </Link>
          <span className="eyebrow" style={{ marginTop: '16px', display: 'block' }}>Vedic Matchmaking</span>
          <h1>Kundli Milan & Ashtakoot Guna Analysis</h1>
          <p className="lead">Evaluate compatibility across 8 traditional categories (36 Gunas) based on precise birth nakshatras and planetary positions.</p>
        </div>

        <div className="glass" style={{ padding: '36px', maxWidth: '900px', margin: '20px auto', borderRadius: '24px' }}>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', marginBottom: '32px' }}>
              {/* Person A */}
              <div>
                <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '22px', color: 'var(--gold)', marginBottom: '16px', borderBottom: '1px solid var(--line2)', paddingBottom: '8px' }}>
                  First Partner (Bride / Groom A)
                </h3>
                <div style={{ display: 'grid', gap: '14px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', color: 'var(--muted)', marginBottom: '6px' }}>Full Name</label>
                    <input
                      required
                      value={personA.name}
                      onChange={e => setPersonA({ ...personA, name: e.target.value })}
                      placeholder="e.g. Aarav Sharma"
                      style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', border: '1px solid var(--line2)', background: 'rgba(5,6,12,.6)', color: '#fff' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', color: 'var(--muted)', marginBottom: '6px' }}>Date of Birth</label>
                    <input
                      required
                      type="date"
                      value={personA.dob}
                      onChange={e => setPersonA({ ...personA, dob: e.target.value })}
                      style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', border: '1px solid var(--line2)', background: 'rgba(5,6,12,.6)', color: '#fff' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', color: 'var(--muted)', marginBottom: '6px' }}>Time of Birth</label>
                    <input
                      required
                      type="time"
                      value={personA.tob}
                      onChange={e => setPersonA({ ...personA, tob: e.target.value })}
                      style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', border: '1px solid var(--line2)', background: 'rgba(5,6,12,.6)', color: '#fff' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', color: 'var(--muted)', marginBottom: '6px' }}>Birthplace</label>
                    <input
                      value={personA.place}
                      onChange={e => setPersonA({ ...personA, place: e.target.value })}
                      placeholder="e.g. New Delhi, India"
                      style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', border: '1px solid var(--line2)', background: 'rgba(5,6,12,.6)', color: '#fff' }}
                    />
                  </div>
                </div>
              </div>

              {/* Person B */}
              <div>
                <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '22px', color: 'var(--gold)', marginBottom: '16px', borderBottom: '1px solid var(--line2)', paddingBottom: '8px' }}>
                  Second Partner (Bride / Groom B)
                </h3>
                <div style={{ display: 'grid', gap: '14px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', color: 'var(--muted)', marginBottom: '6px' }}>Full Name</label>
                    <input
                      required
                      value={personB.name}
                      onChange={e => setPersonB({ ...personB, name: e.target.value })}
                      placeholder="e.g. Ananya Verma"
                      style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', border: '1px solid var(--line2)', background: 'rgba(5,6,12,.6)', color: '#fff' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', color: 'var(--muted)', marginBottom: '6px' }}>Date of Birth</label>
                    <input
                      required
                      type="date"
                      value={personB.dob}
                      onChange={e => setPersonB({ ...personB, dob: e.target.value })}
                      style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', border: '1px solid var(--line2)', background: 'rgba(5,6,12,.6)', color: '#fff' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', color: 'var(--muted)', marginBottom: '6px' }}>Time of Birth</label>
                    <input
                      required
                      type="time"
                      value={personB.tob}
                      onChange={e => setPersonB({ ...personB, tob: e.target.value })}
                      style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', border: '1px solid var(--line2)', background: 'rgba(5,6,12,.6)', color: '#fff' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', color: 'var(--muted)', marginBottom: '6px' }}>Birthplace</label>
                    <input
                      value={personB.place}
                      onChange={e => setPersonB({ ...personB, place: e.target.value })}
                      placeholder="e.g. Mumbai, India"
                      style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', border: '1px solid var(--line2)', background: 'rgba(5,6,12,.6)', color: '#fff' }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {error && (
              <div style={{ marginBottom: '20px', padding: '14px', borderRadius: '12px', background: 'rgba(255,100,100,0.1)', border: '1px solid rgba(255,100,100,0.3)', color: '#ff6b6b', fontSize: '14px', textAlign: 'center' }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn btn-gold"
              style={{ width: '100%', padding: '16px', fontSize: '16px' }}
            >
              {loading ? 'Calculating Gunas and Planetary Positions...' : 'Calculate Kundli Milan (Matchmaking)'}
            </button>
          </form>

          {result && (
            <div style={{ marginTop: '40px', animation: 'fadeIn 0.5s ease' }}>
              <div style={{ textAlign: 'center', padding: '32px', background: 'rgba(217,183,92,0.08)', borderRadius: '24px', border: '1px solid var(--line2)', marginBottom: '32px' }}>
                <div style={{ fontSize: '13px', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.12em', marginBottom: '8px' }}>Total Guna Score</div>
                <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '64px', fontWeight: 700, color: 'var(--gold)' }}>
                  {result.totalScore} <span style={{ fontSize: '28px', color: 'var(--muted)' }}>/ {result.maxScore || 36}</span>
                </div>
                <div style={{ fontSize: '18px', fontWeight: 600, color: '#fff', marginTop: '8px' }}>{result.status}</div>
                <div style={{ fontSize: '14px', color: 'var(--muted)', marginTop: '8px' }}>{result.personA} & {result.personB}</div>
              </div>

              <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '24px', marginBottom: '20px', color: '#fff' }}>Ashtakoot Guna Breakdown</h3>
              <div style={{ display: 'grid', gap: '12px', marginBottom: '32px' }}>
                {result.ashtakoot?.map((item: any, idx: number) => (
                  <div key={idx} className="glass" style={{ padding: '16px 20px', borderRadius: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '16px', color: '#fff' }}>{item.category}</div>
                      <div style={{ fontSize: '13px', color: 'var(--muted)', marginTop: '4px' }}>{item.desc}</div>
                    </div>
                    <div style={{ textAlign: 'right', minWidth: '80px' }}>
                      <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '22px', fontWeight: 700, color: 'var(--gold)' }}>{item.score} / {item.max}</div>
                    </div>
                  </div>
                ))}
              </div>

              {result.manglik && (
                <div className="glass" style={{ padding: '24px', borderRadius: '20px', marginBottom: '24px' }}>
                  <h4 style={{ color: 'var(--gold)', fontSize: '18px', marginBottom: '10px' }}>Manglik Dosha Analysis</h4>
                  <p style={{ color: 'var(--muted)', fontSize: '14px', lineHeight: 1.6, marginBottom: '8px' }}>
                    <strong>{result.personA}:</strong> {result.manglik.personAManglik || 'Analyzed'} | <strong>{result.personB}:</strong> {result.manglik.personBManglik || 'Analyzed'}
                  </p>
                  <p style={{ color: 'var(--muted)', fontSize: '14px', lineHeight: 1.6 }}>{result.manglik.conclusion}</p>
                </div>
              )}

              <div style={{ textAlign: 'center', fontSize: '12px', color: 'var(--muted)' }}>
                {result.disclaimer || 'Kundli Milan provides traditional Ashtakoot astrological guidance for relationship compatibility and self-reflection.'}
              </div>
            </div>
          )}
        </div>
      </Container>
    </div>
  );
}
