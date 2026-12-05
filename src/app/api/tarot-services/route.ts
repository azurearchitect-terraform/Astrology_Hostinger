import { NextRequest, NextResponse } from 'next/server';
import { readDb, writeDb } from '@/lib/db';

const FILE = 'tarot-services.json';

interface TarotService {
  id: number;
  readingTypeId: string;
  title: string;
  description: string;
  category: string;
  durations: number[];
  active: boolean;
  order: number;
  prices: Record<number, number>; // duration -> price
  createdAt: string;
  updatedAt: string;
}

function loadServices(): TarotService[] {
  const existing = readDb<TarotService[]>(FILE, []);
  if (existing.length === 0) {
    // Default seed data
    const seeded: TarotService[] = [
      {
        id: 1,
        readingTypeId: 'love',
        title: 'Love and Relationships',
        description: 'Explore emotional patterns, relationship dynamics, and possible paths forward. Gain clarity on attachment styles, communication patterns, and the energies at play in your connections.',
        category: 'Personal',
        durations: [15, 30, 60],
        active: true,
        order: 1,
        prices: { 15: 999, 30: 1799, 60: 2999 },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 2,
        readingTypeId: 'career',
        title: 'Career and Purpose',
        description: 'Gain perspective on professional choices, workplace challenges, and personal direction. Understand the timing and energies around career moves, opportunities, and purpose-driven work.',
        category: 'Professional',
        durations: [15, 30, 60],
        active: true,
        order: 2,
        prices: { 15: 999, 30: 1799, 60: 2999 },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 3,
        readingTypeId: 'growth',
        title: 'Personal Growth',
        description: 'Identify recurring patterns, inner blocks, and opportunities for development. A reading focused on self-awareness and spiritual evolution.',
        category: 'Personal',
        durations: [15, 30, 60],
        active: true,
        order: 3,
        prices: { 15: 799, 30: 1399, 60: 2299 },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 4,
        readingTypeId: 'decision',
        title: 'Decision Guidance',
        description: 'Compare choices and understand the influences surrounding an important decision. Weigh the energies of different paths and gain clarity on what aligns with your highest good.',
        category: 'Decision',
        durations: [15, 30, 60],
        active: true,
        order: 4,
        prices: { 15: 799, 30: 1399, 60: 2299 },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 5,
        readingTypeId: 'yearAhead',
        title: 'Year-Ahead Reading',
        description: 'Explore major themes, lessons, and opportunities across the coming twelve months. Understand the cosmic timing and energies that will shape your year.',
        category: 'Future',
        durations: [30, 60],
        active: true,
        order: 5,
        prices: { 30: 1799, 60: 2999 },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 6,
        readingTypeId: 'general',
        title: 'General Energy Reading',
        description: 'Receive an open reading focused on the issues and energies most relevant to the present moment. Perfect when you are not sure what you need to explore.',
        category: 'General',
        durations: [15, 30, 60],
        active: true,
        order: 6,
        prices: { 15: 599, 30: 999, 60: 1499 },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];
    writeDb(FILE, seeded);
    return seeded;
  }
  return existing;
}

function saveServices(services: TarotService[]): void {
  writeDb(FILE, services);
}

function nextId(services: TarotService[]): number {
  return services.length > 0 ? Math.max(...services.map(p => p.id)) + 1 : 1;
}

export async function GET(req: NextRequest) {
  try {
    const services = loadServices();
    const url = new URL(req.url);

    const active = url.searchParams.get('active');
    let filtered = services;

    if (active !== null) {
      const a = active === 'true';
      filtered = filtered.filter(p => p.active === a);
    }

    // Sort by order
    filtered.sort((a, b) => a.order - b.order);

    return NextResponse.json(filtered);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to load tarot services' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const services = loadServices();

    if (!data.title || !data.readingTypeId) {
      return NextResponse.json({ error: 'Title and readingTypeId are required' }, { status: 400 });
    }

    const newService: TarotService = {
      id: nextId(services),
      readingTypeId: String(data.readingTypeId),
      title: String(data.title),
      description: String(data.description || ''),
      category: String(data.category || 'General'),
      durations: Array.isArray(data.durations) ? data.durations : [15, 30, 60],
      active: data.active !== false,
      order: data.order !== undefined ? Number(data.order) : services.length + 1,
      prices: data.prices || { 15: 999, 30: 1799, 60: 2999 },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    saveServices([newService, ...services]);
    return NextResponse.json(newService, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const data = await req.json();
    const services = loadServices();

    if (!data.id) {
      return NextResponse.json({ error: 'Service id is required' }, { status: 400 });
    }

    const idx = services.findIndex(p => p.id === Number(data.id));
    if (idx < 0) {
      return NextResponse.json({ error: 'Service not found' }, { status: 404 });
    }

    const p = services[idx];
    const updated: TarotService = {
      ...p,
      readingTypeId: data.readingTypeId ?? p.readingTypeId,
      title: data.title ?? p.title,
      description: data.description ?? p.description,
      category: data.category ?? p.category,
      durations: data.durations ?? p.durations,
      active: data.active !== undefined ? Boolean(data.active) : p.active,
      order: data.order !== undefined ? Number(data.order) : p.order,
      prices: data.prices ?? p.prices,
      updatedAt: new Date().toISOString(),
    };

    services[idx] = updated;
    saveServices(services);
    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const data = await req.json();
    const services = loadServices();

    if (!data.id) {
      return NextResponse.json({ error: 'Service id is required' }, { status: 400 });
    }

    const idx = services.findIndex(p => p.id === Number(data.id));
    if (idx < 0) {
      return NextResponse.json({ error: 'Service not found' }, { status: 404 });
    }

    const p = services[idx];
    const updated: TarotService = { ...p };

    if (data.active !== undefined) updated.active = Boolean(data.active);
    if (data.prices !== undefined) updated.prices = data.prices;
    if (data.durations !== undefined) updated.durations = data.durations;
    if (data.order !== undefined) updated.order = Number(data.order);
    if (data.title !== undefined) updated.title = String(data.title);
    if (data.description !== undefined) updated.description = String(data.description);
    if (data.category !== undefined) updated.category = String(data.category);

    updated.updatedAt = new Date().toISOString();
    services[idx] = updated;
    saveServices(services);
    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const data = await req.json();
    const services = loadServices();

    if (!data.id) {
      return NextResponse.json({ error: 'Service id is required' }, { status: 400 });
    }

    const idx = services.findIndex(p => p.id === Number(data.id));
    if (idx < 0) {
      return NextResponse.json({ error: 'Service not found' }, { status: 404 });
    }

    // Archive: set active to false instead of hard delete
    services[idx] = { ...services[idx], active: false };
    saveServices(services);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}