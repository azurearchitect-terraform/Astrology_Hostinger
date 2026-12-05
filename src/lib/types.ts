export interface Product {
  id: number;
  sku: string;
  name: string;
  description: string;
  cat: string;
  category: string;
  price: number;          // regular price
  compare: number;        // original/strike-through price
  discountedPrice: number | null; // sale price override
  stock: number;
  weight: number;         // grams
  dimensions: string;     // e.g. "10x10x5 cm"
  images: string[];       // image URLs
  featured: boolean;
  active: boolean;
  variations?: Array<{ name: string; options: string[] }>;
}

export interface CartItem {
  id: number;
  sku?: string;
  qty: number;
}

export interface Booking {
  id?: number;
  service: string;
  readingType?: string;
  dur: number;
  date: string;
  slot: string;
  name: string;
  phone: string;
  email: string;
  question: string;
  paymentMethod?: string;
  paymentStatus?: string;
  amount: number;
  status?: string;
  createdAt?: string;
}

export interface InventoryMovement {
  id: number;
  productId: number;
  type: 'sale' | 'restock' | 'adjustment' | 'refund';
  qty: number;
  prevStock: number;
  newStock: number;
  reference: string;      // order number or 'manual'
  note: string;
  createdAt: string;
}

export interface OrderItem {
  productId: number;
  name: string;
  sku: string;
  qty: number;
  price: number;
}

export interface Order {
  num: string;
  idempotencyKey: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  promo: string;
  paymentId: string | null;
  status: 'pending' | 'paid' | 'packed' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';
  awb: string;
  events: { s: string; at: string }[];
  createdAt: string;
  updatedAt: string;
}

export interface Lead {
  id: number;
  name: string;
  phone: string;
  email: string;
  problem: string;
  section: string;
  status: 'new' | 'contacted' | 'closed';
  createdAt: string;
}

export interface Promo {
  code: string;
  type: 'percent' | 'flat';
  value: number;
  min: number;
  used: number;
  active: boolean;
}

export interface Campaign {
  name: string;
  code: string;
  start: string;
  end: string;
  benefit?: string;
  active?: boolean;
}

export interface Content {
  note: string;
  aries: string;
  [key: string]: string;
}

export interface TantraInquiry {
  id: number;
  name: string;
  email: string;
  phone?: string;
  interest: string;
  message: string;
  consent: boolean;
  status: 'new' | 'contacted' | 'closed';
  createdAt: string;
}

export interface VastuInquiry {
  id: number;
  name: string;
  email: string;
  phone?: string;
  service: string;
  propertyType: string;
  message: string;
  floorPlanUrl?: string;
  floorPlanName?: string;
  consent: boolean;
  status: 'new' | 'contacted' | 'closed';
  createdAt: string;
}

export interface HoodooInquiry {
  id: number;
  name: string;
  email: string;
  phone?: string;
  interest: string;
  message: string;
  consent: boolean;
  ethicsAck: boolean;
  status: 'new' | 'contacted' | 'closed';
  createdAt: string;
}

export interface DemonologyInquiry {
  id: number;
  name: string;
  email: string;
  phone?: string;
  interest: string;
  message: string;
  consent: boolean;
  status: 'new' | 'contacted' | 'closed';
  createdAt: string;
}

export interface TantraContent {
  hero: {
    headline: string;
    subheading: string;
    proofLine: string;
  };
  whatIsTantra: {
    paragraphs: string[];
    keyIdeas: string[];
  };
  corePractices: Array<{
    icon: string;
    title: string;
    description: string;
  }>;
  yantrasMantras: {
    left: {
      title: string;
      description: string;
      yantraSvg: string;
    };
    right: Array<{
      mantra: string;
      transliteration: string;
      meaning: string;
    }>;
  };
  howWeCanHelp: Array<{
    title: string;
    description: string;
    interestValue: string;
  }>;
  process: Array<{
    step: number;
    title: string;
    description: string;
  }>;
  testimonials: Array<{
    quote: string;
    name: string;
    location: string;
  }>;
  faqs: Array<{
    question: string;
    answer: string;
  }>;
}