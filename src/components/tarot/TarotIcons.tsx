'use client';

// ============================================================
// TAROT ICONS - Custom SVG Illustrations
// ============================================================

// Major Arcana Symbols (simplified iconic representations)
export const majorArcanaIcons: Record<number, string> = {
  0: `<svg viewBox="0 0 100 160" fill="none" stroke="currentColor" stroke-width="1.5">
    <!-- The Fool - Cliff edge with figure stepping off -->
    <path d="M20 140 L20 120 Q20 100 40 100 L80 100 Q100 100 100 120 L100 140" stroke-width="2"/>
    <circle cx="60" cy="60" r="20" stroke-width="1.5"/>
    <path d="M60 40 L60 20" stroke-width="1.5"/>
    <path d="M50 30 L70 30" stroke-width="1.5"/>
    <path d="M45 80 Q60 100 75 80" stroke-width="1.5" fill="none"/>
    <ellipse cx="60" cy="130" rx="35" ry="8" stroke-width="1" opacity="0.3"/>
  </svg>`,
  1: `<svg viewBox="0 0 100 160" fill="none" stroke="currentColor" stroke-width="1.5">
    <!-- The Magician - Table with tools, infinity symbol -->
    <ellipse cx="50" cy="130" rx="35" ry="8" stroke-width="1.5"/>
    <path d="M20 130 L20 80 Q20 60 40 60 L60 60 Q80 60 80 80 L80 130" stroke-width="2"/>
    <path d="M50 30 L50 60" stroke-width="1.5"/>
    <circle cx="50" cy="30" r="10" stroke-width="1.5"/>
    <path d="M50 30 Q40 20 30 30 Q40 40 50 30" stroke-width="1" opacity="0.6"/>
    <path d="M50 30 Q60 20 70 30 Q60 40 50 30" stroke-width="1" opacity="0.6"/>
    <!-- Tools on table -->
    <path d="M30 90 L30 110" stroke-width="1.5"/> <!-- Wand -->
    <path d="M40 95 L40 115" stroke-width="1.5"/> <!-- Cup -->
    <ellipse cx="50" cy="100" rx="8" ry="4" stroke-width="1.5"/> <!-- Coin -->
    <path d="M65 90 L75 110" stroke-width="1.5"/> <!-- Sword -->
  </svg>`,
  2: `<svg viewBox="0 0 100 160" fill="none" stroke="currentColor" stroke-width="1.5">
    <!-- The High Priestess - Veil between pillars -->
    <path d="M20 140 L20 30 Q20 15 35 15 L65 15 Q80 15 80 30 L80 140" stroke-width="2"/>
    <line x1="35" y1="30" x2="35" y2="120" stroke-width="2"/>
    <line x1="65" y1="30" x2="65" y2="120" stroke-width="2"/>
    <path d="M35 50 Q50 40 65 50 Q50 60 35 50" stroke-width="1.5" opacity="0.5" fill="none"/> <!-- Veil -->
    <path d="M35 70 Q50 60 65 70 Q50 80 35 70" stroke-width="1.5" opacity="0.5" fill="none"/>
    <path d="M35 90 Q50 80 65 90 Q50 100 35 90" stroke-width="1.5" opacity="0.5" fill="none"/>
    <circle cx="50" cy="35" r="6" stroke-width="1.5"/> <!-- Crown -->
    <ellipse cx="50" cy="130" rx="25" ry="6" stroke-width="1" opacity="0.3"/>
  </svg>`,
  3: `<svg viewBox="0 0 100 160" fill="none" stroke="currentColor" stroke-width="1.5">
    <!-- The Empress - Crown, Venus symbol, wheat -->
    <circle cx="50" cy="40" r="15" stroke-width="1.5"/>
    <path d="M50 55 L50 85" stroke-width="1.5"/>
    <ellipse cx="50" cy="55" rx="12" ry="8" stroke-width="1.5"/>
    <path d="M35 85 Q30 75 35 70" stroke-width="1.5"/>
    <path d="M65 85 Q70 75 65 70" stroke-width="1.5"/>
    <path d="M30 110 Q25 100 30 95" stroke-width="1.5"/> <!-- Wheat -->
    <path d="M40 110 Q35 100 40 95" stroke-width="1.5"/>
    <path d="M50 110 Q45 100 50 95" stroke-width="1.5"/>
    <path d="M60 110 Q55 100 60 95" stroke-width="1.5"/>
    <path d="M70 110 Q65 100 70 95" stroke-width="1.5"/>
    <ellipse cx="50" cy="130" rx="25" ry="6" stroke-width="1" opacity="0.3"/>
  </svg>`,
  4: `<svg viewBox="0 0 100 160" fill="none" stroke="currentColor" stroke-width="1.5">
    <!-- The Emperor - Throne, ram heads, scepter -->
    <path d="M20 140 L20 90 Q20 70 35 70 L65 70 Q80 70 80 90 L80 140" stroke-width="2"/>
    <path d="M25 90 L25 60" stroke-width="1.5"/> <!-- Left pillar -->
    <path d="M75 90 L75 60" stroke-width="1.5"/> <!-- Right pillar -->
    <ellipse cx="50" cy="55" rx="15" ry="8" stroke-width="1.5"/> <!-- Seat -->
    <!-- Ram horns on throne -->
    <path d="M25 60 Q20 50 25 45 Q30 50 25 60" stroke-width="1.5"/>
    <path d="M75 60 Q80 50 75 45 Q70 50 75 60" stroke-width="1.5"/>
    <path d="M50 55 L50 25" stroke-width="2"/> <!-- Scepter -->
    <path d="M45 25 L55 25 L50 15 Z" stroke-width="1.5" fill="none"/> <!-- Orb -->
    <ellipse cx="50" cy="130" rx="25" ry="6" stroke-width="1" opacity="0.3"/>
  </svg>`,
  5: `<svg viewBox="0 0 100 160" fill="none" stroke="currentColor" stroke-width="1.5">
    <!-- The Hierophant - Triple cross, keys, pillars -->
    <path d="M50 25 L50 55" stroke-width="2"/>
    <path d="M35 35 L65 35" stroke-width="1.5"/>
    <path d="M30 45 L70 45" stroke-width="1.5"/>
    <path d="M25 55 L75 55" stroke-width="1.5"/>
    <!-- Keys crossed -->
    <path d="M30 70 Q25 80 30 95 L30 105 Q30 110 35 110 L40 110 L40 95 Q40 85 35 80 Q35 75 30 70" stroke-width="1.5"/>
    <path d="M70 70 Q75 80 70 95 L70 105 Q70 110 65 110 L60 110 L60 95 Q60 85 65 80 Q65 75 70 70" stroke-width="1.5"/>
    <ellipse cx="50" cy="130" rx="25" ry="6" stroke-width="1" opacity="0.3"/>
  </svg>`,
  6: `<svg viewBox="0 0 100 160" fill="none" stroke="currentColor" stroke-width="1.5">
    <!-- The Lovers - Two figures, angel above, tree -->
    <circle cx="30" cy="50" r="12" stroke-width="1.5"/> <!-- Left figure head -->
    <path d="M30 62 L30 90" stroke-width="1.5"/>
    <path d="M20 70 L40 70" stroke-width="1.5"/>
    <circle cx="70" cy="50" r="12" stroke-width="1.5"/> <!-- Right figure head -->
    <path d="M70 62 L70 90" stroke-width="1.5"/>
    <path d="M60 70 L80 70" stroke-width="1.5"/>
    <!-- Angel -->
    <circle cx="50" cy="25" r="8" stroke-width="1.5"/>
    <path d="M50 33 L50 45" stroke-width="1.5"/>
    <path d="M35 35 Q40 30 50 35 Q60 30 65 35" stroke-width="1.5" fill="none"/> <!-- Wings -->
    <!-- Tree with serpent -->
    <path d="M15 120 Q15 100 25 90" stroke-width="2"/>
    <path d="M85 120 Q85 100 75 90" stroke-width="2"/>
    <path d="M25 90 Q50 60 75 90" stroke-width="1.5" stroke-dasharray="3 3"/>
    <ellipse cx="50" cy="130" rx="25" ry="6" stroke-width="1" opacity="0.3"/>
  </svg>`,
  7: `<svg viewBox="0 0 100 160" fill="none" stroke="currentColor" stroke-width="1.5">
    <!-- The Chariot - Canopy, wheels, sphinxes -->
    <path d="M20 100 L20 80 Q20 60 40 60 L60 60 Q80 60 80 80 L80 100" stroke-width="2"/>
    <path d="M25 80 L25 65" stroke-width="1.5"/> <!-- Left support -->
    <path d="M75 80 L75 65" stroke-width="1.5"/> <!-- Right support -->
    <circle cx="30" cy="105" r="12" stroke-width="1.5"/> <!-- Left wheel -->
    <circle cx="70" cy="105" r="12" stroke-width="1.5"/> <!-- Right wheel -->
    <circle cx="30" cy="105" r="6" stroke-width="1" opacity="0.5"/> <!-- Hub -->
    <circle cx="70" cy="105" r="6" stroke-width="1" opacity="0.5"/>
    <!-- Sphinxes -->
    <path d="M10 100 Q5 95 10 90 Q15 95 10 100" stroke-width="1.5"/>
    <path d="M90 100 Q95 95 90 90 Q85 95 90 100" stroke-width="1.5"/>
    <ellipse cx="50" cy="130" rx="25" ry="6" stroke-width="1" opacity="0.3"/>
  </svg>`,
  8: `<svg viewBox="0 0 100 160" fill="none" stroke="currentColor" stroke-width="1.5">
    <!-- Strength - Woman and lion, infinity -->
    <circle cx="35" cy="50" r="10" stroke-width="1.5"/> <!-- Woman head -->
    <path d="M35 60 L35 85" stroke-width="1.5"/>
    <path d="M25 70 L45 70" stroke-width="1.5"/>
    <path d="M25 85 L35 110 L45 85" stroke-width="1.5"/> <!-- Legs -->
    <!-- Lion -->
    <ellipse cx="65" cy="60" rx="18" ry="12" stroke-width="1.5"/>
    <circle cx="75" cy="55" r="8" stroke-width="1.5"/> <!-- Head -->
    <path d="M65 55 Q60 50 65 45 Q70 50 65 55" stroke-width="1.5" fill="none" opacity="0.5"/> <!-- Mane -->
    <path d="M35 70 L65 65" stroke-width="1.5" opacity="0.7"/> <!-- Hand on lion -->
    <!-- Infinity -->
    <path d="M50 110 Q40 100 50 90 Q60 100 50 110 Q60 120 50 130 Q40 120 50 110" stroke-width="1" opacity="0.6" fill="none"/>
    <ellipse cx="50" cy="130" rx="25" ry="6" stroke-width="1" opacity="0.3"/>
  </svg>`,
  9: `<svg viewBox="0 0 100 160" fill="none" stroke="currentColor" stroke-width="1.5">
    <!-- The Hermit - Lantern, staff, mountain -->
    <circle cx="50" cy="40" r="10" stroke-width="1.5"/> <!-- Hood -->
    <path d="M50 50 L50 85" stroke-width="1.5"/> <!-- Body -->
    <path d="M40 65 L60 65" stroke-width="1.5"/> <!-- Arms -->
    <path d="M40 85 L50 110 L60 85" stroke-width="1.5"/> <!-- Legs/robe -->
    <!-- Lantern -->
    <path d="M60 55 L75 55 L75 75 L60 75 Z" stroke-width="1.5"/>
    <circle cx="67.5" cy="65" r="6" stroke-width="1.5" fill="currentColor" opacity="0.3"/> <!-- Light -->
    <path d="M67.5 55 L67.5 45" stroke-width="1.5"/>
    <!-- Staff -->
    <path d="M30 85 L25 120" stroke-width="2"/>
    <!-- Mountain peaks -->
    <path d="M10 140 L25 100 L40 130" stroke-width="1" opacity="0.4"/>
    <path d="M40 130 L55 90 L70 125" stroke-width="1" opacity="0.4"/>
    <path d="M70 125 L85 85 L90 140" stroke-width="1" opacity="0.4"/>
    <ellipse cx="50" cy="130" rx="25" ry="6" stroke-width="1" opacity="0.3"/>
  </svg>`,
  10: `<svg viewBox="0 0 100 160" fill="none" stroke="currentColor" stroke-width="1.5">
    <!-- Wheel of Fortune - Wheel, sphinx, Anubis, snake -->
    <circle cx="50" cy="70" r="40" stroke-width="2"/>
    <circle cx="50" cy="70" r="15" stroke-width="1.5"/>
    <line x1="50" y1="30" x2="50" y2="110" stroke-width="1.5"/>
    <line x1="10" y1="70" x2="90" y2="70" stroke-width="1.5"/>
    <line x1="20" y1="40" x2="80" y2="100" stroke-width="1.5"/>
    <line x1="80" y1="40" x2="20" y2="100" stroke-width="1.5"/>
    <!-- Hebrew letters T-A-R-O -->
    <text x="50" y="45" text-anchor="middle" font-size="10" fill="currentColor">T</text>
    <text x="50" y="95" text-anchor="middle" font-size="10" fill="currentColor">R</text>
    <text x="25" y="72" text-anchor="middle" font-size="10" fill="currentColor">A</text>
    <text x="75" y="72" text-anchor="middle" font-size="10" fill="currentColor">O</text>
    <!-- Figures on wheel -->
    <path d="M50 30 Q45 40 50 50" stroke-width="1.5"/> <!-- Sphinx top -->
    <path d="M50 110 Q55 100 50 90" stroke-width="1.5"/> <!-- Anubis bottom -->
    <path d="M90 70 Q95 60 90 50" stroke-width="1.5"/> <!-- Snake right -->
    <ellipse cx="50" cy="130" rx="25" ry="6" stroke-width="1" opacity="0.3"/>
  </svg>`,
  11: `<svg viewBox="0 0 100 160" fill="none" stroke="currentColor" stroke-width="1.5">
    <!-- Justice - Scales, sword, pillars -->
    <path d="M50 25 L50 55" stroke-width="2"/> <!-- Sword -->
    <path d="M40 35 L60 35" stroke-width="2"/> <!-- Crossguard -->
    <path d="M50 55 Q50 65 45 75 L45 120" stroke-width="1.5"/> <!-- Left scale chain -->
    <path d="M50 55 Q50 65 55 75 L55 120" stroke-width="1.5"/> <!-- Right scale chain -->
    <ellipse cx="35" cy="120" rx="15" ry="6" stroke-width="1.5"/> <!-- Left pan -->
    <ellipse cx="65" cy="120" rx="15" ry="6" stroke-width="1.5"/> <!-- Right pan -->
    <!-- Pillars -->
    <line x1="20" y1="140" x2="20" y2="60" stroke-width="2"/>
    <line x1="80" y1="140" x2="80" y2="60" stroke-width="2"/>
    <path d="M20 60 Q20 45 35 45 L65 45 Q80 45 80 60" stroke-width="2" fill="none"/> <!-- Arch -->
    <ellipse cx="50" cy="130" rx="25" ry="6" stroke-width="1" opacity="0.3"/>
  </svg>`,
  12: `<svg viewBox="0 0 100 160" fill="none" stroke="currentColor" stroke-width="1.5">
    <!-- The Hanged Man - Inverted figure, tree, halo -->
    <path d="M30 30 L30 80 Q30 100 50 100 L70 100 Q90 100 90 80 L90 30" stroke-width="1.5" opacity="0.3"/> <!-- Tree frame -->
    <path d="M50 30 L50 100" stroke-width="2"/> <!-- Tree trunk -->
    <!-- Inverted figure -->
    <circle cx="50" cy="110" r="10" stroke-width="1.5"/> <!-- Head at bottom -->
    <path d="M50 120 L50 140" stroke-width="1.5"/> <!-- Body up -->
    <path d="M50 130 L35 135" stroke-width="1.5"/> <!-- Left arm -->
    <path d="M50 130 L65 125" stroke-width="1.5"/> <!-- Right arm bent -->
    <path d="M50 140 L40 155" stroke-width="1.5"/> <!-- Left leg -->
    <path d="M50 140 L60 140" stroke-width="1.5"/> <!-- Right leg bent -->
    <!-- Halo -->
    <circle cx="50" cy="110" r="16" stroke-width="1" opacity="0.5" stroke-dasharray="4 4"/>
    <ellipse cx="50" cy="130" rx="25" ry="6" stroke-width="1" opacity="0.3"/>
  </svg>`,
  13: `<svg viewBox="0 0 100 160" fill="none" stroke="currentColor" stroke-width="1.5">
    <!-- Death - Skeleton with scythe, rising sun -->
    <ellipse cx="50" cy="60" rx="15" ry="12" stroke-width="1.5"/> <!-- Skull -->
    <path d="M42 55 L46 55" stroke-width="1.5"/> <!-- Eye socket -->
    <path d="M54 55 L58 55" stroke-width="1.5"/> <!-- Eye socket -->
    <path d="M45 70 L55 70" stroke-width="1.5"/> <!-- Teeth -->
    <path d="M50 72 L50 100" stroke-width="2"/> <!-- Spine -->
    <path d="M35 80 L65 80" stroke-width="1.5"/> <!-- Shoulders -->
    <path d="M35 80 L30 110" stroke-width="1.5"/> <!-- Left arm -->
    <path d="M65 80 L70 110" stroke-width="1.5"/> <!-- Right arm -->
    <!-- Scythe -->
    <path d="M30 110 Q20 90 15 70 Q10 60 20 55" stroke-width="2"/>
    <path d="M20 55 L25 45 L15 55" stroke-width="2" fill="none"/> <!-- Blade -->
    <!-- Rising sun -->
    <ellipse cx="80" cy="100" rx="20" ry="20" stroke-width="1" opacity="0.5" stroke-dasharray="6 4"/>
    <path d="M80 80 L80 65" stroke-width="1" opacity="0.5"/> <!-- Ray -->
    <path d="M80 80 L90 70" stroke-width="1" opacity="0.5"/>
    <path d="M80 80 L70 70" stroke-width="1" opacity="0.5"/>
    <ellipse cx="50" cy="130" rx="25" ry="6" stroke-width="1" opacity="0.3"/>
  </svg>`,
  14: `<svg viewBox="0 0 100 160" fill="none" stroke="currentColor" stroke-width="1.5">
    <!-- Temperance - Angel mixing cups, triangle -->
    <circle cx="50" cy="35" r="10" stroke-width="1.5"/> <!-- Head -->
    <path d="M50 45 L50 80" stroke-width="1.5"/> <!-- Body -->
    <path d="M35 55 Q25 50 35 70" stroke-width="1.5" fill="none"/> <!-- Left wing -->
    <path d="M65 55 Q75 50 65 70" stroke-width="1.5" fill="none"/> <!-- Right wing -->
    <!-- Cups -->
    <path d="M35 70 L35 90 Q35 95 40 95 L50 95 Q55 95 55 90 L55 70" stroke-width="1.5"/>
    <path d="M45 70 L45 90 Q45 95 50 95 L60 95 Q65 95 65 90 L65 70" stroke-width="1.5"/>
    <!-- Water flow -->
    <path d="M50 70 Q47 80 50 90 Q53 80 50 70" stroke-width="1" opacity="0.6" fill="none"/>
    <path d="M50 70 Q53 80 50 90 Q47 80 50 70" stroke-width="1" opacity="0.6" fill="none"/>
    <!-- Triangle on chest -->
    <path d="M45 55 L50 48 L55 55 Z" stroke-width="1.5" fill="none" opacity="0.7"/>
    <!-- Iris/pond -->
    <ellipse cx="50" cy="120" rx="25" ry="8" stroke-width="1" opacity="0.4"/>
    <path d="M30 120 Q50 110 70 120" stroke-width="1" opacity="0.4"/>
    <ellipse cx="50" cy="130" rx="25" ry="6" stroke-width="1" opacity="0.3"/>
  </svg>`,
  15: `<svg viewBox="0 0 100 160" fill="none" stroke="currentColor" stroke-width="1.5">
    <!-- The Devil - Horned figure, inverted pentagram, chained figures -->
    <circle cx="50" cy="40" r="12" stroke-width="1.5"/> <!-- Head -->
    <path d="M42 35 L46 35" stroke-width="1.5"/> <!-- Eyes -->
    <path d="M54 35 L58 35" stroke-width="1.5"/>
    <!-- Horns -->
    <path d="M38 30 Q30 20 35 15" stroke-width="1.5"/>
    <path d="M62 30 Q70 20 65 15" stroke-width="1.5"/>
    <!-- Wings -->
    <path d="M38 50 Q25 45 30 70 Q35 60 38 55" stroke-width="1.5" fill="none"/>
    <path d="M62 50 Q75 45 70 70 Q65 60 62 55" stroke-width="1.5" fill="none"/>
    <path d="M50 52 L50 90" stroke-width="1.5"/> <!-- Body -->
    <path d="M35 65 L65 65" stroke-width="1.5"/> <!-- Arms -->
    <!-- Inverted pentagram -->
    <path d="M50 100 L35 130 L65 110 L35 110 L65 130 Z" stroke-width="1" opacity="0.5"/>
    <!-- Chained figures -->
    <circle cx="30" cy="130" r="6" stroke-width="1"/> <!-- Left -->
    <path d="M30 136 L30 145" stroke-width="1"/>
    <circle cx="70" cy="130" r="6" stroke-width="1"/> <!-- Right -->
    <path d="M70 136 L70 145" stroke-width="1"/>
    <!-- Chains to pedestal -->
    <path d="M30 130 Q35 120 50 110" stroke-width="0.8" opacity="0.5" stroke-dasharray="3 2"/>
    <path d="M70 130 Q65 120 50 110" stroke-width="0.8" opacity="0.5" stroke-dasharray="3 2"/>
    <ellipse cx="50" cy="130" rx="25" ry="6" stroke-width="1" opacity="0.3"/>
  </svg>`,
  16: `<svg viewBox="0 0 100 160" fill="none" stroke="currentColor" stroke-width="1.5">
    <!-- The Tower - Tower struck by lightning, falling figures -->
    <path d="M35 140 L35 50 Q35 35 45 35 L55 35 Q65 35 65 50 L65 140" stroke-width="2"/>
    <!-- Windows -->
    <rect x="40" y="80" width="8" height="12" rx="1" stroke-width="1.5"/>
    <rect x="40" y="100" width="8" height="12" rx="1" stroke-width="1.5"/>
    <rect x="52" y="80" width="8" height="12" rx="1" stroke-width="1.5"/>
    <rect x="52" y="100" width="8" height="12" rx="1" stroke-width="1.5"/>
    <!-- Crown top -->
    <path d="M40 35 L45 25 L50 35 L55 25 L60 35" stroke-width="1.5"/>
    <!-- Lightning -->
    <path d="M30 40 Q45 60 40 80 Q50 70 55 90 Q45 100 60 120" stroke-width="2" fill="none"/>
    <path d="M35 45 Q48 65 43 85 Q53 75 58 95" stroke-width="1" opacity="0.6" fill="none"/>
    <!-- Falling figures -->
    <circle cx="25" cy="100" r="5" stroke-width="1.5"/>
    <path d="M25 105 L20 115 L30 110" stroke-width="1.5"/>
    <circle cx="75" cy="105" r="5" stroke-width="1.5"/>
    <path d="M75 110 L80 120 L70 115" stroke-width="1.5"/>
    <!-- Debris -->
    <path d="M35 60 L25 80" stroke-width="1" opacity="0.5"/>
    <path d="M65 60 L75 80" stroke-width="1" opacity="0.5"/>
    <ellipse cx="50" cy="130" rx="25" ry="6" stroke-width="1" opacity="0.3"/>
  </svg>`,
  17: `<svg viewBox="0 0 100 160" fill="none" stroke="currentColor" stroke-width="1.5">
    <!-- The Star - Woman pouring water, stars -->
    <circle cx="50" cy="45" r="10" stroke-width="1.5"/> <!-- Head -->
    <path d="M50 55 L50 85" stroke-width="1.5"/> <!-- Body -->
    <path d="M35 65 L45 75" stroke-width="1.5"/> <!-- Left arm -->
    <path d="M65 65 L55 75" stroke-width="1.5"/> <!-- Right arm pouring -->
    <!-- Water streams -->
    <path d="M55 75 Q58 85 55 95 Q52 105 55 115" stroke-width="1.5" fill="none" opacity="0.7"/>
    <path d="M55 75 Q53 85 55 95 Q58 105 55 115" stroke-width="1.5" fill="none" opacity="0.7"/>
    <path d="M55 75 Q50 85 50 95 Q50 105 50 115" stroke-width="1.5" fill="none" opacity="0.7"/>
    <!-- Pool -->
    <ellipse cx="50" cy="120" rx="20" ry="8" stroke-width="1.5" opacity="0.5"/>
    <ellipse cx="50" cy="120" rx="15" ry="5" stroke-width="1" opacity="0.3"/>
    <!-- Large central star -->
    <path d="M50 15 L50 5" stroke-width="1.5"/>
    <path d="M50 15 L50 25" stroke-width="1.5"/>
    <path d="M50 15 L40 15" stroke-width="1.5"/>
    <path d="M50 15 L60 15" stroke-width="1.5"/>
    <path d="M50 15 L43 10" stroke-width="1" opacity="0.6"/>
    <path d="M50 15 L57 10" stroke-width="1" opacity="0.6"/>
    <path d="M50 15 L43 20" stroke-width="1" opacity="0.6"/>
    <path d="M50 15 L57 20" stroke-width="1" opacity="0.6"/>
    <!-- Smaller stars around -->
    <circle cx="20" cy="30" r="2" stroke-width="1" fill="currentColor" opacity="0.7"/>
    <circle cx="80" cy="35" r="1.5" stroke-width="1" fill="currentColor" opacity="0.7"/>
    <circle cx="15" cy="70" r="1.5" stroke-width="1" fill="currentColor" opacity="0.7"/>
    <circle cx="85" cy="65" r="2" stroke-width="1" fill="currentColor" opacity="0.7"/>
    <ellipse cx="50" cy="130" rx="25" ry="6" stroke-width="1" opacity="0.3"/>
  </svg>`,
  18: `<svg viewBox="0 0 100 160" fill="none" stroke="currentColor" stroke-width="1.5">
    <!-- The Moon - Moon face, two towers, dog/wolf, crayfish, path -->
    <path d="M50 30 Q30 30 20 50 Q30 70 50 70 Q70 70 80 50 Q70 30 50 30" stroke-width="2"/> <!-- Moon crescent -->
    <circle cx="40" cy="45" r="4" stroke-width="1.5"/> <!-- Eye -->
    <path d="M55 40 Q60 35 65 40" stroke-width="1.5"/> <!-- Lip/mouth -->
    <!-- Two towers -->
    <path d="M15 140 L15 70 Q15 60 22 60 L30 60 Q37 60 37 70 L37 140" stroke-width="1.5"/>
    <path d="M63 140 L63 70 Q63 60 70 60 L78 60 Q85 60 85 70 L85 140" stroke-width="1.5"/>
    <!-- Path -->
    <path d="M50 70 Q45 90 45 110 Q50 125 50 140" stroke-width="1.5" stroke-dasharray="5 5" fill="none"/>
    <!-- Dog and wolf howling -->
    <path d="M25 120 Q20 115 25 110 Q30 115 25 120" stroke-width="1.5"/> <!-- Dog -->
    <path d="M75 120 Q80 115 75 110 Q70 115 75 120" stroke-width="1.5"/> <!-- Wolf -->
    <!-- Crayfish in water -->
    <path d="M50 130 Q45 140 50 145 Q55 140 50 130" stroke-width="1.5"/>
    <path d="M45 135 L40 138" stroke-width="1"/>
    <path d="M55 135 L60 138" stroke-width="1"/>
    <ellipse cx="50" cy="130" rx="25" ry="6" stroke-width="1" opacity="0.3"/>
  </svg>`,
  19: `<svg viewBox="0 0 100 160" fill="none" stroke="currentColor" stroke-width="1.5">
    <!-- The Sun - Sun face, child on horse, sunflowers, wall -->
    <circle cx="50" cy="40" r="22" stroke-width="2"/> <!-- Sun -->
    <circle cx="50" cy="40" r="12" stroke-width="1.5"/> <!-- Face -->
    <circle cx="44" cy="35" r="2" stroke-width="1.5" fill="currentColor"/> <!-- Eyes -->
    <circle cx="56" cy="35" r="2" stroke-width="1.5" fill="currentColor"/>
    <path d="M50 45 Q50 50 55 50" stroke-width="1.5"/> <!-- Smile -->
    <!-- Rays -->
    <g stroke-width="1.5" opacity="0.7">
      <line x1="50" y1="8" x2="50" y2="18"/>
      <line x1="50" y1="62" x2="50" y2="72"/>
      <line x1="8" y1="40" x2="18" y2="40"/>
      <line x1="82" y1="40" x2="92" y2="40"/>
      <line x1="16" y1="16" x2="24" y2="24"/>
      <line x1="76" y1="16" x2="84" y2="24"/>
      <line x1="16" y1="64" x2="24" y2="56"/>
      <line x1="76" y1="64" x2="84" y2="56"/>
    </g>
    <!-- Child on horse -->
    <circle cx="50" cy="105" r="8" stroke-width="1.5"/> <!-- Child head -->
    <path d="M50 113 L50 125" stroke-width="1.5"/> <!-- Body -->
    <path d="M42 118 L58 118" stroke-width="1.5"/> <!-- Arms out -->
    <!-- Horse -->
    <ellipse cx="50" cy="130" rx="15" ry="8" stroke-width="1.5"/>
    <path d="M35 130 Q30 125 35 120" stroke-width="1.5"/> <!-- Head -->
    <path d="M35 130 L35 140" stroke-width="1.5"/> <!-- Legs -->
    <path d="M40 130 L40 140" stroke-width="1.5"/>
    <path d="M55 130 L55 140" stroke-width="1.5"/>
    <path d="M60 130 L60 140" stroke-width="1.5"/>
    <!-- Sunflowers -->
    <g stroke-width="1" opacity="0.6">
      <circle cx="15" cy="120" r="6" stroke-width="1"/>
      <circle cx="85" cy="120" r="6" stroke-width="1"/>
      <circle cx="20" cy="140" r="5" stroke-width="1"/>
      <circle cx="80" cy="140" r="5" stroke-width="1"/>
    </g>
    <ellipse cx="50" cy="130" rx="25" ry="6" stroke-width="1" opacity="0.3"/>
  </svg>`,
  20: `<svg viewBox="0 0 100 160" fill="none" stroke="currentColor" stroke-width="1.5">
    <!-- Judgement - Angel with trumpet, rising figures, mountains -->
    <circle cx="50" cy="30" r="10" stroke-width="1.5"/> <!-- Angel head -->
    <path d="M50 40 L50 65" stroke-width="1.5"/> <!-- Body -->
    <path d="M35 45 Q25 40 35 55" stroke-width="1.5" fill="none"/> <!-- Wings -->
    <path d="M65 45 Q75 40 65 55" stroke-width="1.5" fill="none"/>
    <!-- Trumpet -->
    <path d="M65 50 Q75 45 85 50 Q90 55 85 60 L70 55" stroke-width="1.5" fill="none"/>
    <path d="M70 55 L70 60" stroke-width="1.5"/>
    <!-- Cross flag on trumpet -->
    <path d="M85 50 L95 45 L85 40" stroke-width="1.5" fill="none"/>
    <!-- Rising figures -->
    <g stroke-width="1.5">
      <circle cx="25" cy="110" r="6"/> <!-- Left figure -->
      <path d="M25 116 L25 130"/>
      <path d="M19 120 L31 120"/>
      <circle cx="50" cy="105" r="7"/> <!-- Center figure -->
      <path d="M50 112 L50 128"/>
      <path d="M43 118 L57 118"/>
      <circle cx="75" cy="110" r="6"/> <!-- Right figure -->
      <path d="M75 116 L75 130"/>
      <path d="M69 120 L81 120"/>
    </g>
    <!-- Mountains/coffins -->
    <path d="M10 140 L25 100 L40 130" stroke-width="1" opacity="0.4"/>
    <path d="M40 130 L55 90 L70 125" stroke-width="1" opacity="0.4"/>
    <path d="M70 125 L85 85 L90 140" stroke-width="1" opacity="0.4"/>
    <ellipse cx="50" cy="130" rx="25" ry="6" stroke-width="1" opacity="0.3"/>
  </svg>`,
  21: `<svg viewBox="0 0 100 160" fill="none" stroke="currentColor" stroke-width="1.5">
    <!-- The World - Wreath, dancing figure, four fixed signs -->
    <ellipse cx="50" cy="80" rx="38" ry="38" stroke-width="2"/> <!-- Wreath -->
    <!-- Laurel leaves on wreath -->
    <g stroke-width="1" opacity="0.6">
      <path d="M15 80 Q25 75 35 80 Q25 85 15 80"/>
      <path d="M85 80 Q75 75 65 80 Q75 85 85 80"/>
      <path d="M50 15 Q55 25 50 35 Q45 25 50 15"/>
      <path d="M50 145 Q55 135 50 125 Q45 135 50 145"/>
    </g>
    <!-- Dancing figure in center -->
    <circle cx="50" cy="80" r="8" stroke-width="1.5"/> <!-- Head -->
    <path d="M50 88 L50 110" stroke-width="1.5"/> <!-- Body -->
    <path d="M50 95 L35 100" stroke-width="1.5"/> <!-- Left arm -->
    <path d="M50 95 L65 90" stroke-width="1.5"/> <!-- Right arm up -->
    <path d="M50 110 L40 125" stroke-width="1.5"/> <!-- Left leg -->
    <path d="M50 110 L60 125" stroke-width="1.5"/> <!-- Right leg -->
    <path d="M50 80 L50 60" stroke-width="1.5" stroke-dasharray="3 3" opacity="0.5"/> <!-- Staff -->
    <!-- Four fixed signs in corners -->
    <text x="18" y="35" text-anchor="middle" font-size="12" fill="currentColor" opacity="0.7">🐂</text> <!-- Taurus -->
    <text x="82" y="35" text-anchor="middle" font-size="12" fill="currentColor" opacity="0.7">🦁</text> <!-- Leo -->
    <text x="18" y="130" text-anchor="middle" font-size="12" fill="currentColor" opacity="0.7">🦂</text> <!-- Scorpio -->
    <text x="82" y="130" text-anchor="middle" font-size="12" fill="currentColor" opacity="0.7">💧</text> <!-- Aquarius -->
    <ellipse cx="50" cy="130" rx="25" ry="6" stroke-width="1" opacity="0.3"/>
  </svg>`,
};

