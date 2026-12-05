'use client';

import { useState } from 'react';
import { getIcon, majorArcanaIcons } from './TarotIcons';
import { TAROT_CONTENT } from '@/lib/utils';

interface MajorArcanaCardProps {
  card: typeof TAROT_CONTENT.majorArcana[0];
}

// Element color mapping
const elementColors: Record<string, string> = {
  Fire: '#ff6b35',
  Water: '#35a8ff',
  Air: '#ffd935',
  Earth: '#8fd642',
};

const zodiacGlyphs: Record<string, string> = {
  Aries: '♈', Taurus: '♉', Gemini: '♊', Cancer: '♋',
  Leo: '♌', Virgo: '♍', Libra: '♎', Scorpio: '♏',
  Sagittarius: '♐', Capricorn: '♑', Aquarius: '♒', Pisces: '♓',
  Uranus: '♅', Neptune: '♆', Pluto: '♇', Sun: '☉', Moon: '☽',
  Mercury: '☿', Venus: '♀', Mars: '♂', Jupiter: '♃', Saturn: '♄',
};

export function MajorArcanaCard({ card }: MajorArcanaCardProps) {
  const [expanded, setExpanded] = useState(false);
  const elementColor = elementColors[card.element] || '#d9b75c';
  const zodiacGlyph = zodiacGlyphs[card.zodiac] || card.zodiac;

  return (
    <div
      className="glass"
      style={{
        padding: '20px',
        borderRadius: '20px',
        border: `1px solid ${expanded ? elementColor : 'var(--line)'}`,
        background: expanded
          ? `linear-gradient(150deg, ${elementColor}20, rgba(255,255,255,0.02) 60%)`
          : 'linear-gradient(150deg, rgba(26, 63, 207, 0.12), rgba(255, 255, 255, 0.02) 60%)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        transition: 'all 0.3s ease',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        position: 'relative',
        overflow: 'hidden',
      }}
      onClick={() => setExpanded(!expanded)}
    >
      {/* Card number and name - always visible */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: `linear-gradient(135deg, ${elementColor}30, ${elementColor}10)`,
            border: `1px solid ${elementColor}50`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '14px',
            fontWeight: 600,
            color: elementColor,
            fontFamily: 'Cormorant Garamond, serif',
            flexShrink: 0,
          }}
        >
          {card.number}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h4 style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: '16px',
            fontWeight: 500,
            color: '#fff',
            margin: '0 0 4px',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}>
            {card.name}
          </h4>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '11px',
            color: '#9aa3bd',
          }}>
            <span
              style={{
                padding: '2px 8px',
                borderRadius: '10px',
                background: `${elementColor}20`,
                color: elementColor,
                fontWeight: 500,
                textTransform: 'capitalize',
              }}
            >
              {card.element}
            </span>
            <span style={{ color: elementColor, fontSize: '14px' }}>{zodiacGlyph}</span>
            <span>{card.zodiac}</span>
          </div>
        </div>
        <span style={{
          fontSize: '18px',
          color: elementColor,
          transition: 'transform 0.3s ease',
          transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
        }}>▼</span>
      </div>

      {/* Expanded content */}
      <div
        style={{
          maxHeight: expanded ? '500px' : '0',
          opacity: expanded ? 1 : 0,
          overflow: 'hidden',
          transition: 'all 0.4s ease',
          paddingTop: expanded ? '8px' : '0',
          borderTop: expanded ? `1px solid ${elementColor}30` : 'none',
          marginTop: expanded ? '8px' : '0',
        }}
      >
        {/* Keywords */}
        <div style={{ fontSize: '12px', color: '#9aa3bd', lineHeight: 1.6 }}>
          <span style={{ color: '#fff', fontWeight: 500 }}>Keywords:</span> {card.keywords}
        </div>

        {/* Meaning */}
        <div style={{ fontSize: '13px', color: '#c4cbd5', lineHeight: 1.7, marginTop: '12px', paddingTop: '12px', borderTop: `1px solid ${elementColor}20` }}>
          {card.meaning}
        </div>

        {/* Visual icon */}
        <div
          style={{
            marginTop: '16px',
            padding: '16px',
            background: `rgba(255,255,255,0.02)`,
            borderRadius: '12px',
            border: `1px solid ${elementColor}20`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            dangerouslySetInnerHTML={{ __html: majorArcanaIcons[card.number] }}
            style={{
              width: '100%',
              maxWidth: '120px',
              height: 'auto',
              maxHeight: '160px',
              color: elementColor,
            }}
          />
        </div>

        {/* Reversed meaning hint */}
        <div style={{
          marginTop: '12px',
          padding: '10px 12px',
          background: `rgba(255, 143, 163, 0.1)`,
          border: '1px solid rgba(255, 143, 163, 0.2)',
          borderRadius: '10px',
          fontSize: '12px',
          color: '#ff8fa3',
          lineHeight: 1.6,
        }}>
          <span style={{ fontWeight: 500 }}>Reversed:</span> Blocked or internalized {card.keywords.split(',')[0].toLowerCase()}. Resistance to the lesson. Delayed manifestation.
        </div>
      </div>
    </div>
  );
}

// Grid component for all Major Arcana
export function MajorArcanaGrid() {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
      gap: '16px',
      maxWidth: '1200px',
      margin: '0 auto',
    }}>
      {TAROT_CONTENT.majorArcana.map((card) => (
        <MajorArcanaCard key={card.number} card={card} />
      ))}
    </div>
  );
}