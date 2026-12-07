'use client';

import { useApp } from '@/lib/AppContext';
import { money, PRICES } from '@/lib/utils';
import { Container } from '@/components/layout/Container';
import { ZodiacWheel } from '@/components/ui/ZodiacWheel';
import { useState } from 'react';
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

const HOROSCOPE = {
  daily: {
    Aries: 'Aries, confidence is power today. Lucky colour: Red.',
    Taurus: 'Taurus, steady energy brings results. Lucky colour: Green.',
    Gemini: 'Gemini, communication flows freely. Lucky colour: Yellow.',
    Cancer: 'Cancer, emotions run deep. Lucky colour: Silver.',
    Leo: 'Leo, charisma attracts opportunities. Lucky colour: Gold.',
    Virgo: 'Virgo, details are your strength. Lucky colour: Blue.',
    Libra: 'Libra, balance is key. Lucky colour: Pink.',
    Scorpio: 'Scorpio, intensity brings transformation. Lucky colour: Black.',
    Sagittarius: 'Sagittarius, optimism opens doors. Lucky colour: Purple.',
    Capricorn: 'Capricorn, work ethic pays off. Lucky colour: Brown.',
    Aquarius: 'Aquarius, innovation sparks. Lucky colour: Turquoise.',
    Pisces: 'Pisces, creativity flows. Lucky colour: Sea green.'
  }
};

