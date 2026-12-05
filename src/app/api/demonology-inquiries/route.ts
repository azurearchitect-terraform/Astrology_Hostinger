import { NextRequest, NextResponse } from 'next/server';
import { readDb, writeDb } from '@/lib/db';
import { sendInquiryNotification } from '@/lib/mail';
import type { DemonologyInquiry } from '@/lib/types';

const FILE = 'demonology-inquiries.json';

function loadInquiries(): DemonologyInquiry[] {
  const existing = readDb<DemonologyInquiry[]>(FILE, []);
  return existing;
}

function saveInquiries(inquiries: DemonologyInquiry[]): void {
  writeDb(FILE, inquiries);
}

function nextId(inquiries: DemonologyInquiry[]): number {
  return inquiries.length > 0 ? Math.max(...inquiries.map(p => p.id)) + 1 : 1;
}

export async function GET() {
  try {
    const inquiries = loadInquiries();
    return NextResponse.json(inquiries);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to load inquiries' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();

    // Honeypot check
    if (data.honeypot && data.honeypot.toString().trim()) {
      return NextResponse.json({ success: true });
    }

    if (!data.name || !data.email || !data.interest || !data.message || !data.consent) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Simple email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      return NextResponse.json({ error: 'Invalid email format' }, { status: 400 });
    }

    // Simple rate limiting check (client-side is primary)
    const inquiries = loadInquiries();
    const recentFromEmail = inquiries.filter(i =>
      i.email === data.email &&
      new Date(i.createdAt).getTime() > Date.now() - 3600000 // 1 hour
    );
    if (recentFromEmail.length >= 3) {
      return NextResponse.json({ error: 'Too many submissions. Please wait before submitting again.' }, { status: 429 });
    }

    const inquiry: DemonologyInquiry = {
      id: nextId(inquiries),
      name: String(data.name).trim(),
      email: String(data.email).trim().toLowerCase(),
      phone: data.phone ? String(data.phone).trim() : undefined,
      interest: String(data.interest).trim(),
      message: String(data.message).trim(),
      consent: Boolean(data.consent),
      status: 'new',
      createdAt: new Date().toISOString(),
    };

    saveInquiries([inquiry, ...inquiries]);
    await sendInquiryNotification({
      type: 'Demonology',
      name: inquiry.name,
      email: inquiry.email,
      phone: inquiry.phone,
      interest: inquiry.interest,
      message: inquiry.message,
      createdAt: inquiry.createdAt,
    }).catch((err) => console.error('[mail] demonology inquiry email failed:', err));
    return NextResponse.json(inquiry, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const { index, status } = await req.json();
    const inquiries = loadInquiries();

    if (index < 0 || index >= inquiries.length) {
      return NextResponse.json({ error: 'Inquiry not found' }, { status: 404 });
    }

    if (!['new', 'contacted', 'closed'].includes(status)) {
      return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
    }

    inquiries[index].status = status;
    saveInquiries(inquiries);
    return NextResponse.json(inquiries[index]);
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}