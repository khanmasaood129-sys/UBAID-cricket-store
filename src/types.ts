export type CategoryId =
  | 'all'
  | 'bats'
  | 'balls'
  | 'batting-gloves'
  | 'batting-pads'
  | 'helmets'
  | 'wk-gloves'
  | 'shoes'
  | 'kits'
  | 'hardball-kits'
  | 'accessories'
  | 'international-jerseys'
  | 'league-jerseys';

export type PageView =
  | 'home'
  | 'shop'
  | 'categories'
  | 'orders'
  | 'about'
  | 'contact'
  | 'checkout'
  | 'admin';

export type ArtworkKind = 'pads' | 'wk-gloves' | 'kit' | 'accessories';

export interface CategoryItem {
  id: Exclude<CategoryId, 'all'>;
  name: string;
  description: string;
  image?: string;
  artwork?: ArtworkKind;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Exclude<CategoryId, 'all'>;
  league?: string;
  teamColors?: [string, string];
  originalPrice: number;
  price: number;
  discountPercent: number;
  rating: number;
  reviewCount: number;
  image?: string;
  artwork?: ArtworkKind;
  featured?: boolean;
  trending?: boolean;
  isSpecialOffer?: boolean;
  inStock: boolean;
  shortDescription: string;
  specs: string[];
  variants: string[];
}

export interface CartItem {
  productId: string;
  variant: string;
  quantity: number;
  customPrint?: string;
}

export type PaymentMethod = 'cod' | 'easypaisa' | 'jazzcash' | 'bank-transfer';

export interface CustomerInfo {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  address: string;
  postalCode: string;
  paymentMethod: PaymentMethod;
  paymentReference?: string;
  paymentProofDataUrl?: string;
  paymentProofName?: string;
  notes: string;
}

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  status: 'Processing' | 'Packed' | 'Shipped' | 'Delivered';
  items: {
    productId: string;
    name: string;
    variant: string;
    quantity: number;
    unitPrice: number;
    customPrint?: string;
  }[];
  subtotal: number;
  savings: number;
  promoCode?: string;
  promoDiscount: number;
  total: number;
  customer: CustomerInfo;
}

export interface UserSession {
  id: string;
  name: string;
  email: string;
  phone?: string;
  isGuest?: boolean;
  createdAt: string;
}

export interface StoreSettings {
  phoneDisplay: string;
  whatsappDisplay: string;
  whatsappNumber: string;
  email: string;
  location: string;
  hours: string;
  easypaisaTitle: string;
  easypaisaNumber: string;
  jazzcashTitle: string;
  jazzcashNumber: string;
  bankTitle: string;
  bankName: string;
}

export interface ProductReview {
  id: string;
  productId: string;
  author: string;
  rating: number;
  comment: string;
  photoDataUrl?: string;
  createdAt: string;
}


