'use client';

import { useState } from 'react';
import { Container } from '@/components/layout/Container';
import Link from 'next/link';

const TAROT_CARDS = [
  { name: 'The Fool', arcana: 'Major Arcana', number: 0, image: '🃏', upright: 'New beginnings, spontaneity, pure potential, trust.', reversed: 'Recklessness, risk-taking, hesitation, naivety.' },
  { name: 'The Magician', arcana: 'Major Arcana', number: 1, image: '🪄', upright: 'Manifestation, resourcefulness, power, inspired action.', reversed: 'Illusion, manipulation, wasted talent, blocked energy.' },
  { name: 'The High Priestess', arcana: 'Major Arcana', number: 2, image: '🌙', upright: 'Intuition, sacred knowledge, divine feminine, subconscious.', reversed: 'Secrets, disconnected intuition, superficiality.' },
  { name: 'The Empress', arcana: 'Major Arcana', number: 3, image: '👑', upright: 'Abundance, nurturing, fertility, nature, creative expression.', reversed: 'Creative block, dependence, smothering, emptiness.' },
  { name: 'The Emperor', arcana: 'Major Arcana', number: 4, image: '🏛️', upright: 'Authority, structure, control, father figure, solid foundation.', reversed: 'Tyranny, rigidity, coldness, lack of discipline.' },
  { name: 'The Lovers', arcana: 'Major Arcana', number: 6, image: '❤️', upright: 'Love, harmony, vital choices, alignment of values.', reversed: 'Disharmony, miscommunication, bad choices, values clash.' },
  { name: 'The Star', arcana: 'Major Arcana', number: 17, image: '✨', upright: 'Hope, faith, rejuvenation, inspiration, serenity.', reversed: 'Despair, discouragement, lack of faith, hopelessness.' },
  { name: 'The Sun', arcana: 'Major Arcana', number: 19, image: '☀️', upright: 'Joy, success, celebration, vitality, warmth, positivity.', reversed: 'Temporary depression, over-optimism, dimmed light.' },
  { name: 'Ace of Cups', arcana: 'Minor Arcana (Cups)', number: 1, image: '🏆', upright: 'New emotional beginning, overflowing love, compassion, intuition.', reversed: 'Blocked emotions, emotional vulnerability, sadness.' },
  { name: 'Three of Swords', arcana: 'Minor Arcana (Swords)', number: 3, image: '🗡️', upright: 'Heartbreak, emotional pain, sorrow, grief, healing truth.', reversed: 'Releasing pain, optimism, recovering from grief.' },
  { name: 'Wheel of Fortune', arcana: 'Major Arcana', number: 10, image: '🎡', upright: 'Good luck, karma, life cycles, destiny, turning point.', reversed: 'Bad luck, resistance to change, negative cycles.' },
  { name: 'Ace of Pentacles', arcana: 'Minor Arcana (Pentacles)', number: 1, image: '🪙', upright: 'New financial opportunity, prosperity, material stability.', reversed: 'Missed opportunity, financial instability, poor planning.' }
];

