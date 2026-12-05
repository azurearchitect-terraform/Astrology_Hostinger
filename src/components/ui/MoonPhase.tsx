'use client';

import { useEffect, useState } from 'react';

const MOON_PHASES = [
  { name: 'New Moon', emoji: '🌑', description: 'A time for new beginnings and setting intentions' },
  { name: 'Waxing Crescent', emoji: '🌒', description: 'Growth, expansion, and early progress' },
  { name: 'First Quarter', emoji: '🌓', description: 'Action, momentum, and decision-making' },
  { name: 'Waxing Gibbous', emoji: '🌔', description: 'Refinement, focus, and preparation' },
  { name: 'Full Moon', emoji: '🌕', description: 'Clarity, culmination, and illumination' },
  { name: 'Waning Gibbous', emoji: '🌖', description: 'Gratitude, sharing, and release' },
  { name: 'Last Quarter', emoji: '🌗', description: 'Letting go, cleansing, and reflection' },
  { name: 'Waning Crescent', emoji: '🌘', description: 'Rest, surrender, and preparation for new' },
];

export function MoonPhase() {
  const [phaseIndex, setPhaseIndex] = useState(3);

  useEffect(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const day = now.getDate();
    const hour = now.getHours();

    const knownNewMoon = new Date(year, month, day).getTime();
    const synodicMonth = 29.530588861;
    const daysSince = Math.floor(
      (now.getTime() - new Date(2001, 0, 16, 9, 24, 0).getTime()) / (1000 * 60 * 60 * 24)
    );
    const phase = ((daysSince % synodicMonth) / synodicMonth) * 8;
    setPhaseIndex(Math.round(phase) % 8);
  }, []);

  const phase = MOON_PHASES[phaseIndex];

  return (
    <div className="moon-phase-wrapper" style={{ position: 'relative', width: 56, height: 56 }}>
      <div className="moon-phase"></div>
      <span className="phase-label" style={{
        position: 'absolute',
        bottom: -28,
        left: 50,
        transform: 'translateX(-50%)',
        fontSize: 11,
        color: '#d9b75c',
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        whiteSpace: 'nowrap',
      }}>
        {phase.name}
      </span>
    </div>
  );
}

export default MoonPhase;