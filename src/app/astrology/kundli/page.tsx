'use client';

import { useState } from 'react';
import { Container } from '@/components/layout/Container';
import Link from 'next/link';

const POPULAR_CITIES = [
  'Surat, India',
  'New Delhi, India',
  'Mumbai, India',
  'Bangalore, India',
  'Chennai, India',
  'Kolkata, India',
  'Hyderabad, India',
  'Ahmedabad, India',
  'Pune, India',
  'Jaipur, India',
  'London, UK',
  'New York, USA',
  'Dubai, UAE',
  'Singapore'
];

export default function FreeKundliPage() {
  const [formData, setFormData] = useState({
    name: '',
    dob: '',
    tob: '',
    place: ''
  });
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [kundliData, setKundliData] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePlaceChange = (value: string) => {
    setFormData({ ...formData, place: value });
    if (value.trim().length > 0) {
      const filtered = POPULAR_CITIES.filter(city =>
        city.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  };

  const selectCity = (city: string) => {
    setFormData({ ...formData, place: city });
    setSuggestions([]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.dob || !formData.tob || !formData.place) {
      setError('Please fill in your name, date of birth, time of birth, and birth location.');
      return;
    }
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/kundli', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (data.error) {
        setError(data.error);
      } else {
        setKundliData(data);
      }
    } catch (err: any) {
      setError(err.message || 'Unable to generate chart.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', paddingBottom: '80px' }}>
      <style jsx global>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #printable-kundli-report, #printable-kundli-report * {
            visibility: visible;
          }
          #printable-kundli-report {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            background: #fff !important;
            color: #000 !important;
            padding: 20px;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      <Container>
        <div className="no-print" style={{ padding: '40px 0 20px' }}>
          <Link href="/astrology" style={{ color: 'var(--gold)', fontSize: '14px', textDecoration: 'none' }}>
            ← Back to Astrology Hub
          </Link>
          <span className="eyebrow" style={{ marginTop: '16px', display: 'block' }}>Free Kundli</span>
          <h1>Vedic Birth Chart & Planetary Positions</h1>
          <p className="lead">Generate your authentic Vedic birth chart with precise Swiss Ephemeris sidereal calculations, Nakshatras, and Whole-Sign houses.</p>
        </div>

        <div className="glass no-print" style={{ padding: '36px', maxWidth: '800px', margin: '20px auto', borderRadius: '24px' }}>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '13px', color: 'var(--muted)', marginBottom: '6px' }}>Your Name</label>
                <input
                  required
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Aarav Sharma"
                  style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', border: '1px solid var(--line2)', background: 'rgba(5,6,12,.6)', color: '#fff' }}
                />
              </div>
              <div style={{ position: 'relative' }}>
                <label style={{ display: 'block', fontSize: '13px', color: 'var(--muted)', marginBottom: '6px' }}>Birth Location (City, Country)</label>
                <input
                  required
                  value={formData.place}
                  onChange={e => handlePlaceChange(e.target.value)}
                  placeholder="e.g. Surat, India"
                  style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', border: '1px solid var(--line2)', background: 'rgba(5,6,12,.6)', color: '#fff' }}
                  onFocus={() => {
                    if (formData.place.trim()) handlePlaceChange(formData.place);
                  }}
                />
                {suggestions.length > 0 && (
                  <ul style={{
                    position: 'absolute',
                    top: 'calc(100% + 4px)',
                    left: 0,
                    right: 0,
                    background: '#0d101d',
                    border: '1px solid var(--gold)',
                    borderRadius: '12px',
                    listStyle: 'none',
                    margin: 0,
                    padding: '6px 0',
                    zIndex: 50,
                    boxShadow: '0 10px 30px rgba(0,0,0,0.6)',
                    maxHeight: '200px',
                    overflowY: 'auto'
                  }}>
                    {suggestions.map((city, idx) => (
                      <li
                        key={idx}
                        onClick={() => selectCity(city)}
                        style={{
                          padding: '10px 16px',
                          cursor: 'pointer',
                          fontSize: '14px',
                          color: '#fff',
                          borderBottom: idx < suggestions.length - 1 ? '1px solid var(--line2)' : 'none'
                        }}
                        onMouseEnter={e => (e.currentTarget.style.background = 'rgba(217,183,92,0.15)')}
                        onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                      >
                        {city}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '13px', color: 'var(--muted)', marginBottom: '6px' }}>Date of Birth</label>
                <input
                  required
                  type="date"
                  value={formData.dob}
                  onChange={e => setFormData({ ...formData, dob: e.target.value })}
                  style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', border: '1px solid var(--line2)', background: 'rgba(5,6,12,.6)', color: '#fff' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '13px', color: 'var(--muted)', marginBottom: '6px' }}>Time of Birth (24hr)</label>
                <input
                  required
                  type="time"
                  value={formData.tob}
                  onChange={e => setFormData({ ...formData, tob: e.target.value })}
                  style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', border: '1px solid var(--line2)', background: 'rgba(5,6,12,.6)', color: '#fff' }}
                />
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
              {loading ? 'Calculating Swiss Ephemeris Chart...' : 'Generate Authentic Kundli'}
            </button>
          </form>
        </div>

        {kundliData && (
          <div id="printable-kundli-report" style={{ marginTop: '40px', animation: 'fadeIn 0.5s ease' }}>
            <div style={{ padding: '32px', background: 'rgba(217,183,92,0.08)', borderRadius: '24px', border: '1px solid var(--line2)', marginBottom: '32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid var(--line2)', paddingBottom: '16px' }}>
                <div>
                  <div style={{ fontSize: '12px', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.1em', marginBottom: '4px' }}>Vedic Birth Chart (D1 / Rashi)</div>
                  <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '32px', color: '#fff' }}>{kundliData.name}</h2>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '13px', color: 'var(--muted)' }}>DOB: {kundliData.dob} {kundliData.tob} ({kundliData.timezone})</div>
                  <div style={{ fontSize: '13px', color: 'var(--muted)' }}>UTC: {kundliData.utc_time}</div>
                  <div style={{ fontSize: '13px', color: 'var(--gold)', fontWeight: 600 }}>{kundliData.place} (Lat {kundliData.lat}, Lon {kundliData.lon})</div>
                </div>
              </div>

              {/* Calculation Settings Disclosure */}
              <div style={{ marginBottom: '24px', padding: '14px 18px', borderRadius: '12px', background: 'rgba(26,63,207,0.15)', border: '1px solid var(--line)', fontSize: '13px', color: 'var(--text)' }}>
                <div style={{ fontWeight: 600, color: 'var(--gold)', marginBottom: '4px' }}>Calculation Engine & Settings</div>
                <div>Engine: <strong>{kundliData.engine}</strong></div>
                <div>Zodiac: <strong>{kundliData.settings?.zodiac}</strong> | Ayanamsa: <strong>{kundliData.settings?.ayanamsa}</strong> | Lunar Node: <strong>{kundliData.settings?.lunar_node}</strong> | Houses: <strong>{kundliData.settings?.house_system}</strong></div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
                <div className="glass" style={{ padding: '16px', borderRadius: '16px' }}>
                  <div style={{ fontSize: '12px', color: 'var(--muted)', textTransform: 'uppercase', marginBottom: '4px' }}>Ascendant (Lagna)</div>
                  <div style={{ fontSize: '20px', fontWeight: 600, color: 'var(--gold)' }}>
                    {kundliData.ascendant?.sign?.glyph} {kundliData.ascendant?.sign?.name} ({kundliData.ascendant?.degree_in_sign}°)
                  </div>
                </div>
                <div className="glass" style={{ padding: '16px', borderRadius: '16px' }}>
                  <div style={{ fontSize: '12px', color: 'var(--muted)', textTransform: 'uppercase', marginBottom: '4px' }}>Moon Sign & Nakshatra</div>
                  <div style={{ fontSize: '18px', fontWeight: 600, color: '#fff' }}>
                    {kundliData.moon?.sign_glyph} {kundliData.moon?.sign} ({kundliData.moon?.nakshatra?.name} - Pada {kundliData.moon?.nakshatra?.pada})
                  </div>
                </div>
              </div>

              {/* Rashi House Grid */}
              {kundliData.houses && (
                <div style={{ marginBottom: '32px' }}>
                  <h4 style={{ color: 'var(--gold)', marginBottom: '12px', fontSize: '18px', fontFamily: 'Cormorant Garamond, serif' }}>Rashi Chart (Whole-Sign Houses)</h4>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
                    {kundliData.houses.map((h: any) => {
                      const occupants = kundliData.planets?.filter((p: any) => p.house === h.house) || [];
                      return (
                        <div key={h.house} className="glass" style={{ padding: '14px', borderRadius: '14px', minHeight: '100px', background: 'rgba(5,6,12,0.6)' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--muted)', borderBottom: '1px solid var(--line2)', paddingBottom: '4px', marginBottom: '6px' }}>
                            <span>House {h.house}</span>
                            <span style={{ color: 'var(--gold)' }}>{h.glyph} {h.sign}</span>
                          </div>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                            {occupants.map((occ: any, i: number) => (
                              <div key={i} style={{ fontSize: '13px', fontWeight: 600, color: '#fff', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <span>{occ.glyph}</span>
                                <span>{occ.name}</span>
                                <span style={{ fontSize: '11px', color: 'var(--muted)', fontWeight: 400 }}>({occ.degree_in_sign}°)</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Planetary Positions Table */}
              {kundliData.planets && (
                <div>
                  <h4 style={{ color: 'var(--gold)', marginBottom: '12px', fontSize: '18px', fontFamily: 'Cormorant Garamond, serif' }}>Planetary Positions</h4>
                  <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '14px' }}>
                      <thead>
                        <tr style={{ borderBottom: '1px solid var(--line2)', color: 'var(--muted)', fontSize: '12px', textTransform: 'uppercase' }}>
                          <th style={{ padding: '10px' }}>Planet</th>
                          <th style={{ padding: '10px' }}>Sign</th>
                          <th style={{ padding: '10px' }}>House</th>
                          <th style={{ padding: '10px' }}>Degree</th>
                          <th style={{ padding: '10px' }}>Nakshatra (Pada)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {kundliData.planets.map((p: any, idx: number) => (
                          <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                            <td style={{ padding: '10px', fontWeight: 600, color: '#fff' }}>{p.glyph} {p.name}</td>
                            <td style={{ padding: '10px' }}>{p.sign_glyph} {p.sign}</td>
                            <td style={{ padding: '10px', color: 'var(--gold)' }}>House {p.house}</td>
                            <td style={{ padding: '10px' }}>{p.degree_in_sign}°</td>
                            <td style={{ padding: '10px', color: 'var(--muted)' }}>{p.nakshatra?.name} (Pada {p.nakshatra?.pada})</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>

            <div className="no-print" style={{ display: 'flex', gap: '16px' }}>
              <button onClick={() => window.print()} className="btn btn-line" style={{ flex: 1 }}>Print Chart Report</button>
              <button onClick={() => {
                const blob = new Blob([JSON.stringify(kundliData, null, 2)], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `${kundliData.name.replace(/\s+/g, '_')}_kundli.json`;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
              }} className="btn btn-gold" style={{ flex: 1 }}>Download JSON</button>
            </div>

            <div style={{ marginTop: '24px', textAlign: 'center', fontSize: '12px', color: 'var(--muted)' }}>
              Calculated using Swiss Ephemeris (Lahiri Ayanamsa, Mean Node, Whole-Sign Rashi) for authentic astrological insight.
            </div>
          </div>
        )}
      </Container>
    </div>
  );
}
