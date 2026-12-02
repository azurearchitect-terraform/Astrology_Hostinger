import { NextRequest, NextResponse } from 'next/server';
import { readDb, writeDb } from '@/lib/db';
import type { Order, Product } from '@/lib/types';

const ORDERS_FILE = 'orders.json';
const PRODUCTS_FILE = 'products.json';
const MOVEMENTS_FILE = 'inventory-movements.json';

function nextId<T extends { id?: number }>(items: T[]): number {
  return items.length > 0 ? Math.max(...items.map(i => Number(i.id || 0))) + 1 : 1;
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const { orderNum, paymentId, status } = data; // status: 'paid' | 'failed'

    if (!orderNum || !paymentId || !status) {
      return NextResponse.json({ error: 'orderNum, paymentId, and status are required' }, { status: 400 });
    }

    if (status !== 'paid' && status !== 'failed') {
      return NextResponse.json({ error: "status must be 'paid' or 'failed'" }, { status: 400 });
    }

    const orders = readDb<Order[]>(ORDERS_FILE, []);
    const products = readDb<Product[]>(PRODUCTS_FILE, []);
    const movementsRaw = readDb<Array<{ id: number; productId: number; type: string; qty: number; prevStock: number; newStock: number; reference: string; note: string; createdAt: string }>>(
      MOVEMENTS_FILE,
      []
    );

    const order = orders.find(o => o.num === orderNum);
    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    // Idempotency: same paymentId already processed
    if (order.paymentId === paymentId) {
      return NextResponse.json(order, { status: 200 });
    }

    const now = new Date().toISOString();

    if (status === 'failed') {
      order.status = 'failed' as Order['status'];
      order.paymentId = paymentId;
      order.updatedAt = now;
      order.events.push({ s: 'Payment failed', at: now });

      const idx = orders.findIndex(o => o.num === orderNum);
      orders[idx] = order;
      writeDb(ORDERS_FILE, orders);
      return NextResponse.json(order, { status: 200 });
    }

    // status === 'paid'
    // Verify stock availability before deducting
    let anyInsufficient = false;
    for (const item of order.items) {
      const p = products.find(x => x.id === item.productId);
      if (!p || p.stock < item.qty) {
        anyInsufficient = true;
        break;
      }
    }
    if (anyInsufficient) {
      order.status = 'cancelled' as Order['status'];
      order.paymentId = paymentId;
      order.updatedAt = now;
      order.events.push({ s: 'Payment failed - insufficient stock', at: now });

      const idx = orders.findIndex(o => o.num === orderNum);
      orders[idx] = order;
      writeDb(ORDERS_FILE, orders);
      return NextResponse.json(
        { error: 'Insufficient stock at payment time', order },
        { status: 409 }
      );
    }

    // Deduct stock atomically
    const productsUpdated = products.map(p => {
      const item = order.items.find(i => i.productId === p.id);
      if (!item) return p;
      const prev = p.stock;
      p.stock = Math.max(0, prev - item.qty);
      return p;
    });
    writeDb(PRODUCTS_FILE, productsUpdated);

    // Record sale movements
    const nowMs = Date.now();
    const newMovements = order.items.map((item, i) => {
      const p = products.find(x => x.id === item.productId)!;
      return {
        id: nextId(movementsRaw) + i,
        productId: item.productId,
        type: 'sale' as const,
        qty: item.qty,
        prevStock: p.stock + item.qty,
        newStock: p.stock,
        reference: order.num,
        note: 'Payment verified - stock deducted',
        createdAt: now,
      };
    });
    writeDb(MOVEMENTS_FILE, [...newMovements, ...movementsRaw]);

    order.status = 'paid';
    order.paymentId = paymentId;
    order.updatedAt = now;
    order.events.push({ s: 'Payment verified', at: now });

    const idx = orders.findIndex(o => o.num === orderNum);
    orders[idx] = order;
    writeDb(ORDERS_FILE, orders);

    return NextResponse.json(order, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
