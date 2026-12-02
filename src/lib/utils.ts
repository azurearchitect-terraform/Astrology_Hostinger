import type { Promo, Campaign } from './types';

export function esc(s: string | null | undefined): string {
  return String(s == null ? '' : s).replace(/[&<>"]/g, (c) => {
    const map: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
    };
    return map[c] || c;
  });
}

export function money(n: number): string {
  return '₹' + Number(n || 0).toLocaleString('en-IN');
}

export const ART: Record<string, string> = {
  Yantra:
    '<path d="M32 8 56 50H8z"/><path d="M32 56 8 14h48z"/><circle cx="32" cy="32" r="4"/>',
  Gemstone:
    '<path d="M20 12h24l12 14-24 28L8 26z"/><path d="M8 26h48M20 12l12 14 12-14M32 26v28"/>',
  Rudraksha:
    '<circle cx="32" cy="32" r="20"/><path d="M32 12v40M14 22l36 20M14 42l36-20"/>',
  Candle:
    '<rect x="24" y="22" width="16" height="32" rx="2"/><path d="M32 8c4 5 5 8 5 10a5 5 0 0 1-10 0c0-2 1-5 5-10z"/>',
  Oil:
    '<path d="M26 8h12v10l8 10v22a6 6 0 0 1-6 6H24a6 6 0 0 1-6-6V28l8-10z"/><path d="M22 40h20"/>',
  Kit:
    '<rect x="10" y="20" width="44" height="32" rx="4"/><path d="M24 20v-6h16v6M10 32h44"/>',
  Vastu:
    '<path d="M32 8 56 32H8z"/><path d="M14 32v22h36V32"/><path d="M26 54V40h12v14"/>',
  Book:
    '<path d="M12 10h18a6 6 0 0 1 6 6v38a6 6 0 0 0-6-6H12z"/><path d="M52 10H34a6 6 0 0 0-6 6v38a6 6 0 0 1 6-6h18z"/>',
};

export function art(cat: string): string {
  return `<div class="art"><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6">${ART[cat] || ART.Kit}</svg></div>`;
}