export default function TarotSpreadsPage() {
  const [spreadType, setSpreadType] = useState<'one' | 'three'>('three');
  const [drawnCards, setDrawnCards] = useState<any[]>([]);
  const [revealed, setRevealed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleDraw = () => {
    setLoading(true);
    setRevealed(false);
    setTimeout(() => {
      const shuffled = [...TAROT_CARDS].sort(() => 0.5 - Math.random());
      const count = spreadType === 'one' ? 1 : 3;
      const selected = shuffled.slice(0, count).map((card, idx) => ({
        ...card,
        position: spreadType === 'one' ? 'Daily Guidance' : idx === 0 ? 'Past / Foundation' : idx === 1 ? 'Present / Current Energy' : 'Future / Potential Outcome',
        isReversed: Math.random() > 0.8
      }));
      setDrawnCards(selected);
      setLoading(false);
      setRevealed(true);
    }, 600);
  };

  return (
    <div style={{ minHeight: '100vh', paddingBottom: '80px' }}>
      <Container>
        <div style={{ padding: '40px 0 20px' }}>
          <Link href="/tarot" style={{ color: 'var(--gold)', fontSize: '14px', textDecoration: 'none' }}>
            ← Back to Tarot Sanctuary
          </Link>
          <span className="eyebrow" style={{ marginTop: '16px', display: 'block' }}>Interactive Tarot Spreads</span>
          <h1>Draw Your Insight & Guidance</h1>
          <p className="lead">Choose between a One-Card Daily Guidance or a Three-Card Past, Present, and Future Spread.</p>
        </div>

        <div className="glass" style={{ padding: '36px', maxWidth: '900px', margin: '20px auto', borderRadius: '24px', textAlign: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginBottom: '28px' }}>
            <button
              onClick={() => { setSpreadType('one'); setDrawnCards([]); setRevealed(false); }}
              className="btn"
              style={{
                padding: '12px 24px',
                borderRadius: '14px',
                border: '1px solid ' + (spreadType === 'one' ? 'var(--gold)' : 'var(--line2)'),
                background: spreadType === 'one' ? 'rgba(217,183,92,0.15)' : 'rgba(5,6,12,.4)',
                color: spreadType === 'one' ? 'var(--gold)' : '#fff',
                fontWeight: 600
              }}
            >
              One-Card Spread (Daily Guidance)
            </button>
            <button
              onClick={() => { setSpreadType('three'); setDrawnCards([]); setRevealed(false); }}
              className="btn"
              style={{
                padding: '12px 24px',
                borderRadius: '14px',
                border: '1px solid ' + (spreadType === 'three' ? 'var(--gold)' : 'var(--line2)'),
                background: spreadType === 'three' ? 'rgba(217,183,92,0.15)' : 'rgba(5,6,12,.4)',
                color: spreadType === 'three' ? 'var(--gold)' : '#fff',
                fontWeight: 600
              }}
            >
              Three-Card Spread (Past, Present, Future)
            </button>
          </div>

          <button
            onClick={handleDraw}
            disabled={loading}
            className="btn btn-gold"
            style={{ padding: '16px 36px', fontSize: '16px', marginBottom: '32px' }}
          >
            {loading ? 'Shuffling Deck & Drawing Cards...' : `Draw ${spreadType === 'one' ? '1 Card' : '3 Cards'}`}
          </button>

          {drawnCards.length > 0 && (
            <div style={{ animation: 'fadeIn 0.5s ease' }}>
              <div style={{ display: 'grid', gridTemplateColumns: spreadType === 'one' ? '1fr' : 'repeat(3, 1fr)', gap: '20px', marginBottom: '32px' }}>
                {drawnCards.map((card, idx) => (
                  <div key={idx} className="glass" style={{ padding: '24px', borderRadius: '20px', textAlign: 'left', border: '1px solid var(--line2)' }}>
                    <div style={{ fontSize: '12px', color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '.1em', marginBottom: '8px' }}>
                      {card.position}
                    </div>
                    <div style={{ fontSize: '48px', textAlign: 'center', margin: '16px 0' }}>{card.image}</div>
                    <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '22px', fontWeight: 600, color: '#fff', textAlign: 'center', marginBottom: '4px' }}>
                      {card.name} {card.isReversed ? '(Reversed)' : ''}
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--muted)', textAlign: 'center', marginBottom: '16px' }}>{card.arcana}</div>
                    <div style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.6 }}>
                      <strong>Interpretation:</strong> {card.isReversed ? card.reversed : card.upright}
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ fontSize: '13px', color: 'var(--muted)', fontStyle: 'italic' }}>
                Tarot readings offer intuitive reflection and perspective. Trust your own inner wisdom above all.
              </div>
            </div>
          )}
        </div>
      </Container>
    </div>
  );
}
