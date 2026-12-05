'use client';

import { useEffect, useRef } from 'react';

const ZODIAC_SIGNS = [
  { name: 'Aries', rashi: 'मेष', glyph: '♈', angle: 0, illustration: 'ram' },
  { name: 'Taurus', rashi: 'वृषभ', glyph: '♉', angle: 30, illustration: 'bull' },
  { name: 'Gemini', rashi: 'मिथुन', glyph: '♊', angle: 60, illustration: 'twins' },
  { name: 'Cancer', rashi: 'कर्क', glyph: '♋', angle: 90, illustration: 'crab' },
  { name: 'Leo', rashi: 'सिंह', glyph: '♌', angle: 120, illustration: 'lion' },
  { name: 'Virgo', rashi: 'कन्या', glyph: '♍', angle: 150, illustration: 'maiden' },
  { name: 'Libra', rashi: 'तुला', glyph: '♎', angle: 180, illustration: 'scales' },
  { name: 'Scorpio', rashi: 'वृश्चिक', glyph: '♏', angle: 210, illustration: 'scorpion' },
  { name: 'Sagittarius', rashi: 'धनु', glyph: '♐', angle: 240, illustration: 'archer' },
  { name: 'Capricorn', rashi: 'मकर', glyph: '♑', angle: 270, illustration: 'goat' },
  { name: 'Aquarius', rashi: 'कुम्भ', glyph: '♒', angle: 300, illustration: 'water-bearer' },
  { name: 'Pisces', rashi: 'मीन', glyph: '♓', angle: 330, illustration: 'fish' },
];

