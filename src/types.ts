export type ProductCategory =
  | 'Shirts'
  | 'Pants'
  | 'Katua'
  | 'Panjabi';

export type GarmentShape =
  | 'drop-shoulder'
  | 'overshirt'
  | 'formal-shirt'
  | 'cuban-shirt'
  | 'panjabi'
  | 'katua'
  | 'trousers';

export interface ProductColorOption {
  name: string;
  hex: string;
  image?: string;
  imageFilter?: string;
}

export interface ProductSizeSpec {
  size: string;
  chestOrWaist: string;
  length: string;
  shoulderOrInseam: string;
}

export interface ProductReview {
  id: string;
  author: string;
  location: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  compareAtPrice?: number;
  image?: string;
  secondaryImage?: string;
  imageFilter?: string;
  illustrationShape: GarmentShape;
  defaultColorHex: string;
  colors: ProductColorOption[];
  sizes: string[];
  tag?: string;
  fabric: string;
  gsmOrWeight: string;
  fit: string;
  care: string;
  description: string;
  stock: number;
  sizeSpecs: ProductSizeSpec[];
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  category: ProductCategory;
  price: number;
  image?: string;
  imageFilter?: string;
  illustrationShape: GarmentShape;
  colorName: string;
  colorHex: string;
  size: string;
  quantity: number;
}

export type DeliveryZone = 'inside-dhaka' | 'outside-dhaka';

export type PaymentMethod = 'Cash on Delivery' | 'bKash' | 'Nagad' | 'Card';

export type OrderStatus =
  | 'Confirmed'
  | 'Packed'
  | 'Out for Delivery'
  | 'Delivered'
  | 'Cancelled';

export interface OrderRecord {
  id: string;
  createdAt: string;
  customerName: string;
  phone: string;
  address: string;
  area: string;
  deliveryZone: DeliveryZone;
  paymentMethod: PaymentMethod;
  couponCode?: string;
  comboDiscount?: number;
  discountAmount: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: OrderStatus;
  items: CartItem[];
  note?: string;
}