export const SEED_PRODUCTS: Array<{
  name: string;
  description: string;
  cat: string;
  category: string;
  price: number;
  compare: number;
  discountedPrice: number | null;
  stock: number;
  weight: number;
  dimensions: string;
  images: string[];
  featured: boolean;
  active: boolean;
}> = [
  {
    name: 'Sri Yantra (copper, energised)',
    description: 'Energised copper Sri Yantra for prosperity and protection.',
    cat: 'Yantra',
    category: 'Yantra',
    price: 1499,
    compare: 1999,
    discountedPrice: null,
    stock: 12,
    weight: 150,
    dimensions: '10x10x2 cm',
    images: [],
    featured: true,
    active: true,
  },
  {
    name: 'Kuber Yantra',
    description: 'Kuber Yantra for wealth and financial growth.',
    cat: 'Yantra',
    category: 'Yantra',
    price: 899,
    compare: 1199,
    discountedPrice: null,
    stock: 20,
    weight: 120,
    dimensions: '8x8x2 cm',
    images: [],
    featured: true,
    active: true,
  },
  {
    name: 'Yellow Sapphire 5 ratti (certified)',
    description: 'Certified natural yellow sapphire gemstone, 5 ratti.',
    cat: 'Gemstone',
    category: 'Gemstone',
    price: 7999,
    compare: 9999,
    discountedPrice: 6999,
    stock: 3,
    weight: 5,
    dimensions: '1x1x0.5 cm',
    images: [],
    featured: false,
    active: true,
  },
  {
    name: '5 Mukhi Rudraksha mala',
    description: 'Authentic 5 Mukhi Rudraksha mala for spiritual practice.',
    cat: 'Rudraksha',
    category: 'Rudraksha',
    price: 699,
    compare: 999,
    discountedPrice: null,
    stock: 30,
    weight: 80,
    dimensions: '30 cm length',
    images: [],
    featured: true,
    active: true,
  },
  {
    name: 'Fixed Road Opener candle',
    description: 'Fixed candle to open roads and remove obstacles.',
    cat: 'Candle',
    category: 'Candle',
    price: 349,
    compare: 0,
    discountedPrice: null,
    stock: 25,
    weight: 200,
    dimensions: '5x5x12 cm',
    images: [],
    featured: false,
    active: true,
  },
  {
    name: 'Black protection candle',
    description: 'Black candle for protection and banishing negativity.',
    cat: 'Candle',
    category: 'Candle',
    price: 299,
    compare: 0,
    discountedPrice: null,
    stock: 18,
    weight: 200,
    dimensions: '5x5x12 cm',
    images: [],
    featured: false,
    active: true,
  },
  {
    name: 'Van Van oil 30 ml',
    description: 'Traditional Van Van oil for luck and protection.',
    cat: 'Oil',
    category: 'Oil',
    price: 449,
    compare: 0,
    discountedPrice: null,
    stock: 15,
    weight: 50,
    dimensions: '3x3x10 cm',
    images: [],
    featured: false,
    active: true,
  },
  {
    name: 'Cleansing bath kit',
    description: 'Herbal cleansing bath kit for spiritual purification.',
    cat: 'Kit',
    category: 'Kit',
    price: 799,
    compare: 999,
    discountedPrice: null,
    stock: 10,
    weight: 300,
    dimensions: '15x10x5 cm',
    images: [],
    featured: false,
    active: true,
  },
  {
    name: 'Vastu pyramid set (9)',
    description: 'Set of 9 Vastu pyramids for space harmonisation.',
    cat: 'Vastu',
    category: 'Vastu',
    price: 1299,
    compare: 1599,
    discountedPrice: null,
    stock: 8,
    weight: 500,
    dimensions: '20x15x10 cm',
    images: [],
    featured: false,
    active: true,
  },
  {
    name: 'Himalayan salt lamp',
    description: 'Natural Himalayan salt lamp for air purification.',
    cat: 'Vastu',
    category: 'Vastu',
    price: 1199,
    compare: 1499,
    discountedPrice: null,
    stock: 6,
    weight: 2000,
    dimensions: '15x15x20 cm',
    images: [],
    featured: false,
    active: true,
  },
  {
    name: 'Chakra balancing kit',
    description: 'Complete chakra balancing kit with stones and guide.',
    cat: 'Kit',
    category: 'Kit',
    price: 1599,
    compare: 1999,
    discountedPrice: null,
    stock: 9,
    weight: 400,
    dimensions: '15x10x5 cm',
    images: [],
    featured: false,
    active: true,
  },
  {
    name: 'Tarot for Beginners (book)',
    description: 'Beginner\'s guide to tarot reading.',
    cat: 'Book',
    category: 'Book',
    price: 499,
    compare: 599,
    discountedPrice: null,
    stock: 40,
    weight: 300,
    dimensions: '15x22x2 cm',
    images: [],
    featured: false,
    active: true,
  },
];

export interface Product {
  id: number;
  sku: string;
  name: string;
  description: string;
  cat: string;
  category: string;
  price: number;
  compare: number;
  discountedPrice: number | null;
  stock: number;
  weight: number;
  dimensions: string;
  images: string[];
  featured: boolean;
  active: boolean;
  variations?: Array<{ name: string; options: string[] }>;
}

export function seedProducts(): Product[] {
  return SEED_PRODUCTS.map((p, i) => ({
    id: i + 1,
    sku: `TS-${String(i + 1).padStart(3, '0')}`,
    name: p.name,
    description: p.description,
    cat: p.cat,
    category: p.category,
    price: p.price,
    compare: p.compare,
    discountedPrice: p.discountedPrice,
    stock: p.stock,
    weight: p.weight,
    dimensions: p.dimensions,
    images: p.images,
    featured: p.featured,
    active: p.active,
  }));
}

export const PRICES = {
  Astrology: { 15: 499, 30: 999, 60: 1799 },
  Tarot: { 15: 399, 30: 799, 60: 1499 },
};

export const ALL_SLOTS = [
  '10:00', '10:30', '11:00', '11:30', '12:00', '15:00', '15:30', '16:00', '16:30', '17:00', '18:00', '18:30', '19:00',
];