// Suit symbols
export const suitIcons = {
  cups: `<svg viewBox="0 0 60 80" fill="none" stroke="currentColor" stroke-width="2">
    <path d="M15 65 Q15 45 25 35 L35 35 Q45 45 45 65" stroke-width="2"/>
    <ellipse cx="30" cy="33" rx="15" ry="6" stroke-width="1.5"/>
    <path d="M15 65 L10 75" stroke-width="1.5"/>
    <path d="M45 65 L50 75" stroke-width="1.5"/>
  </svg>`,
  pentacles: `<svg viewBox="0 0 60 80" fill="none" stroke="currentColor" stroke-width="2">
    <circle cx="30" cy="45" r="20" stroke-width="2"/>
    <circle cx="30" cy="45" r="8" stroke-width="1.5"/>
    <line x1="30" y1="8" x2="30" y2="25" stroke-width="1.5"/>
    <line x1="30" y1="65" x2="30" y2="80" stroke-width="1.5"/>
    <line x1="8" y1="45" x2="25" y2="45" stroke-width="1.5"/>
    <line x1="35" y1="45" x2="52" y2="45" stroke-width="1.5"/>
  </svg>`,
  swords: `<svg viewBox="0 0 60 80" fill="none" stroke="currentColor" stroke-width="2">
    <path d="M30 8 L30 72" stroke-width="2.5"/>
    <path d="M18 18 L42 18" stroke-width="2"/>
    <path d="M22 14 L38 14" stroke-width="1.5"/>
    <path d="M26 10 L34 10" stroke-width="1.5"/>
    <ellipse cx="30" cy="60" rx="12" ry="6" stroke-width="1.5"/>
  </svg>`,
  wands: `<svg viewBox="0 0 60 80" fill="none" stroke="currentColor" stroke-width="2">
    <path d="M20 65 L20 15" stroke-width="2.5"/>
    <path d="M40 65 L40 15" stroke-width="2.5"/>
    <path d="M15 65 L45 65" stroke-width="1.5"/>
    <circle cx="30" cy="15" r="5" stroke-width="1.5" fill="currentColor" opacity="0.3"/>
    <path d="M22 30 L38 30" stroke-width="1" opacity="0.5"/>
    <path d="M22 45 L38 45" stroke-width="1" opacity="0.5"/>
  </svg>`,
};

