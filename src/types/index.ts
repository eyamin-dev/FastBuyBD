export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  /** Short marketing line shown on the category page header. */
  tagline: string;
}

export interface Store {
  id: string;
  name: string;
  slug: string;
  logo: string;
  cover: string;
  location: string;
  rating: number;
  deliveryTime: string;
  description: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  /** Category slug — see `categories`. */
  category: string;
  /** Store display name, denormalised for fast rendering on cards. */
  store: string;
  storeId: string;
  storeSlug: string;
  image: string;
  gallery: string[];
  /** Current selling price in BDT. */
  price: number;
  /** Price before discount in BDT. Equal to `price` when there is no offer. */
  originalPrice: number;
  /** Whole-number percentage, 0 when there is no offer. */
  discount: number;
  rating: number;
  reviews: number;
  unit: string;
  description: string;
  tags: string[];
  available: boolean;
  popular: boolean;
}

export interface CartItem {
  productId: string;
  name: string;
  slug: string;
  image: string;
  store: string;
  storeId: string;
  unit: string;
  price: number;
  originalPrice: number;
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  createdAt: string;
}

export type SubscriptionStatus = 'none' | 'trial' | 'expired' | 'active';

export interface Subscription {
  status: SubscriptionStatus;
  /** ISO timestamp when the 1-day trial started. */
  trialStartedAt: string | null;
  /** ISO timestamp when the trial ends. */
  trialEndsAt: string | null;
  /** ISO timestamp of the demo paid subscription. */
  subscribedAt: string | null;
  pricePerMonth: number;
}

export type PaymentMethod = 'cod' | 'card' | 'mobile';

export interface DeliveryDetails {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  area: string;
  note?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  delivery: DeliveryDetails;
  paymentMethod: PaymentMethod;
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  placedAt: string;
}

export type SortOption =
  | 'popular'
  | 'price-asc'
  | 'price-desc'
  | 'discount'
  | 'rating';