export const ARCANA = [
  ['The Fool', 'New beginnings, leap of faith', 'Recklessness, hesitation'],
  ['The Magician', 'Skill, manifestation', 'Manipulation, untapped talent'],
  ['The High Priestess', 'Intuition, hidden knowledge', 'Secrets, disconnection'],
  ['The Empress', 'Abundance, nurturing', 'Dependence, creative block'],
  ['The Emperor', 'Structure, authority', 'Rigidity, control'],
  ['The Hierophant', 'Tradition, guidance', 'Rebellion, dogma'],
  ['The Lovers', 'Union, choice', 'Disharmony, misalignment'],
  ['The Chariot', 'Willpower, victory', 'Lack of direction'],
  ['Strength', 'Courage, patience', 'Self-doubt, weakness'],
  ['The Hermit', 'Reflection, solitude', 'Isolation, loneliness'],
  ['Wheel of Fortune', 'Change, cycles', 'Resistance, bad luck'],
  ['Justice', 'Fairness, truth', 'Dishonesty, imbalance'],
  ['The Hanged Man', 'Pause, surrender', 'Stalling, resistance'],
  ['Death', 'Transformation, endings', 'Fear of change'],
  ['Temperance', 'Balance, moderation', 'Excess, imbalance'],
  ['The Devil', 'Attachment, shadow', 'Release, freedom'],
  ['The Tower', 'Sudden upheaval', 'Avoided disaster'],
  ['The Star', 'Hope, renewal', 'Despair, disconnection'],
  ['The Moon', 'Illusion, intuition', 'Confusion clearing'],
  ['The Sun', 'Joy, success', 'Temporary sadness'],
  ['Judgement', 'Awakening, reckoning', 'Self-doubt, refusal'],
  ['The World', 'Completion, wholeness', 'Incomplete, delays'],
];

export const SIGNS = [
  'Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio',
  'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces',
];

export const ZODIAC_GLYPHS = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];

export const VAUSTU_ZONES = [
  ['NW', 'Air', 'Guest room, store, toilet. Deity: Vayu. Good for movement and support.'],
  ['N', 'Water', 'Wealth zone. Cash counter, living room, study. Deity: Kuber.'],
  ['NE', 'Water', 'Prayer room, open space, water source. Deity: Ishan. Keep light and clean.'],
  ['W', 'Space', 'Dining, children\'s room, study. Deity: Varun. Gains and results.'],
  ['Centre', 'Space', 'Brahmasthan. Keep open and uncluttered. No pillar, toilet or heavy load.'],
  ['E', 'Air', 'Entrance, living room. Deity: Indra. Morning light and social connection.'],
  ['SW', 'Earth', 'Master bedroom, safe, heavy storage. Deity: Nairutya. Stability.'],
  ['S', 'Fire', 'Bedroom, heavy furniture. Deity: Yama. Rest and reputation. Avoid a main door here.'],
  ['SE', 'Fire', 'Kitchen, electricals, inverter. Deity: Agni.'],
];

export const SECTIONS: Record<string, string> = {
  home: 'General',
  astrology: 'Astrology',
  tarot: 'Tarot',
  vastu: 'Vastu',
  tantra: 'Tantra',
  hoodoo: 'Hoodoo',
  demonology: 'Demonology',
  shop: 'Sacred objects',
};

export const LEAD_FORM_SECTIONS: Record<string, { label: string; path: string }> = {
  home: { label: 'General', path: '/' },
  astrology: { label: 'Astrology', path: '/astrology' },
  tarot: { label: 'Tarot', path: '/tarot' },
  vastu: { label: 'Vastu', path: '/vastu' },
  tantra: { label: 'Tantra', path: '/tantra' },
  hoodoo: { label: 'Hoodoo', path: '/hoodoo' },
  demonology: { label: 'Demonology', path: '/demonology' },
  shop: { label: 'Sacred objects', path: '/shop' },
};

export const PROMO_CODES = [
  { code: 'DIWALI20', type: 'percent' as const, value: 20, min: 499, used: 0, active: true },
  { code: 'WELCOME10', type: 'percent' as const, value: 10, min: 0, used: 0, active: true },
  { code: 'FLAT200', type: 'flat' as const, value: 200, min: 1499, used: 0, active: true },
] as Promo[];

export const CAMPAIGNS = [
  {
    name: 'Diwali Light Sale: 20% off all yantras and lamps',
    code: 'DIWALI20',
    start: new Date(Date.now() - 36e5).toISOString(),
    end: new Date(Date.now() + 5 * 864e5).toISOString(),
  },
];
