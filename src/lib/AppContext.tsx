'use client';

import { createContext, useContext, useState, useEffect, ReactNode, Dispatch, SetStateAction } from 'react';
import type { Product, Booking, Order, Lead, Promo, Campaign, Content } from '@/lib/types';
import { seedProducts, PRICES, PROMO_CODES, CAMPAIGNS } from '@/lib/utils';

interface CartItem {
  id: number;
  qty: number;
}

const STORAGE_KEY = 'ts2_';

function getStorage<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') return defaultValue;
  try {
    const item = localStorage.getItem(STORAGE_KEY + key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function setStorage(key: string, value: unknown): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY + key, JSON.stringify(value));
  } catch {}
}

interface AppContextType {
  products: Product[];
  setProducts: (p: Product[]) => void;
  cart: CartItem[];
  addToCart: (id: number) => void;
  chg: (id: number, d: number) => void;
  toggleCart: () => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  promoApplied: Promo | null;
  applyPromo: (code: string) => void;
  orders: Order[];
  checkout: (data: { name: string; phone: string; email: string; address: string }) => void;
  trackOrder: (num: string, phone: string) => Order | null;
  bookings: Booking[];
  bookSession: (data: Booking) => void;
  leads: Lead[];
  setLeads: (l: Lead[]) => void;
  submitLead: (data: { name: string; phone: string; email: string; problem: string; section: string }) => void;
  content: Content;
  setContent: (c: Content) => void;
  saveContent: (c: Partial<Content>) => void;
  promos: Promo[];
  setPromos: (p: Promo[]) => void;
  campaigns: Campaign[];
  setCampaigns: (c: Campaign[]) => void;
  toast: { message: string; visible: boolean };
  setToast: Dispatch<SetStateAction<{ message: string; visible: boolean }>>;
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(() => getStorage('products', seedProducts()));
  const [cart, setCart] = useState<CartItem[]>(() => getStorage('cart', []));
  const [promos, setPromos] = useState<Promo[]>(() => getStorage('promos', PROMO_CODES));
  const [campaigns, setCampaigns] = useState<Campaign[]>(() => getStorage('campaigns', CAMPAIGNS));
  const [orders, setOrders] = useState<Order[]>(() => getStorage('orders', []));
  const [bookings, setBookings] = useState<Booking[]>(() => getStorage('bookings', []));
  const [leads, setLeads] = useState<Lead[]>(() => getStorage('leads', []));
  const [content, setContent] = useState<Content>(() => getStorage('content', {
    note: 'Keep your words soft this week. Mercury asks for patience.',
    aries: 'Energy is high today. Start the task you have been avoiding.',
  }));
  const [promoApplied, setPromoApplied] = useState<Promo | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState({ message: '', visible: false });

  useEffect(() => setStorage('products', products), [products]);
  useEffect(() => setStorage('cart', cart), [cart]);
  useEffect(() => setStorage('promos', promos), [promos]);
  useEffect(() => setStorage('campaigns', campaigns), [campaigns]);
  useEffect(() => setStorage('orders', orders), [orders]);
  useEffect(() => setStorage('bookings', bookings), [bookings]);
  useEffect(() => setStorage('leads', leads), [leads]);
  useEffect(() => setStorage('content', content), [content]);

  const addToCart = (id: number) => {
    const p = products.find(x => x.id === id);
    if (!p || p.stock === 0) return;
    setCart(prev => {
      const it = prev.find(x => x.id === id);
      if (it && it.qty >= p.stock) {
        setToast({ message: 'No more stock of this item.', visible: true });
        return prev;
      }
      if (it) return prev.map(x => x.id === id ? { ...x, qty: x.qty + 1 } : x);
      setToast({ message: p.name + ' added to your basket.', visible: true });
      return [...prev, { id, qty: 1 }];
    });
  };

  const chg = (id: number, d: number) => {
    setCart(prev => {
      const it = prev.find(x => x.id === id);
      if (!it) return prev;
      const p = products.find(x => x.id === id);
      if (d > 0 && p && it.qty >= p.stock) {
        setToast({ message: 'No more stock of this item.', visible: true });
        return prev;
      }
      const newQty = it.qty + d;
      if (newQty <= 0) return prev.filter(x => x.id !== id);
      return prev.map(x => x.id === id ? { ...x, qty: newQty } : x);
    });
  };

  const toggleCart = () => setCartOpen(!cartOpen);