export default function AstrologyPage() {
  const { toast, setToast } = useApp();
  const [activePeriod, setActivePeriod] = useState<'daily'>('daily');
  const [slot, setSlot] = useState<string>('');
  const [dur, setDur] = useState<number>(30);
  const [kundliData, setKundliData] = useState<{ error?: string; [key: string]: any } | null>(null);
  const [kundliForm, setKundliForm] = useState({ name: '', dob: '', tob: '', place: '' });
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const handlePlaceChange = (value: string) => {
    setKundliForm({ ...kundliForm, place: value });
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
    setKundliForm({ ...kundliForm, place: city });
    setSuggestions([]);
  };

  return (
    <section id="p-astrology" className="min-h-screen">
      <Container>
        <div style={{ minHeight: 'calc(100vh - 72px)', display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', alignItems: 'center', gap: '40px', padding: '40px 0 60px' }}>
          <div>
            <span className="eyebrow">Astrology · Vedic and KP</span>
            <h1 style={{ fontSize: 'clamp(40px, 6vw, 72px)', lineHeight: 1.1 }}>Your birth chart is a map. <em>I read it with you.</em></h1>
            <p className="lead">Vedic (Parashari) and KP systems.</p>
          </div>
          <div style={{ width: 'min(520px, 90vw)', height: 'min(520px, 90vw)', margin: '0 auto', position: 'relative' }}>
            <ZodiacWheel size={520} duration={80} />
          </div>
        </div>

        {/* Matchmaking & Compatibility Navigation Hub - Hidden */}
        <div className="sec" style={{ paddingTop: '10px', paddingBottom: '96px', display: 'none' }}>
          <div className="sec-h center">
            <span className="eyebrow">Advanced Astrological Tools</span>
            <h2>Explore Relationships & Synergy</h2>
            <p>Access full Vedic Matchmaking (Kundli Milan) and Zodiac Compatibility analysis.</p>
          </div>
          <div className="astro-grid" style={{ maxWidth: '900px', margin: '0 auto' }}>
            <Link
              href="/astrology/matchmaking"
              className="astro-card"
              style={{ textDecoration: 'none', display: 'block' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '18px' }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: 'linear-gradient(135deg, rgba(217,183,92,0.22), rgba(255,255,255,0.04))', border: '1px solid rgba(217,183,92,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gold2)' }}>
                  <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21.5 14.2c-.7-.9-1.4-1.8-2.3-2.6L18 8.5 10 16l-3-2L8 10l3 4c.4.6.9 1.1 1.3 1.6l5 7.5c1 1.5 2.6 2.3 4.3 1.6l3.5-1.5c1.1-.5 1.8-1.7 1.9-3z" />
                  </svg>
                </div>
                <h3 style={{ margin: 0, fontFamily: "'Cormorant Garamond', serif", fontSize: 20, fontWeight: 400, color: 'var(--text)' }}>Vedic Matchmaking (Milan)</h3>
              </div>
              <p style={{ color: 'var(--muted)', fontSize: 14, lineHeight: 1.7, marginBottom: '22px' }}>Detailed 36-Guna Ashtakoota compatibility scoring and Mangal Dosha analysis for marriage.</p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, marginBottom: '28px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <li style={{ color: 'var(--text)', fontSize: 13, display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                  <span style={{ color: 'var(--gold)', fontSize: 12 }}>&rang;</span>
                  <span>8 categories, 36 points (Guna Milan)</span>
                </li>
                <li style={{ color: 'var(--text)', fontSize: 13, display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                  <span style={{ color: 'var(--gold)', fontSize: 12 }}>&rang;</span>
                  <span>Mangal Dosha & Nakshatra analysis</span>
                </li>
              </ul>
              <span style={{ color: 'var(--gold)', fontSize: 13, fontWeight: 600, letterSpacing: '0.06em', display: 'inline-flex', alignItems: 'center', gap: '6px', transition: '0.2s', cursor: 'pointer' }} onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--gold2)'; }} onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--gold)'; }}>Open Matchmaking <span style={{ fontSize: 11 }}>→</span></span>
            </Link>
            <Link
              href="/astrology/compatibility"
              className="astro-card"
              style={{ textDecoration: 'none', display: 'block' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '18px' }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: 'linear-gradient(135deg, rgba(217,183,92,0.22), rgba(255,255,255,0.04))', border: '1px solid rgba(217,183,92,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gold2)' }}>
                  <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                </div>
                <h3 style={{ margin: 0, fontFamily: "'Cormorant Garamond', serif", fontSize: 20, fontWeight: 400, color: 'var(--text)' }}>Zodiac Compatibility</h3>
              </div>
              <p style={{ color: 'var(--muted)', fontSize: 14, lineHeight: 1.7, marginBottom: '22px' }}>Explore elemental chemistry, communication styles, and relationship strengths between any two signs.</p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, marginBottom: '28px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <li style={{ color: 'var(--text)', fontSize: 13, display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                  <span style={{ color: 'var(--gold)', fontSize: 12 }}>&rang;</span>
                  <span>Elemental harmony & communication</span>
                </li>
                <li style={{ color: 'var(--text)', fontSize: 13, display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                  <span style={{ color: 'var(--gold)', fontSize: 12 }}>&rang;</span>
                  <span>Emotional synergy & growth areas</span>
                </li>
              </ul>
              <span style={{ color: 'var(--gold)', fontSize: 13, fontWeight: 600, letterSpacing: '0.06em', display: 'inline-flex', alignItems: 'center', gap: '6px', transition: '0.2s', cursor: 'pointer' }} onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--gold2)'; }} onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--gold)'; }}>Open Compatibility <span style={{ fontSize: 11 }}>→</span></span>
            </Link>
          </div>
        </div>

        {/* Free Kundli section - Hidden */}
        <div className="sec" id="free-kundli" style={{ display: 'none' }}>
          <div className="sec-h center">
            <span className="eyebrow">Free Kundli</span>
            <h2>Generate Your Birth Chart</h2>
            <p>Get your basic Vedic birth chart with precise Swiss Ephemeris sidereal calculations.</p>
          </div>
          <div className="glass" style={{ padding: '24px', maxWidth: '700px', margin: '0 auto' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '14px' }}>
              <input value={kundliForm.name} onChange={(e) => setKundliForm({ ...kundliForm, name: e.target.value })} placeholder="Your Name" style={{ width: '100%', padding: '12px 16px', borderRadius: '14px', border: '1px solid var(--line2)', background: 'rgba(5,6,12,.55)', color: '#fff', fontSize: '15px', marginBottom: '4px' }} />
              <input type="date" value={kundliForm.dob} onChange={(e) => setKundliForm({ ...kundliForm, dob: e.target.value })} placeholder="Date of Birth" style={{ width: '100%', padding: '12px 16px', borderRadius: '14px', border: '1px solid var(--line2)', background: 'rgba(5,6,12,.55)', color: '#fff', fontSize: '15px', marginBottom: '4px' }} />
              <input type="time" value={kundliForm.tob} onChange={(e) => setKundliForm({ ...kundliForm, tob: e.target.value })} placeholder="Time of Birth" style={{ width: '100%', padding: '12px 16px', borderRadius: '14px', border: '1px solid var(--line2)', background: 'rgba(5,6,12,.55)', color: '#fff', fontSize: '15px', marginBottom: '4px' }} />

              <div style={{ position: 'relative' }}>
                <input
                  value={kundliForm.place}
                  onChange={(e) => handlePlaceChange(e.target.value)}
                  placeholder="Birth Location (e.g. Surat, India)"
                  style={{ width: '100%', padding: '12px 16px', borderRadius: '14px', border: '1px solid var(--line2)', background: 'rgba(5,6,12,.55)', color: '#fff', fontSize: '15px' }}
                  onFocus={() => { if (kundliForm.place.trim()) handlePlaceChange(kundliForm.place); }}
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
                        onClick={() => { setKundliForm({ ...kundliForm, place: city }); setSuggestions([]); }}
                        style={{ padding: '10px 16px', cursor: 'pointer', fontSize: '14px', color: '#fff', borderBottom: idx < suggestions.length - 1 ? '1px solid var(--line2)' : 'none' }}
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
            <button className="btn btn-gold" style={{ marginTop: '16px', width: '100%' }} disabled={loading} onClick={async () => {
              if (!kundliForm.name || !kundliForm.dob || !kundliForm.tob || !kundliForm.place) return;
              setLoading(true);
              try {
                const res = await fetch('/api/kundli', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(kundliForm) });
                const result = await res.json();
                if (result.error) { setKundliData({ error: result.error }); } else { setKundliData(result); }
              } catch { setKundliData({ error: 'Unable to generate chart.' }); }
              finally { setLoading(false); }
            }}>{loading ? 'Calculating Swiss Ephemeris...' : 'Generate Kundli'}</button>

            <div style={{ marginTop: '12px', textAlign: 'center' }}>
              <Link href="/astrology/kundli" style={{ color: 'var(--gold)', fontSize: '13px', textDecoration: 'underline' }}>
                Open Full Interactive Kundli Page →
              </Link>
            </div>

            {kundliData && kundliData.error ? (
              <div style={{ marginTop: '16px', padding: '16px', borderRadius: '12px', background: 'rgba(255,100,100,0.1)', border: '1px solid rgba(255,100,100,0.3)', color: '#ff6b6b', fontSize: '13px', textAlign: 'center' }}>{kundliData.error}</div>
            ) : kundliData && !kundliData.error ? (
              <div style={{ marginTop: '24px', padding: '20px', borderRadius: '16px', background: 'rgba(217,183,92,0.08)', border: '1px solid var(--line2)' }}>
                <div style={{ marginBottom: '16px' }}>
                  <div style={{ fontSize: '13px', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.1em', marginBottom: '6px' }}>Native</div>
                  <div style={{ fontSize: '16px', color: 'var(--text)', fontWeight: 600 }}>{kundliData.name} ({kundliData.place})</div>
                </div>
                <div style={{ marginBottom: '16px' }}>
                  <div style={{ fontSize: '13px', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.1em', marginBottom: '6px' }}>Ascendant (Lagna)</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ fontSize: '32px' }}>{kundliData.ascendant.sign.glyph}</div>
                    <div style={{ fontSize: '14px', color: 'var(--text)' }}>{kundliData.ascendant.sign.name} ({kundliData.ascendant.degree_in_sign}°)</div>
                  </div>
                </div>
                {kundliData.moon && (
                  <div style={{ marginBottom: '16px' }}>
                    <div style={{ fontSize: '13px', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.1em', marginBottom: '6px' }}>Moon & Nakshatra</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{ fontSize: '32px' }}>{kundliData.moon.sign_glyph}</div>
                      <div style={{ fontSize: '14px', color: 'var(--text)' }}>{kundliData.moon.sign}</div>
                      <div style={{ fontSize: '12px', color: 'var(--muted)' }}>{kundliData.moon.nakshatra.name} (Pada {kundliData.moon.nakshatra.pada})</div>
                    </div>
                  </div>
                )}
                <div style={{ marginTop: '16px', display: 'flex', gap: '10px' }}>
                  <button onClick={() => window.print()} className="btn btn-line" style={{ flex: 1 }}>Print Chart</button>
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
                  }} className="btn btn-line btn-sm" style={{ flex: 1 }}>Download JSON</button>
                </div>
              </div>
            ) : null}
          </div>
        </div>

        {/* Personal Consultation - FIRST */}
        <div className="sec" id="consult-astrology">
          <div className="sec-h center">
            <span className="eyebrow">Personal consultation</span>
            <h2>Your first question is free</h2>
          </div>
          <div className="glass form" style={{ padding: '40px', maxWidth: '700px', margin: '0 auto' }}>
            <h3 style={{ textAlign: 'center', marginBottom: '24px' }}>Tell me what is on your mind</h3>
            <form onSubmit={(e) => { e.preventDefault(); setToast({ message: 'Received. I will reply within 24 hours.', visible: true }); }}>
              <div className="row">
                <div className="field"><label>Name</label><input name="name" required placeholder="Your name" /></div>
                <div className="field"><label>Mobile</label><input name="phone" required pattern="[6-9][0-9]{9}" placeholder="10-digit mobile" /></div>
              </div>
              <div className="field"><label>Email</label><input name="email" type="email" required placeholder="you@email.com" /></div>
              <div className="field"><label>Your question</label><textarea name="question" required placeholder="What would you like to know?" /></div>
              <button className="btn btn-gold" type="submit" style={{ width: '100%', marginTop: '16px' }}>Send my free question</button>
            </form>
          </div>
        </div>

        {/* Book Section - SECOND, with big "Book" word */}
        <div className="sec" id="book-astro">
          <div className="sec-h center" style={{ marginBottom: '48px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <span className="eyebrow" style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 800, color: 'var(--gold2)', letterSpacing: '0.1em', display: 'block', marginBottom: '16px', textAlign: 'center' }}>Book</span>
            <h2 style={{ fontSize: 'clamp(24px, 3.5vw, 36px)', fontWeight: 300, textAlign: 'center', margin: '0 0 12px 0', marginTop: '8px' }}>Choose your <em>time with the chart</em></h2>
          </div>
          <div className="glass" style={{ padding: '34px', maxWidth: '700px', margin: '0 auto' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '20px' }}>
              {[{ label: '15 min', price: '₹499', dur: 15 }, { label: '30 min', price: '₹999', dur: 30 }, { label: '60 min', price: '₹1,799', dur: 60 }].map((d) => (
                <div key={d.dur} className="glass" onClick={() => setDur(d.dur)} style={{ padding: '18px', textAlign: 'center', cursor: 'pointer', border: '1px solid ' + (dur === d.dur ? 'var(--gold)' : 'var(--line2)'), borderRadius: '16px', background: dur === d.dur ? 'rgba(217,183,92,0.15)' : 'rgba(5,6,12,.45)', transition: '.2s' }}>
                  <b style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '28px' }}>{d.label}</b>
                  <div style={{ color: 'var(--gold)', fontWeight: 600, marginTop: '6px' }}>{d.price}</div>
                </div>
              ))}
            </div>
            <div className="field" style={{ marginBottom: 0 }}>
              <label>Available slots (IST)</label>
              <select className="bslot" value={slot} onChange={(e) => setSlot(e.target.value)} style={{ padding: '13px 16px', borderRadius: '14px', border: '1px solid var(--line2)', background: 'rgba(5,6,12,.55)', color: '#fff', appearance: 'none' }}>
                <option style={{ background: 'rgba(5,6,12,.95)', color: '#fff' }} value="" disabled>Pick a slot</option>
                {['10:00', '10:30', '11:00', '11:30', '12:00', '15:00', '15:30', '16:00', '16:30', '17:00', '18:00', '18:30', '19:00'].map((s) => <option key={s} value={s} style={{ background: 'rgba(5,6,12,.95)', color: '#fff' }}>{s}</option>)}
              </select>
            </div>
            <div style={{ padding: '16px 18px', borderRadius: '14px', background: 'rgba(5,6,12,.5)', border: '1px solid var(--line2)', marginTop: '16px', fontSize: '14px', textAlign: 'center' }}>Astrology · {dur} min · {slot || 'pick a slot'} · <strong>₹{dur === 15 ? 499 : dur === 60 ? 1799 : 999}</strong></div>
            <button className="btn btn-gold" style={{ width: '100%', marginTop: '16px' }}>Pay and confirm booking</button>
          </div>
        </div>
      </Container>
    </section>
  );
}