// Element icons
export const elementIcons = {
  fire: `<svg viewBox="0 0 50 50" fill="none" stroke="currentColor" stroke-width="2">
    <path d="M25 5 Q20 15 25 25 Q30 15 25 5" fill="none"/>
    <path d="M25 15 Q22 20 25 23 Q28 20 25 15" fill="none" opacity="0.6"/>
  </svg>`,
  water: `<svg viewBox="0 0 50 50" fill="none" stroke="currentColor" stroke-width="2">
    <path d="M10 30 Q20 15 25 10 Q30 15 40 30" fill="none"/>
    <path d="M15 35 Q20 25 25 22 Q30 25 35 35" fill="none" opacity="0.6"/>
  </svg>`,
  air: `<svg viewBox="0 0 50 50" fill="none" stroke="currentColor" stroke-width="2">
    <path d="M10 30 Q25 10 40 30" fill="none" stroke-dasharray="5 5"/>
    <path d="M10 25 Q25 15 40 25" fill="none" stroke-dasharray="5 5"/>
    <path d="M10 20 Q25 20 40 20" fill="none" stroke-dasharray="5 5"/>
  </svg>`,
  earth: `<svg viewBox="0 0 50 50" fill="none" stroke="currentColor" stroke-width="2">
    <rect x="10" y="15" width="30" height="25" rx="3" stroke-width="2"/>
    <path d="M15 25 L40 30" stroke-width="1" opacity="0.5"/>
    <path d="M15 35 L40 38" stroke-width="1" opacity="0.5"/>
  </svg>`,
};

