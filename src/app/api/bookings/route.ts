import { NextRequest, NextResponse } from 'next/server';

let bookings: any[] = [];

export async function GET() {
  return NextResponse.json(bookings);
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();

    if (!data.service || !data.dur || !data.date || !data.slot || !data.name || !data.phone) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const prices: Record<string, Record<number, number>> = {
      Astrology: { 15: 499, 30: 999, 60: 1799 },
      Tarot: { 15: 399, 30: 799, 60: 1499 },
    };

    const amount = prices[data.service]?.[data.dur] || 0;

    const booking = {
      id: Date.now(),
      service: data.service,
      readingType: data.readingType || '',
      dur: data.dur,
      date: data.date,
      slot: data.slot,
      name: data.name,
      phone: data.phone,
      email: data.email || '',
      question: data.question || '',
      birthDate: data.birthDate || '',
      birthTime: data.birthTime || '',
      birthPlace: data.birthPlace || '',
      paymentMethod: data.paymentMethod || 'UPI',
      amount,
      status: data.paymentStatus || 'paid (demo)',
      createdAt: new Date().toISOString(),
    };

    bookings = [booking, ...bookings];
    return NextResponse.json(booking, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}