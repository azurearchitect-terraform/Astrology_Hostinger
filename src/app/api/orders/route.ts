import { NextRequest, NextResponse } from 'next/server';
import { readDb, writeDb } from '@/lib/db';
import type { Order, OrderItem, Product } from '@/lib/types';
import { money } from '@/lib/utils';

const ORDERS_FILE = 'orders.json';
const PRODUCTS_FILE = 'products.json';
const MOVEMENTS_FILE = 'inventory-movements.json';

const SHIPPING_THRESHOLD = 999;
const SHIPPING_FEE = 79;

function nextId<T extends { id?: number }>(items: T[]): number {
  return items.length > 0 ? Math.max(...items.map(i => Number(i.id || 0))) + 1 : 1;
}

function generateOrderNum(): string {
  return 'TS-2026-' + String(Date.now() % 10000).padStart(4, '0');
}

function nowIso(): string {
  return new Date().toISOString();
}

function calcShipping(subtotal: number): number {
  if (subtotal === 0 || subtotal >= SHIPPING_THRESHOLD) return 0;
  return SHIPPING_FEE;
}

function buildOrderItems(
  cartItems: { id: number; qty: number }[],
  products: Product[]
): { items: OrderItem[]; subtotal: number; stockOk: boolean; insufficient: string[] } {
  let subtotal = 0;
  const items: OrderItem[] = [];
  const insufficient: string[] = [];
  let stockOk = true;

  for (const ci of cartItems) {
    const p = products.find(x => x.id === ci.id);
    if (!p) continue;
    const unitPrice = p.discountedPrice != null ? p.discountedPrice : p.price;
    const lineTotal = unitPrice * ci.qty;
    subtotal += lineTotal;

    if (p.stock < ci.qty) {
      stockOk = false;
      insufficient.push(p.name);
    }

    items.push({
      productId: p.id,
      name: p.name,
      sku: p.sku,
      qty: ci.qty,
      price: unitPrice,
    });
  }

  return { items, subtotal, stockOk, insufficient };
}