// Spread layout icons
export const spreadIcons = {
  celticCross: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.5">
    <circle cx="50" cy="50" r="8" stroke-width="2"/>
    <path d="M50 42 L50 30 M50 58 L50 70" stroke-width="2"/> <!-- Vertical -->
    <path d="M42 50 L30 50 M58 50 L70 50" stroke-width="2"/> <!-- Horizontal -->
    <circle cx="50" cy="50" r="18" stroke-width="1" opacity="0.5"/>
    <!-- Staff positions -->
    <circle cx="20" cy="50" r="6" stroke-width="1" opacity="0.7"/>
    <circle cx="80" cy="50" r="6" stroke-width="1" opacity="0.7"/>
    <circle cx="50" cy="20" r="6" stroke-width="1" opacity="0.7"/>
    <circle cx="50" cy="80" r="6" stroke-width="1" opacity="0.7"/>
  </svg>`,
  threeCard: `<svg viewBox="0 0 100 60" fill="none" stroke="currentColor" stroke-width="1.5">
    <rect x="10" y="15" width="24" height="35" rx="2" stroke-width="2"/>
    <rect x="38" y="15" width="24" height="35" rx="2" stroke-width="2"/>
    <rect x="66" y="15" width="24" height="35" rx="2" stroke-width="2"/>
    <text x="22" y="45" text-anchor="middle" font-size="10" opacity="0.7">Past</text>
    <text x="50" y="45" text-anchor="middle" font-size="10" opacity="0.7">Present</text>
    <text x="78" y="45" text-anchor="middle" font-size="10" opacity="0.7">Future</text>
  </svg>`,
  relationship: `<svg viewBox="0 0 100 80" fill="none" stroke="currentColor" stroke-width="1.5">
    <circle cx="25" cy="40" r="12" stroke-width="2"/>
    <circle cx="75" cy="40" r="12" stroke-width="2"/>
    <path d="M37 40 L63 40" stroke-width="1.5" stroke-dasharray="4 4"/>
    <circle cx="50" cy="20" r="8" stroke-width="1.5" opacity="0.7"/> <!-- Connection -->
    <circle cx="50" cy="60" r="8" stroke-width="1.5" opacity="0.7"/> <!-- Foundation -->
  </svg>`,
  decision: `<svg viewBox="0 0 100 80" fill="none" stroke="currentColor" stroke-width="1.5">
    <path d="M50 15 L50 40" stroke-width="2"/> <!-- Question -->
    <circle cx="50" cy="10" r="8" stroke-width="1.5"/>
    <path d="M50 40 Q30 55 20 70" stroke-width="1.5"/> <!-- Option A -->
    <path d="M50 40 Q70 55 80 70" stroke-width="1.5"/> <!-- Option B -->
    <circle cx="20" cy="70" r="10" stroke-width="1.5" opacity="0.7"/>
    <circle cx="80" cy="70" r="10" stroke-width="1.5" opacity="0.7"/>
    <circle cx="50" cy="55" r="8" stroke-width="1.5" opacity="0.7"/> <!-- Synthesis -->
  </svg>`,
};

// Hero visual - floating tarot cards
export const heroTarotCardsSvg = `
  <svg viewBox="0 0 400 500" fill="none" stroke="currentColor" stroke-width="1.5" style="width:100%;height:100%">
    <!-- Background celestial elements -->
    <g stroke="#d9b75c" stroke-width="0.5" opacity="0.15">
      <circle cx="100" cy="100" r="60" fill="none"/>
      <circle cx="300" cy="400" r="80" fill="none"/>
      <path d="M50 250 Q200 200 350 250" fill="none"/>
    </g>

    <!-- Card 1 - The Star (upright, center-back) -->
    <g transform="translate(140, 180) rotate(-8)">
      <rect x="0" y="0" width="120" height="190" rx="4" stroke-width="2" fill="rgba(101,56,169,0.1)"/>
      <circle cx="60" cy="40" r="10" stroke-width="1.5" fill="none"/>
      <g stroke-width="1.5" opacity="0.8">
        <line x1="60" y1="8" x2="60" y2="18"/>
        <line x1="60" y1="52" x2="60" y2="62"/>
        <line x1="8" y1="40" x2="18" y2="40"/>
        <line x1="102" y1="40" x2="112" y2="40"/>
      </g>
      <ellipse cx="60" cy="140" rx="25" ry="8" stroke-width="1" opacity="0.4"/>
    </g>

    <!-- Card 2 - The Sun (upright, front-right) -->
    <g transform="translate(220, 220) rotate(5)">
      <rect x="0" y="0" width="120" height="190" rx="4" stroke-width="2" fill="rgba(255,173,101,0.1)" stroke="#d9b75c"/>
      <circle cx="60" cy="50" r="18" stroke-width="2" fill="none"/>
      <circle cx="60" cy="50" r="10" stroke-width="1.5"/>
      <g stroke-width="1.5" opacity="0.8" stroke="#d9b75c">
        <line x1="60" y1="12" x2="60" y2="22"/>
        <line x1="60" y1="78" x2="60" y2="88"/>
        <line x1="22" y1="50" x2="32" y2="50"/>
        <line x1="88" y1="50" x2="98" y2="50"/>
        <line x1="28" y1="28" x2="36" y2="36"/>
        <line x1="84" y1="28" x2="92" y2="36"/>
        <line x1="28" y1="64" x2="36" y2="56"/>
        <line x1="84" y1="64" x2="92" y2="56"/>
      </g>
    </g>

    <!-- Card 3 - The Moon (reversed, front-left) -->
    <g transform="translate(40, 240) rotate(180)">
      <rect x="0" y="0" width="120" height="190" rx="4" stroke-width="2" fill="rgba(169,120,196,0.1)" stroke="#a978c4"/>
      <path d="M10 30 Q30 30 40 50 Q30 70 10 70 Q0 50 10 30" stroke-width="2" fill="none" stroke="#a978c4"/>
      <circle cx="20" cy="45" r="4" stroke-width="1.5" fill="#a978c4" opacity="0.8"/>
    </g>

    <!-- Card 4 - The High Priestess (upright, back-left) -->
    <g transform="translate(80, 100) rotate(-3)">
      <rect x="0" y="0" width="120" height="190" rx="4" stroke-width="1.5" fill="rgba(5,6,12,0.4)" opacity="0.6"/>
      <line x1="25" y1="30" x2="25" y2="150" stroke-width="2"/>
      <line x1="95" y1="30" x2="95" y2="150" stroke-width="2"/>
      <path d="M25 50 Q60 40 95 50" stroke-width="1" opacity="0.4" fill="none" stroke-dasharray="3 3"/>
      <path d="M25 70 Q60 60 95 70" stroke-width="1" opacity="0.4" fill="none" stroke-dasharray="3 3"/>
      <path d="M25 90 Q60 80 95 90" stroke-width="1" opacity="0.4" fill="none" stroke-dasharray="3 3"/>
    </g>

    <!-- Floating suit symbols -->
    <g opacity="0.15" transform="translate(320, 120)">
      <use href="#cups" x="0" y="0" width="30" height="40"/>
    </g>
    <g opacity="0.15" transform="translate(350, 300)">
      <use href="#pentacles" x="0" y="0" width="30" height="40"/>
    </g>
    <g opacity="0.15" transform="translate(20, 380)">
      <use href="#swords" x="0" y="0" width="30" height="40"/>
    </g>
    <g opacity="0.15" transform="translate(50, 60)">
      <use href="#wands" x="0" y="0" width="30" height="40"/>
    </g>

    <!-- Definitions for reuse -->
    <defs>
      <symbol id="cups" viewBox="0 0 60 80">
        <path d="M15 65 Q15 45 25 35 L35 35 Q45 45 45 65" stroke="currentColor" stroke-width="2" fill="none"/>
        <ellipse cx="30" cy="33" rx="15" ry="6" stroke="currentColor" stroke-width="1.5" fill="none"/>
      </symbol>
      <symbol id="pentacles" viewBox="0 0 60 80">
        <circle cx="30" cy="45" r="20" stroke="currentColor" stroke-width="2" fill="none"/>
        <circle cx="30" cy="45" r="8" stroke="currentColor" stroke-width="1.5" fill="none"/>
      </symbol>
      <symbol id="swords" viewBox="0 0 60 80">
        <path d="M30 8 L30 72" stroke="currentColor" stroke-width="2.5" fill="none"/>
        <path d="M18 18 L42 18" stroke="currentColor" stroke-width="2" fill="none"/>
      </symbol>
      <symbol id="wands" viewBox="0 0 60 80">
        <path d="M20 65 L20 15" stroke="currentColor" stroke-width="2.5" fill="none"/>
        <path d="M40 65 L40 15" stroke="currentColor" stroke-width="2.5" fill="none"/>
      </symbol>
    </defs>
  </svg>
`;

// Core concept icons mapping
export const coreConceptIcons: Record<string, string> = {
  majorArcana: `<svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="1.5">
    <rect x="10" y="15" width="60" height="50" rx="3" stroke-width="2"/>
    <circle cx="40" cy="28" r="8" stroke-width="1.5"/>
    <path d="M40 36 L40 55" stroke-width="1.5"/>
    <path d="M25 40 L55 40" stroke-width="1.5"/>
    <ellipse cx="40" cy="65" rx="20" ry="6" stroke-width="1" opacity="0.4"/>
  </svg>`,
  minorArcana: `<svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="1.5">
    <g transform="translate(10, 15)">
      <use href="#cups" x="0" y="0" width="30" height="40"/>
      <use href="#pentacles" x="40" y="0" width="30" height="40"/>
      <use href="#swords" x="0" y="40" width="30" height="40"/>
      <use href="#wands" x="40" y="40" width="30" height="40"/>
    </g>
    <defs>
      <symbol id="cups" viewBox="0 0 30 40"><path d="M5 35 Q5 20 12 15 L18 15 Q25 20 25 35" stroke="currentColor" stroke-width="1.5" fill="none"/></symbol>
      <symbol id="pentacles" viewBox="0 0 30 40"><circle cx="15" cy="20" r="10" stroke="currentColor" stroke-width="1.5" fill="none"/><circle cx="15" cy="20" r="4" stroke="currentColor" stroke-width="1" fill="none"/></symbol>
      <symbol id="swords" viewBox="0 0 30 40"><path d="M15 5 L15 35" stroke="currentColor" stroke-width="2" fill="none"/><path d="M8 12 L22 12" stroke="currentColor" stroke-width="1.5" fill="none"/></symbol>
      <symbol id="wands" viewBox="0 0 30 40"><path d="M8 35 L8 5" stroke="currentColor" stroke-width="2" fill="none"/><path d="M22 35 L22 5" stroke="currentColor" stroke-width="2" fill="none"/></symbol>
    </defs>
  </svg>`,
  courtCards: `<svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="1.5">
    <circle cx="40" cy="22" r="10" stroke-width="2"/>
    <path d="M40 32 L40 55" stroke-width="2"/>
    <path d="M25 38 L55 38" stroke-width="1.5"/>
    <path d="M30 55 L30 65" stroke-width="1.5"/>
    <path d="M50 55 L50 65" stroke-width="1.5"/>
    <!-- Crown -->
    <path d="M30 18 L33 10 L36 18 L39 10 L42 18 L45 10 L48 18 L50 18" stroke-width="1.5" fill="none"/>
  </svg>`,
  spreads: spreadIcons.celticCross,
  reversals: `<svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="1.5">
    <rect x="10" y="15" width="60" height="50" rx="3" stroke-width="2"/>
    <path d="M40 30 L40 55" stroke-width="2" stroke-dasharray="5 5" opacity="0.7"/>
    <path d="M25 40 L55 40" stroke-width="1.5" opacity="0.5"/>
    <!-- Inverted marker -->
    <path d="M40 20 L40 10" stroke-width="2" marker-end="url(#arrow)"/>
    <defs><marker id="arrow" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="currentColor"/></marker></defs>
  </svg>`,
  elements: `<svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="1.5">
    <g transform="translate(10, 10)">
      <use href="#fire" x="0" y="0" width="30" height="30"/>
      <use href="#water" x="40" y="0" width="30" height="30"/>
      <use href="#air" x="0" y="40" width="30" height="30"/>
      <use href="#earth" x="40" y="40" width="30" height="30"/>
    </g>
    <defs>
      <symbol id="fire" viewBox="0 0 30 30"><path d="M15 3 Q10 13 15 23 Q20 13 15 3" stroke="currentColor" stroke-width="1.5" fill="none"/></symbol>
      <symbol id="water" viewBox="0 0 30 30"><path d="M5 20 Q10 8 15 5 Q20 8 25 20" stroke="currentColor" stroke-width="1.5" fill="none"/></symbol>
      <symbol id="air" viewBox="0 0 30 30"><path d="M5 20 Q15 5 25 20" stroke="currentColor" stroke-width="1.5" fill="none" stroke-dasharray="3 3"/></symbol>
      <symbol id="earth" viewBox="0 0 30 30"><rect x="5" y="8" width="20" height="18" rx="2" stroke="currentColor" stroke-width="1.5" fill="none"/></symbol>
    </defs>
  </svg>`,
  numerology: `<svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="2">
    <text x="40" y="50" text-anchor="middle" font-size="32" font-family="Cormorant Garamond, serif" font-weight="600">1</text>
    <text x="40" y="50" text-anchor="middle" font-size="32" font-family="Cormorant Garamond, serif" font-weight="600" opacity="0.3">2</text>
    <text x="40" y="50" text-anchor="middle" font-size="32" font-family="Cormorant Garamond, serif" font-weight="600" opacity="0.2">3</text>
    <text x="40" y="50" text-anchor="middle" font-size="32" font-family="Cormorant Garamond, serif" font-weight="600" opacity="0.1">∞</text>
    <circle cx="40" cy="40" r="30" stroke-width="1" opacity="0.2" stroke-dasharray="4 4"/>
  </svg>`,
  timing: `<svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="1.5">
    <circle cx="40" cy="40" r="30" stroke-width="2"/>
    <circle cx="40" cy="40" r="8" stroke-width="1.5"/>
    <line x1="40" y1="40" x2="40" y2="15" stroke-width="2"/>
    <line x1="40" y1="40" x2="60" y2="40" stroke-width="1.5"/>
    <!-- Zodiac glyphs around -->
    <g font-size="10" fill="currentColor" opacity="0.7">
      <text x="40" y="18" text-anchor="middle">♋</text>
      <text x="68" y="44" text-anchor="middle">♎</text>
      <text x="40" y="70" text-anchor="middle">♑</text>
      <text x="12" y="44" text-anchor="middle">♈</text>
    </g>
  </svg>`,
};

// Helper to get icon by name
export function getIcon(name: string): string {
  // Check major arcana by number
  const num = parseInt(name, 10);
  if (!isNaN(num) && majorArcanaIcons[num]) {
    return majorArcanaIcons[num];
  }

  // Check core concepts
  if (coreConceptIcons[name]) return coreConceptIcons[name];

  // Check suits
  if (suitIcons[name as keyof typeof suitIcons]) return suitIcons[name as keyof typeof suitIcons];

  // Check spreads
  if (spreadIcons[name as keyof typeof spreadIcons]) return spreadIcons[name as keyof typeof spreadIcons];

  // Check elements
  if (elementIcons[name as keyof typeof elementIcons]) return elementIcons[name as keyof typeof elementIcons];

  // Default fallback
  return `<svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="40" cy="40" r="30" stroke-width="1.5" opacity="0.5"/></svg>`;
}