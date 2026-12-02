import { NextRequest, NextResponse } from 'next/server';
import { readDb, writeDb } from '@/lib/db';
import type { Product } from '@/lib/types';
import { seedProducts } from '@/lib/utils';

const FILE = 'products.json';

function loadProducts(): Product[] {
  const existing = readDb<Product[]>(FILE, []);
  if (existing.length === 0) {
    const seeded = seedProducts();
    writeDb(FILE, seeded);
    return seeded;
  }
  return existing;
}

function saveProducts(products: Product[]): void {
  writeDb(FILE, products);
}

function nextId(products: Product[]): number {
  return products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
}

function generateSku(name: string, products: Product[]): string {
  const base = name
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, '-')
    .replace(/-+$/, '');
  let sku = base;
  let n = 1;
  while (products.find(p => p.sku === sku)) {
    sku = `${base}-${n}`;
    n += 1;
  }
  return sku;
}

export async function GET(req: NextRequest) {
  try {
    const products = loadProducts();
    const url = new URL(req.url);

    const featured = url.searchParams.get('featured');
    const category = url.searchParams.get('category');
    const search = url.searchParams.get('search');
    const active = url.searchParams.get('active');

    let filtered = products;

    if (featured !== null) {
      const f = featured === 'true';
      filtered = filtered.filter(p => p.featured === f);
    }
    if (category) {
      filtered = filtered.filter(p => p.category === category || p.cat === category);
    }
    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(
        p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)
      );
    }
    if (active !== null) {
      const a = active === 'true';
      filtered = filtered.filter(p => p.active === a);
    }

    return NextResponse.json(filtered);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to load products' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const products = loadProducts();

    if (!data.name || !data.price) {
      return NextResponse.json({ error: 'Name and price are required' }, { status: 400 });
    }

    const sku = data.sku || generateSku(String(data.name), products);

    const newProduct: Product = {
      id: nextId(products),
      sku,
      name: String(data.name),
      description: String(data.description || ''),
      cat: String(data.cat || data.category || 'Kit'),
      category: String(data.category || data.cat || 'Kit'),
      price: Math.max(0, Number(data.price) || 0),
      compare: Math.max(0, Number(data.compare) || 0),
      discountedPrice: data.discountedPrice == null ? null : Math.max(0, Number(data.discountedPrice)),
      stock: Math.max(0, Number(data.stock) || 0),
      weight: Math.max(0, Number(data.weight) || 0),
      dimensions: String(data.dimensions || ''),
      images: Array.isArray(data.images) ? data.images : [],
      featured: Boolean(data.featured),
      active: data.active !== false,
      variations: data.variations,
    };

    saveProducts([newProduct, ...products]);
    return NextResponse.json(newProduct, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const data = await req.json();
    const products = loadProducts();

    if (!data.id) {
      return NextResponse.json({ error: 'Product id is required' }, { status: 400 });
    }

    const idx = products.findIndex(p => p.id === Number(data.id));
    if (idx < 0) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    const p = products[idx];
    const updated: Product = {
      ...p,
      sku: data.sku || p.sku,
      name: data.name != null ? String(data.name) : p.name,
      description: data.description != null ? String(data.description) : p.description,
      cat: data.cat != null ? String(data.cat) : p.cat,
      category: data.category != null ? String(data.category) : p.category,
      price: data.price != null ? Math.max(0, Number(data.price)) : p.price,
      compare: data.compare != null ? Math.max(0, Number(data.compare)) : p.compare,
      discountedPrice: data.discountedPrice != null ? Math.max(0, Number(data.discountedPrice)) : p.discountedPrice,
      stock: data.stock != null ? Math.max(0, Number(data.stock)) : p.stock,
      weight: data.weight != null ? Math.max(0, Number(data.weight)) : p.weight,
      dimensions: data.dimensions != null ? String(data.dimensions) : p.dimensions,
      images: Array.isArray(data.images) ? data.images : p.images,
      featured: data.featured != null ? Boolean(data.featured) : p.featured,
      active: data.active != null ? Boolean(data.active) : p.active,
      variations: data.variations != null ? data.variations : p.variations,
    };

    products[idx] = updated;
    saveProducts(products);
    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const data = await req.json();
    const products = loadProducts();

    if (!data.id) {
      return NextResponse.json({ error: 'Product id is required' }, { status: 400 });
    }

    const idx = products.findIndex(p => p.id === Number(data.id));
    if (idx < 0) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    const p = products[idx];
    const updated: Product = { ...p };

    if (data.stock != null) updated.stock = Math.max(0, Number(data.stock));
    if (data.active != null) updated.active = Boolean(data.active);
    if (data.featured != null) updated.featured = Boolean(data.featured);
    if (data.price != null) updated.price = Math.max(0, Number(data.price));
    if (data.compare != null) updated.compare = Math.max(0, Number(data.compare));
    if (data.discountedPrice != null) updated.discountedPrice = Math.max(0, Number(data.discountedPrice));

    products[idx] = updated;
    saveProducts(products);
    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const data = await req.json();
    const products = loadProducts();

    if (!data.id) {
      return NextResponse.json({ error: 'Product id is required' }, { status: 400 });
    }

    const idx = products.findIndex(p => p.id === Number(data.id));
    if (idx < 0) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    // Archive: set active to false instead of hard delete
    products[idx] = { ...products[idx], active: false };
    saveProducts(products);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
