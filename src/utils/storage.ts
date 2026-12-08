import { CartItem, OrderRecord, OrderStatus, ProductReview } from '../types';

const CART_KEY = 'bazeline_cart_v1';
const ORDERS_KEY = 'bazeline_orders_v1';
const WISHLIST_KEY = 'bazeline_wishlist_v1';
const RECENT_KEY = 'bazeline_recent_v1';
const REVIEWS_KEY = 'bazeline_reviews_v1';

const SEED_ORDERS: OrderRecord[] = [
  {
    id: 'BL-2026-1001',
    createdAt: '2026-12-06T14:30:00.000Z',
    customerName: 'Tanvir Ahmed',
    phone: '01712345678',
    address: 'House 24, Road 11, Banani',
    area: 'Banani, Dhaka',
    deliveryZone: 'inside-dhaka',
    paymentMethod: 'Cash on Delivery',
    comboDiscount: 200,
    discountAmount: 0,
    subtotal: 2540,
    deliveryFee: 0,
    total: 2340,
    status: 'Out for Delivery',
    items: [
      {
        key: 'radiant-jet-black_Jet Black_L',
        productId: 'radiant-jet-black',
        name: 'RADIANT Jet Black Textured Double-Pocket Overshirt',
        category: 'Shirts',
        price: 1290,
        image: '/src/assets/images/model_overshirt_black_1796713770373.jpg',
        illustrationShape: 'overshirt',
        colorName: 'Jet Black',
        colorHex: '#18181B',
        size: 'L',
        quantity: 1,
      },
      {
        key: 'radiant-slate-blue_Slate Blue_L',
        productId: 'radiant-slate-blue',
        name: 'RADIANT Slate Blue Textured Double-Pocket Shirt',
        category: 'Shirts',
        price: 1250,
        illustrationShape: 'overshirt',
        colorName: 'Slate Blue',
        colorHex: '#46617A',
        size: 'L',
        quantity: 1,
      },
    ],
  },
];

const DEFAULT_REVIEWS: Record<string, ProductReview[]> = {
  'radiant-jet-black': [
    {
      id: 'rev-1',
      author: 'Rafiqul Islam',
      location: 'Uttara, Dhaka',
      rating: 5,
      comment:
        'Fabric texture is genuinely heavy and breathable. Looks super clean layered over a white tee.',
      date: '2026-11-28',
      verified: true,
    },
    {
      id: 'rev-2',
      author: 'Nafis Chowdhury',
      location: 'Chattogram',
      rating: 5,
      comment: 'Size L fits true to the chart. Delivery arrived in 48 hours via Cash on Delivery.',
      date: '2026-12-01',
      verified: true,
    },
  ],
  'luxury-supremacy-black': [
    {
      id: 'rev-3',
      author: 'Mehedi Hasan',
      location: 'Dhanmondi, Dhaka',
      rating: 5,
      comment:
        'Great executive sheen and collar stiffness. Unbeatable value at the Tk 990 sale price.',
      date: '2026-12-03',
      verified: true,
    },
  ],
};

export function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

export function saveCart(items: CartItem[]): void {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  } catch {
    // ignore storage quota errors
  }
}

export function loadWishlist(): string[] {
  try {
    const raw = localStorage.getItem(WISHLIST_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export function saveWishlist(ids: string[]): void {
  try {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(ids));
  } catch {
    // ignore
  }
}

export function loadRecentlyViewed(): string[] {
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export function saveRecentlyViewed(ids: string[]): void {
  try {
    localStorage.setItem(RECENT_KEY, JSON.stringify(ids));
  } catch {
    // ignore
  }
}

export function loadReviewsMap(): Record<string, ProductReview[]> {
  try {
    const raw = localStorage.getItem(REVIEWS_KEY);
    return raw ? (JSON.parse(raw) as Record<string, ProductReview[]>) : DEFAULT_REVIEWS;
  } catch {
    return DEFAULT_REVIEWS;
  }
}

export function saveReviewForProduct(
  productId: string,
  review: ProductReview
): Record<string, ProductReview[]> {
  const current = loadReviewsMap();
  const existing = current[productId] || [];
  const updated = {
    ...current,
    [productId]: [review, ...existing],
  };
  try {
    localStorage.setItem(REVIEWS_KEY, JSON.stringify(updated));
  } catch {
    // ignore
  }
  return updated;
}

export function loadOrders(): OrderRecord[] {
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    if (!raw) {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(SEED_ORDERS));
      return SEED_ORDERS;
    }
    return JSON.parse(raw) as OrderRecord[];
  } catch {
    return SEED_ORDERS;
  }
}

export function saveOrder(order: OrderRecord): OrderRecord[] {
  const current = loadOrders();
  const updated = [order, ...current];
  try {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(updated));
  } catch {
    // ignore
  }
  return updated;
}

export function updateOrderStatus(orderId: string, status: OrderStatus): OrderRecord[] {
  const current = loadOrders();
  const updated = current.map((o) => (o.id === orderId ? { ...o, status } : o));
  try {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(updated));
  } catch {
    // ignore
  }
  return updated;
}

/**
 * Automatic Wardrobe Combo Discount:
 * - Buy 2+ Shirts/Overshirts -> Save Tk 200
 * - Buy 3+ total pieces (Mix & Match) -> Save 10% (or Tk 200, whichever is higher)
 */
export function calculateComboDiscount(items: CartItem[]): {
  amount: number;
  label: string | null;
} {
  const totalQty = items.reduce((s, i) => s + i.quantity, 0);
  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const shirtQty = items
    .filter((i) => i.category === 'Shirts')
    .reduce((s, i) => s + i.quantity, 0);

  if (totalQty >= 3) {
    const tenPct = Math.round(subtotal * 0.1);
    if (tenPct >= 200) {
      return { amount: tenPct, label: '3+ Wardrobe Combo (10% Off)' };
    }
  }
  if (shirtQty >= 2) {
    return { amount: 200, label: '2+ Overshirt/Shirt Combo (Tk 200 Off)' };
  }
  if (totalQty >= 3) {
    return { amount: 200, label: '3+ Wardrobe Combo (Tk 200 Off)' };
  }
  return { amount: 0, label: null };
}

export function buildWhatsAppOrderUrl(message: string): string {
  return `https://wa.me/8801700000000?text=${encodeURIComponent(message)}`;
}

export function formatBDT(amount: number): string {
  return `Tk ${amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
