export function formatPrice(n: number): string {
  return n > 0 ? `₹${n.toLocaleString('en-IN')}` : 'Contact';
}

export const DURATIONS = [
  { duration: 15, popular: false },
  { duration: 30, popular: true },
  { duration: 60, popular: false },
];

export const AVAILABLE_SLOTS = [
  '10:00', '10:30', '11:00', '11:30', '12:00',
  '15:00', '15:30', '16:00', '16:30', '17:00',
  '18:00', '18:30', '19:00',
];

export const CONSULTATION_FORMATS = [
  { id: 'online', name: 'Video Call' },
  { id: 'phone', name: 'Phone Call' },
  { id: 'in-person', name: 'In-Person' },
];

export const PRICES: Record<string, Record<number, number>> = {
  love: { 15: 999, 30: 1799, 60: 2999 },
  career: { 15: 999, 30: 1799, 60: 2999 },
  growth: { 15: 799, 30: 1399, 60: 2299 },
  decision: { 15: 799, 30: 1399, 60: 2299 },
  yearAhead: { 30: 1799, 60: 2999 },
  general: { 15: 599, 30: 999, 60: 1499 },
};