export interface User {
  id: string;
  email: string;
  name: string;
  phone: string;
  avatar: string;
  createdAt: Date;
  preferences: {
    notifications: boolean;
    darkMode: boolean;
    language: string;
  };
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  images: string[];
  rating: number;
  reviewCount: number;
  stock: number;
  specifications: Record<string, string>;
  brand?: string;
  isFeatured?: boolean;
  isNew?: boolean;
}

export interface CartItem {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
  price: number;
  addedAt: Date;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  totalAmount: number;
  status: OrderStatus;
  paymentMethod: string;
  shippingAddress: Address;
  createdAt: Date;
  estimatedDelivery: Date;
  trackingNumber?: string;
}

export type OrderStatus = 
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled'
  | 'return_requested'
  | 'returning'
  | 'returned';

export interface Review {
  id: string;
  productId: string;
  userId: string;
  user: {
    name: string;
    avatar: string;
  };
  rating: number;
  title: string;
  text: string;
  images: string[];
  helpful: number;
  createdAt: Date;
}

export interface Address {
  id: string;
  userId: string;
  name: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  isDefault: boolean;
}

export interface WishlistItem {
  id: string;
  userId: string;
  productId: string;
  product: Product;
  addedAt: Date;
}

export interface Payment {
  id: string;
  orderId: string;
  method: 'card' | 'digital_wallet' | 'upi';
  amount: number;
  status: 'pending' | 'completed' | 'failed';
  transactionId: string;
  timestamp: Date;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  image: string;
  productCount: number;
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'digital_wallet' | 'upi';
  name: string;
  last4?: string;
  icon: string;
  isDefault: boolean;
}