// Simplified zodiac sign illustrations as SVG path groups
const ZODIAC_ILLUSTRATIONS: Record<string, React.ReactNode> = {
  ram: (
    <g fill="none" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M-4 4 Q-8 0 -4 -4 Q0 -6 4 -4 Q8 0 4 4" />
      <path d="M-4 4 Q-2 8 0 10 Q2 8 4 4" />
      <path d="M-6 0 Q-4 -4 0 -6 Q4 -4 6 0" />
      <circle cx={-3} cy={-3} r={1.5} fill="var(--gold)" />
      <circle cx={3} cy={-3} r={1.5} fill="var(--gold)" />
    </g>
  ),
  bull: (
    <g fill="none" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx={0} cy={-2} rx={6} ry={5} />
      <path d="M-5 -2 Q-7 2 -5 6" />
      <path d="M5 -2 Q7 2 5 6" />
      <path d="M-3 -6 Q0 -8 3 -6" />
      <circle cx={-2} cy={-4} r={1} fill="var(--gold)" />
      <circle cx={2} cy={-4} r={1} fill="var(--gold)" />
    </g>
  ),
  twins: (
    <g fill="none" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M-4 -6 Q-4 -2 -4 2 Q-4 6 -2 8" />
      <path d="M4 -6 Q4 -2 4 2 Q4 6 2 8" />
      <path d="M-4 2 Q-2 4 0 4 Q2 4 4 2" />
      <circle cx={-4} cy={-4} r={1.5} fill="var(--gold)" />
      <circle cx={4} cy={-4} r={1.5} fill="var(--gold)" />
    </g>
  ),
  crab: (
    <g fill="none" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx={0} cy={0} r={5} />
      <path d="M-5 -2 Q-8 0 -5 2" />
      <path d="M5 -2 Q8 0 5 2" />
      <path d="M-4 -4 Q-6 -6 -4 -8" />
      <path d="M4 -4 Q6 -6 4 -8" />
      <path d="M-3 4 Q-3 7 -1 9" />
      <path d="M3 4 Q3 7 1 9" />
    </g>
  ),
  lion: (
    <g fill="none" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx={0} cy={0} r={5} />
      <path d="M-5 -5 Q-7 0 -5 5" />
      <path d="M5 -5 Q7 0 5 5" />
      <path d="M-6 -2 Q-8 -6 -4 -6" />
      <path d="M6 -2 Q8 -6 4 -6" />
      <path d="M-3 -2 Q-2 -6 2 -6 Q6 -2 5 2" />
      <circle cx={-2} cy={-2} r={1} fill="var(--gold)" />
      <circle cx={2} cy={-2} r={1} fill="var(--gold)" />
    </g>
  ),
  maiden: (
    <g fill="none" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M0 -6 Q-4 -2 -4 2 Q-4 6 0 8 Q4 6 4 2 Q4 -2 0 -6" />
      <path d="M-3 2 Q-1 4 1 4 Q3 2" />
      <path d="M-2 -2 Q0 -4 2 -2" />
      <circle cx={-2} cy={-4} r={1} fill="var(--gold)" />
      <circle cx={2} cy={-4} r={1} fill="var(--gold)" />
    </g>
  ),
  scales: (
    <g fill="none" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M0 -6 Q0 0 0 6" />
      <path d="M-6 0 Q-6 -3 -4 -3 L-4 -6" />
      <path d="M6 0 Q6 -3 4 -3 L4 -6" />
      <path d="M-5 3 Q-5 6 -2 7 Q1 6 1 3" />
      <path d="M5 3 Q5 6 2 7 Q-1 6 -1 3" />
    </g>
  ),
  scorpion: (
    <g fill="none" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M-4 -2 Q-6 0 -4 2 Q-2 4 0 4 Q2 4 4 2 Q6 0 4 -2" />
      <path d="M0 4 Q0 8 4 10 Q6 8 6 4" />
      <path d="M-2 0 Q-4 2 -2 4" />
      <path d="M2 0 Q4 2 2 4" />
      <circle cx={0} cy={0} r={1} fill="var(--gold)" />
    </g>
  ),
  archer: (
    <g fill="none" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M-5 0 Q-3 -4 0 -5 Q3 -4 5 0" />
      <path d="M0 -5 Q-2 -2 -4 0 Q-2 2 0 5" />
      <path d="M-2 -1 L2 1" />
      <path d="M-1 2 L1 -2" />
      <circle cx={0} cy={0} r={1} fill="var(--gold)" />
    </g>
  ),
  goat: (
    <g fill="none" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M-4 -4 Q-6 -2 -6 2 Q-4 6 -2 6 Q0 4 2 6 Q4 6 6 2 Q6 -2 4 -4" />
      <path d="M-3 -6 Q-1 -8 1 -6" />
      <path d="M-5 0 Q-7 2 -5 4" />
      <path d="M5 0 Q7 2 5 4" />
      <circle cx={-2} cy={-2} r={1} fill="var(--gold)" />
      <circle cx={2} cy={-2} r={1} fill="var(--gold)" />
    </g>
  ),
  'water-bearer': (
    <g fill="none" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M-4 -6 Q-2 -4 0 -2 Q2 -4 4 -6" />
      <path d="M0 -2 Q-2 0 0 2 Q2 0 0 -2" />
      <path d="M-3 2 Q-2 5 0 6 Q2 5 3 2" />
      <path d="M-1 6 Q0 8 1 6" />
      <circle cx={-2} cy={-4} r={1} fill="var(--gold)" />
      <circle cx={2} cy={-4} r={1} fill="var(--gold)" />
    </g>
  ),
  fish: (
    <g fill="none" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M-5 0 Q-7 -4 -5 -8 Q-3 -8 -1 -6 Q1 -6 3 -8 Q5 -8 7 -4 Q5 0 5 8 Q3 8 1 6 Q-1 6 -3 8 Q-5 8 -5 0" />
      <path d="M0 0 Q-2 4 0 8 Q2 4 0 0" />
      <circle cx={-3} cy={-2} r={1} fill="var(--gold)" />
      <circle cx={3} cy={2} r={1} fill="var(--gold)" />
    </g>
  ),
};