export async function GET(req: NextRequest) {
  try {
    const orders = readDb<Order[]>(ORDERS_FILE, []);
    const url = new URL(req.url);
    const num = url.searchParams.get('num');
    const phone = url.searchParams.get('phone');
    const status = url.searchParams.get('status');

    let filtered = orders;
    if (num && phone) {
      const o = orders.find(x => x.num === num && x.phone === phone);
      if (!o) {
        return NextResponse.json({ error: 'Order not found' }, { status: 404 });
      }
      return NextResponse.json(o);
    }
    if (status) {
      filtered = filtered.filter(o => o.status === status);
    }

    // newest first
    filtered = [...filtered].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    return NextResponse.json(filtered);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to load orders' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const { items: cartItems, idempotencyKey, name, phone, email, address, promo } = data;

    if (!idempotencyKey) {
      return NextResponse.json({ error: 'Idempotency key is required' }, { status: 400 });
    }
    if (!name || !phone || !cartItems || !Array.isArray(cartItems) || cartItems.length === 0) {
      return NextResponse.json({ error: 'Name, phone, and items are required' }, { status: 400 });
    }

    const orders = readDb<Order[]>(ORDERS_FILE, []);
    const products = readDb<Product[]>(PRODUCTS_FILE, []);

    // Idempotency: return existing order if key already used
    const existing = orders.find(o => o.idempotencyKey === idempotencyKey);
    if (existing) {
      return NextResponse.json(existing, { status: 200 });
    }

    // Backend-calculated pricing from cart + current product prices
    const { items, subtotal, stockOk, insufficient } = buildOrderItems(cartItems, products);
    if (!stockOk) {
      return NextResponse.json(
        { error: 'Insufficient stock', insufficient },
        { status: 409 }
      );
    }

    // Promo validation (server-side)
    let discount = 0;
    let promoCode = '';
    if (promo) {
      const promos = readDb<Array<{ code: string; type: string; value: number; min: number; active: boolean }>>(
        'promos.json',
        []
      );
      const p = promos.find(x => x.code === String(promo).toUpperCase() && x.active);
      if (p && subtotal >= p.min) {
        discount =
          p.type === 'percent'
            ? Math.round((subtotal * p.value) / 100)
            : Math.min(subtotal, p.value);
        promoCode = p.code;
      }
    }

    const shipping = calcShipping(subtotal - discount);
    const total = Math.max(0, subtotal - discount + shipping);

    const num = generateOrderNum();
    const now = nowIso();

    const order: Order = {
      num,
      idempotencyKey,
      name: String(name),
      phone: String(phone),
      email: String(email || ''),
      address: String(address || ''),
      items,
      subtotal,
      discount,
      shipping,
      total,
      promo: promoCode,
      paymentId: null,
      status: 'pending',
      awb: '',
      events: [{ s: 'Order placed', at: now }],
      createdAt: now,
      updatedAt: now,
    };

    const updated = [order, ...orders];
    writeDb(ORDERS_FILE, updated);

    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const data = await req.json();
    const { num, status, awb, paymentId } = data;

    if (!num) {
      return NextResponse.json({ error: 'Order number is required' }, { status: 400 });
    }

    const orders = readDb<Order[]>(ORDERS_FILE, []);
    const products = readDb<Product[]>(PRODUCTS_FILE, []);
    const movementsRaw = readDb<Array<{ id: number; productId: number; type: string; qty: number; prevStock: number; newStock: number; reference: string; note: string; createdAt: string }>>(
      MOVEMENTS_FILE,
      []
    );

    const idx = orders.findIndex(o => o.num === num);
    if (idx < 0) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    const order = orders[idx];
    const now = nowIso();

    // Stock deduction on payment
    if (status === 'paid' && order.status !== 'paid') {
      let anyInsufficient = false;
      for (const item of order.items) {
        const p = products.find(x => x.id === item.productId);
        if (!p || p.stock < item.qty) {
          anyInsufficient = true;
          break;
        }
      }
      if (anyInsufficient) {
        return NextResponse.json(
          { error: 'Insufficient stock at payment time' },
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
      const newMovements = order.items.map(item => {
        const p = products.find(x => x.id === item.productId)!;
        return {
          id: nextId(movementsRaw),
          productId: item.productId,
          type: 'sale' as const,
          qty: item.qty,
          prevStock: p.stock + item.qty,
          newStock: p.stock,
          reference: num,
          note: 'Payment verified - stock deducted',
          createdAt: now,
        };
      });
      writeDb(MOVEMENTS_FILE, [...newMovements, ...movementsRaw]);

      order.status = 'paid';
      order.paymentId = paymentId || null;
      order.updatedAt = now;
      order.events.push({ s: 'Payment verified', at: now });
    }

    // Status transition
    if (status && status !== order.status) {
      const prevStatus = order.status;
      order.status = status as Order['status'];
      order.updatedAt = now;

      // Restore stock on cancel/refund
      if ((status === 'cancelled' || status === 'refunded') && prevStatus === 'paid') {
        const productsUpdated = products.map(p => {
          const item = order.items.find(i => i.productId === p.id);
          if (!item) return p;
          const prev = p.stock;
          p.stock = prev + item.qty;
          return p;
        });
        writeDb(PRODUCTS_FILE, productsUpdated);

        const restoreMovements = order.items.map(item => {
          const p = products.find(x => x.id === item.productId)!;
          return {
            id: nextId(movementsRaw),
            productId: item.productId,
            type: 'refund' as const,
            qty: item.qty,
            prevStock: p.stock - item.qty,
            newStock: p.stock,
            reference: num,
            note: `Order ${prevStatus} → ${status} - stock restored`,
            createdAt: now,
          };
        });
        writeDb(MOVEMENTS_FILE, [...restoreMovements, ...movementsRaw]);

        order.events.push({ s: status.charAt(0).toUpperCase() + status.slice(1), at: now });
      } else {
        const label = status.charAt(0).toUpperCase() + status.slice(1);
        if (!order.events.find(e => e.s === label)) {
          order.events.push({ s: label, at: now });
        }
      }
    }

    if (awb && !order.awb) {
      order.awb = awb;
    }

    orders[idx] = order;
    writeDb(ORDERS_FILE, orders);

    return NextResponse.json(order);
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
