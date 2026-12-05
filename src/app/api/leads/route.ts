import { NextRequest, NextResponse } from 'next/server';
import { sendInquiryNotification } from '@/lib/mail';

let leads: any[] = [];

export async function GET() {
  return NextResponse.json(leads);
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();

    if (!data.name || !data.phone || !data.email || !data.problem || !data.section) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const lead = {
      id: Date.now(),
      name: data.name,
      phone: data.phone,
      email: data.email,
      problem: data.problem,
      section: data.section,
      status: 'new',
      createdAt: new Date().toISOString(),
    };

    leads = [lead, ...leads];
    await sendInquiryNotification({
      type: 'Lead',
      name: lead.name,
      email: lead.email,
      phone: lead.phone,
      interest: lead.section,
      message: lead.problem,
      createdAt: lead.createdAt,
    }).catch((err) => console.error('[mail] lead inquiry email failed:', err));
    return NextResponse.json(lead, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const { index, status } = await req.json();
    const lead = leads[index];
    if (!lead) {
      return NextResponse.json({ error: 'Lead not found' }, { status: 404 });
    }
    lead.status = status;
    return NextResponse.json(lead);
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}