  const calc = () => {
    const sub = cart.reduce((s, i) => s + (products.find(x => x.id === i.id)?.price ?? 0) * i.qty, 0);
    let disc = 0;
    if (promoApplied && sub >= promoApplied.min) {
      disc = promoApplied.type === 'percent' ? Math.round(sub * promoApplied.value / 100) : Math.min(sub, promoApplied.value);
    }
    const ship = (sub === 0 || sub - disc >= 999) ? 0 : 79;
    return { sub, disc, ship, total: Math.max(0, sub - disc + ship) };
  };

  const applyPromo = (code: string) => {
    const c = code.trim().toUpperCase();
    const p = promos.find(x => x.code === c && x.active);
    if (!p) {
      setPromoApplied(null);
      setToast({ message: 'Invalid or inactive code.', visible: true });
      return;
    }
    const t = calc();
    if (t.sub < p.min) {
      setPromoApplied(null);
      setToast({ message: 'Minimum order ₹' + p.min.toLocaleString('en-IN') + ' for this code.', visible: true });
      return;
    }
    setPromoApplied(p);
    setToast({ message: 'Code applied.', visible: true });
  };

  const checkout = (data: { name: string; phone: string; email: string; address: string }) => {
    if (!cart.length) {
      setToast({ message: 'Your basket is empty.', visible: true });
      return;
    }
    if (!data.name || !data.phone) {
      setToast({ message: 'Name and mobile are required.', visible: true });
      return;
    }
    const t = calc();
    const num = 'TS-2026-' + String(orders.length + 1).padStart(4, '0');
    const now = new Date().toLocaleString('en-IN');

    const newOrder: Order = {
      num,
      idempotencyKey: num,
      name: data.name,
      phone: data.phone,
      email: data.email,
      address: data.address,
      items: cart.map(i => { const p = products.find(x => x.id === i.id); return { productId: p?.id ?? 0, name: p?.name || 'Unknown', sku: p?.sku || '', qty: i.qty, price: p?.price ?? 0 }; }),
      subtotal: t.sub,
      discount: t.disc,
      shipping: t.ship,
      total: t.total,
      promo: promoApplied && t.disc ? promoApplied.code : '',
      paymentId: null,
      status: 'paid',
      awb: '',
      events: [{ s: 'Order placed', at: now }, { s: 'Payment verified', at: now }],
      createdAt: now,
      updatedAt: now,
    };

    setOrders(prev => [newOrder, ...prev]);
    cart.forEach(i => {
      const idx = products.findIndex(x => x.id === i.id);
      if (idx >= 0) products[idx].stock = Math.max(0, products[idx].stock - i.qty);
    });
    if (promoApplied && t.disc) {
      setPromos(prev => prev.map(x => x.code === promoApplied?.code ? { ...x, used: (x.used || 0) + 1 } : x));
    }
    setCart([]);
    setPromoApplied(null);
    setCartOpen(false);
    setToast({ message: 'Order ' + num + ' placed (₹' + t.total.toLocaleString('en-IN') + ').', visible: true });
  };

  const trackOrder = (num: string, phone: string): Order | null => {
    return orders.find(x => x.num === num && x.phone === phone) || null;
  };

  const bookSession = (data: Booking) => {
    const prices = PRICES as any;
    const price = prices[data.service]?.[data.dur] || 0;
    setBookings(prev => [{ ...data, amount: price, status: 'paid (demo)' }, ...prev]);
    setToast({ message: 'Booking confirmed (demo). Payment page opens in production.', visible: true });
  };

  const submitLead = (data: { name: string; phone: string; email: string; problem: string; section: string }) => {
    setLeads(prev => [{ id: Date.now(), ...data, status: 'new', at: new Date().toISOString(), createdAt: new Date().toISOString() }, ...prev]);
    setToast({ message: 'Received. I will reply within 24 hours.', visible: true });
  };

  const saveContent = (c: Partial<Content>) => {
    setContent(prev => ({ ...prev, ...c } as Content));
    setToast({ message: 'Content saved.', visible: true });
  };

  const value: AppContextType = {
    products, setProducts, cart, addToCart, chg, toggleCart, cartOpen, setCartOpen,
    promoApplied, applyPromo, orders, checkout, trackOrder,
    bookings, bookSession, leads, setLeads, submitLead, content, setContent, saveContent,
    promos, setPromos, campaigns, setCampaigns, toast, setToast,
    currentPage: '', setCurrentPage: () => {},
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}