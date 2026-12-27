export type ProductBadge = 'New' | 'Bestseller' | null;

export type SkinType = 'Normal' | 'Dry' | 'Oily' | 'Combination' | 'Sensitive';

export type SkinGoal =
  | 'Hydration'
  | 'Radiance'
  | 'Uneven Skin Tone'
  | 'Oil Control'
  | 'Skin Barrier Support';

export type ProductDepartment = 'Skincare' | 'Cosmetics';

export type ProductArtworkVariant =
  | 'photo-serum'
  | 'photo-cream'
  | 'photo-cosmetics'
  | 'photo-texture'
  | 'studio-dropper'
  | 'studio-jar'
  | 'studio-pump'
  | 'studio-tube'
  | 'studio-essence'
  | 'studio-tint'
  | 'studio-blush'
  | 'studio-foundation'
  | 'studio-oil'
  | 'studio-toner'
  | 'studio-gel';

export interface ProductShade {
  id: string;
  name: string;
  hex: string;
  inStock: boolean;
  tintOverlay?: string;
}

export interface ProductFAQ {
  q: string;
  a: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  department: ProductDepartment;
  category: string;
  price: number;
  originalPrice?: number;
  badge: ProductBadge;
  size: string;
  stock: number;
  shortDescription: string;
  description: string;
  image: string;
  secondaryImage: string;
  artworkVariant: ProductArtworkVariant;
  accentHex?: string;
  shades?: ProductShade[];
  skinTypes: SkinType[];
  goals: SkinGoal[];
  benefits: string[];
  keyIngredients: { name: string; role: string }[];
  howToUse: string;
  faqs: ProductFAQ[];
  featured?: boolean;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  imagePosition?: string;
  department: 'Skincare' | 'Cosmetics' | 'All';
  filterKey: string;
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  slug: string;
  image: string;
  artworkVariant: ProductArtworkVariant;
  accentHex?: string;
  price: number;
  size: string;
  shadeId?: string;
  shadeName?: string;
  shadeHex?: string;
  quantity: number;
}

export type OrderStatus =
  | 'Pending Confirmation'
  | 'Processing'
  | 'Shipped'
  | 'Delivered'
  | 'Cancelled';

export interface OrderCustomer {
  fullName: string;
  phone: string;
  email?: string;
  address: string;
  district: string;
  notes?: string;
}

export interface Order {
  id: string;
  reference: string;
  createdAt: string;
  customer: OrderCustomer;
  items: CartItem[];
  subtotal: number;
  discount: number;
  couponCode?: string;
  deliveryCharge: number;
  total: number;
  paymentMethod: 'Cash on Delivery';
  status: OrderStatus;
}

export interface Coupon {
  id: string;
  code: string;
  type: 'percent' | 'fixed';
  value: number;
  minOrder: number;
  active: boolean;
  label: string;
}

export interface Review {
  id: string;
  customerName: string;
  location: string;
  productName: string;
  rating: number;
  text: string;
  sampleLabel: string;
}

export interface SiteContent {
  announcementMessages: string[];
  freeDeliveryThreshold: number;
  standardDeliveryFee: number;
  heroEyebrow: string;
  heroHeadlineLine1: string;
  heroHeadlineItalic: string;
  heroSubtitle: string;
  brandStatement: string;
  scienceHeadline: string;
  scienceSubtitle: string;
  founderName: string;
  founderRole: string;
  founderHeadline: string;
  founderVision: string;
  founderBio: string[];
  founderQuote: string;
  seoTitle: string;
  seoDescription: string;
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
}
