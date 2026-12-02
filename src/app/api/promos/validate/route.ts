import { NextRequest, NextResponse } from 'next/server';
import { readDb } from '@/lib/db';

const PROMOS_FILE = 'promos.json';

export async function POST(req: NextRequest) {
  try {
    const { code, subtotal } = await req.json();

    if (!code) {
      return NextResponse.json({ error: 'Promo code is required' }, { status: 400 });
    }

    const promos = readDb<Array<{ code: string; type: string; value: number; min: number; used: number; active: boolean }>>(
      PROMOS_FILE,
      []
    );

    const p = promos.find(x => x.code === String(code).toUpperCase() && x.active);
    if (!p) {
      return NextResponse.json({ error: 'Invalid or inactive code' }, { status: 400 });
    }

    const sub = Number(subtotal) || 0;
    if (sub < p.min) {
      return NextResponse.json(
        { error: `Minimum order ₹${p.min.toLocaleString('en-IN')} for this code` },
        { status: 400 }
      );
    }

    const discount =
      p.type === 'percent'
        ? Math.round((sub * p.value) / 100)
        : Math.min(sub, p.value);

    return NextResponse.json({
      valid: true,
      code: p.code,
      type: p.type,
      value: p.value,
      min: p.min,
      discount,
    });
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