export function ZodiacWheel({ size = 300, duration = 60 }: { size?: number; duration?: number }) {
  const wheelRef = useRef<HTMLDivElement>(null);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mql.matches;

    const handleChange = () => {
      reducedMotionRef.current = mql.matches;
    };

    mql.addEventListener('change', handleChange);
    return () => mql.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (wheelRef.current && !reducedMotionRef.current) {
      const wheel = wheelRef.current;
      wheel.style.animationDuration = `${duration}s`;
    }
  }, [duration]);

  const radius = size / 2;
  const outerRingRadius = radius - 14;
  const nameRadius = radius - 28;
  const glyphRadius = radius - 85;
  const illustrationRadius = radius - 110;

  return (
    <div
      ref={wheelRef}
      className="zodiac-wheel"
      style={{
        width: size,
        height: size,
        position: 'relative',
        animation: reducedMotionRef.current ? 'none' : `rotate-${duration}s linear infinite`,
      }}
    >
      <svg width={size} height={size} style={{ display: 'block', position: 'absolute', top: 0, left: 0 }}>
        <defs>
          <filter id="goldGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="sunGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f3dc9a" />
            <stop offset="60%" stopColor="#d9b75c" />
            <stop offset="100%" stopColor="#b8923a" />
          </radialGradient>
        </defs>

        {/* Outer boundary circle */}
        <circle
          cx={radius}
          cy={radius}
          r={outerRingRadius}
          fill="none"
          stroke="rgba(255, 255, 255, 0.08)"
          strokeWidth="1.5"
        />

        {/* Inner boundary circle */}
        <circle
          cx={radius}
          cy={radius}
          r={glyphRadius + 18}
          fill="none"
          stroke="rgba(255, 255, 255, 0.05)"
          strokeWidth="1"
        />

        {/* Center circle */}
        <circle
          cx={radius}
          cy={radius}
          r={illustrationRadius - 45}
          fill="none"
          stroke="rgba(255, 255, 255, 0.06)"
          strokeWidth="1"
        />

        {/* 12 segments */}
        {ZODIAC_SIGNS.map((sign) => {
          const rad = (sign.angle * Math.PI) / 180;

          // Sign name position (outer edge)
          const nameX = radius + nameRadius * Math.sin(rad);
          const nameY = radius - nameRadius * Math.cos(rad);
          const nameRotation = sign.angle - 90;

          // Glyph position (inner ring)
          const glyphX = radius + glyphRadius * Math.sin(rad);
          const glyphY = radius - glyphRadius * Math.cos(rad);

          // Illustration position
          const illusX = radius + illustrationRadius * Math.sin(rad);
          const illusY = radius - illustrationRadius * Math.cos(rad);

          // Radial divider line
          const dividerX2 = radius + (outerRingRadius - 10) * Math.sin(rad);
          const dividerY2 = radius - (outerRingRadius - 10) * Math.cos(rad);

          return (
            <g key={sign.name}>
              {/* Radial divider line */}
              <line
                x1={radius}
                y1={radius}
                x2={dividerX2}
                y2={dividerY2}
                stroke="rgba(255, 255, 255, 0.1)"
                strokeWidth="1"
              />

              {/* Sign illustration (rotated with segment, counter-rotated to stay upright) */}
              <g
                transform={`rotate(${sign.angle}, ${radius}, ${radius}) translate(${illusX}, ${illusY}) rotate(${-sign.angle})`}
              >
                {ZODIAC_ILLUSTRATIONS[sign.illustration]}
              </g>

              {/* Zodiac glyph (counter-rotated to stay upright) */}
              <text
                x={glyphX}
                y={glyphY}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="var(--gold)"
                fontSize="18"
                fontFamily="serif"
                style={{ filter: 'url(#goldGlow)', pointerEvents: 'none' }}
                transform={`rotate(${-sign.angle}, ${glyphX}, ${glyphY})`}
              >
                {sign.glyph}
              </text>

              {/* Sign name around outer edge (rotated to follow circle, counter-rotated to stay readable) */}
              <text
                x={nameX}
                y={nameY}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#e9ecf5"
                fontSize="13"
                letterSpacing="0.08em"
                fontFamily="Manrope, sans-serif"
                fontWeight="600"
                style={{ pointerEvents: 'none', opacity: 0.9 }}
                transform={`rotate(${nameRotation}, ${nameX}, ${nameY})`}
              >
                {sign.name}
              </text>
            </g>
          );
        })}

        {/* Center Sun */}
        <g filter="url(#goldGlow)">
          {/* Sun rays */}
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const x1 = radius + 14 * Math.sin(angle);
            const y1 = radius - 14 * Math.cos(angle);
            const x2 = radius + 30 * Math.sin(angle);
            const y2 = radius - 30 * Math.cos(angle);
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="url(#sunGradient)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            );
          })}
          {/* Sun face circle */}
          <circle
            cx={radius}
            cy={radius}
            r={16}
            fill="url(#sunGradient)"
            stroke="var(--gold)"
            strokeWidth="1.5"
          />
          {/* Simple face */}
          <path
            d="M-2 -1 Q0 -3 2 -1 M-1 1 Q0 2 1 1 M-1.5 0.5 L-1.5 0.5 M1.5 0.5 L1.5 0.5"
            stroke="rgba(5, 6, 12, 0.6)"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
            transform={`translate(${radius - 1}, ${radius - 1})`}
          />
        </g>
      </svg>
    </div>
  );
}

export default ZodiacWheel;
