export type Locale = "en" | "bn";

export type GurCategory = "Patali Gur" | "Jhola Gur" | "Powder Gur" | "Gift Box" | string;

export interface BrandCollection {
  id: string;
  brand: string;
  name: string;
  nameBn: string;
  tagline: string;
  description: string;
  descriptionBn: string;
  status: "active" | "upcoming";
}

export interface ProductVariant {
  id: string;
  weight: string;
  weightGrams: number;
  price: number;
  compareAtPrice?: number;
  stock: number;
  sku: string;
}

export interface Product {
  id: string;
  slug: string;
  collectionId: string;
  category: GurCategory;
  name: string;
  nameBn: string;
  shortDescription: string;
  shortDescriptionBn: string;
  description: string;
  descriptionBn: string;
  tastingNotes: string[];
  texture: string;
  ingredients: string;
  origin: string;
  storage: string;
  shelfLife: string;
  shippingEstimate: string;
  image: string;
  gallery: string[];
  featured: boolean;
  visible: boolean;
  lowStockThreshold: number;
  variants: ProductVariant[];
  harvestSeason: string;
  badge?: string;
}

export interface Review {
  id: string;
  productSlug: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  comment: string;
  commentBn?: string;
  verifiedLabel: string;
  isSamplePreview: boolean;
}

export interface JournalArticle {
  slug: string;
  category: "Recipes" | "Storage" | "Culture";
  categoryBn: string;
  title: string;
  titleBn: string;
  excerpt: string;
  excerptBn: string;
  readTime: string;
  publishedAt: string;
  image: string;
  author: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
}

export type OrderStatus =
  | "Pending"
  | "Confirmed"
  | "Packed"
  | "Shipped"
  | "Delivered"
  | "Cancelled";

export type PaymentMethod = "COD" | "bKash" | "Nagad" | "SSLCommerz";

export type DeliveryZone = "Dhaka Metro" | "Dhaka Suburbs" | "Outside Dhaka";

export interface OrderItem {
  productId: string;
  productName: string;
  variantId: string;
  weight: string;
  unitPrice: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  createdAt: string;
  customerName: string;
  phone: string;
  address: string;
  district: string;
  deliveryZone: DeliveryZone;
  paymentMethod: PaymentMethod;
  paymentStatus: "Pending" | "Paid" | "COD Due";
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  couponCode?: string;
  total: number;
  notes?: string;
  isSeedData?: boolean;
}

export interface Coupon {
  id: string;
  code: string;
  type: "percent" | "fixed";
  value: number;
  minOrder: number;
  active: boolean;
  uses: number;
  description: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface StoreSettings {
  brandName: string;
  parentBrand: string;
  domain: string;
  whatsappDisplay: string;
  whatsappHref: string;
  supportPhone: string;
  supportEmail: string;
  deliveryFees: Record<DeliveryZone, number>;
  freeDeliveryThreshold: number;
}
