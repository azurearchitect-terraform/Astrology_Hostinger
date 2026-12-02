import { NextRequest, NextResponse } from 'next/server';
import { readDb, writeDb } from '@/lib/db';
import type { InventoryMovement, Product } from '@/lib/types';

const PRODUCTS_FILE = 'products.json';
const MOVEMENTS_FILE = 'inventory-movements.json';

function nextId<T extends { id: number }>(items: T[]): number {
  return items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1;
}

function recordMovement(
  movements: InventoryMovement[],
  productId: number,
  type: InventoryMovement['type'],
  qty: number,
  prevStock: number,
  newStock: number,
  reference: string,
  note: string
): InventoryMovement {
  const m: InventoryMovement = {
    id: nextId(movements),
    productId,
    type,
    qty,
    prevStock,
    newStock,
    reference,
    note,
    createdAt: new Date().toISOString(),
  };
  return m;
}

export async function GET(req: NextRequest) {
  try {
    const movements = readDb<InventoryMovement[]>(MOVEMENTS_FILE, []);
    const url = new URL(req.url);
    const productId = url.searchParams.get('productId');

    let filtered = movements;
    if (productId) {
      const pid = Number(productId);
      filtered = movements.filter(m => m.productId === pid);
    }

    // newest first
    filtered = [...filtered].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    return NextResponse.json(filtered);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to load inventory movements' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const products = readDb<Product[]>(PRODUCTS_FILE, []);
    const movements = readDb<InventoryMovement[]>(MOVEMENTS_FILE, []);

    const productId = Number(data.productId);
    const type = data.type; // 'restock' | 'adjustment'
    const qty = Math.abs(Number(data.qty ?? data.delta) || 0);
    const delta = Number(data.delta ?? 0);
    const note = String(data.note || '');
    const reference = String(data.reference || 'manual');

    if (!productId || !type || qty <= 0) {
      return NextResponse.json({ error: 'productId, type, and qty are required' }, { status: 400 });
    }

    const product = products.find(p => p.id === productId);
    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    const prevStock = product.stock;
    let newStock: number;

    if (type === 'restock') {
      newStock = prevStock + qty;
    } else if (type === 'adjustment') {
      if (delta > 0) {
        newStock = prevStock + delta;
      } else if (delta < 0) {
        newStock = Math.max(0, prevStock - Math.abs(delta));
      } else {
        newStock = prevStock;
      }
    } else {
      return NextResponse.json({ error: 'Invalid inventory type' }, { status: 400 });
    }

    product.stock = newStock;
    const productsUpdated = products.map(p => (p.id === productId ? product : p));
    writeDb(PRODUCTS_FILE, productsUpdated);

    const movement = recordMovement(movements, productId, type, qty, prevStock, newStock, reference, note);
    const movementsUpdated = [movement, ...movements];
    writeDb(MOVEMENTS_FILE, movementsUpdated);

    return NextResponse.json({ product, movement });
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
