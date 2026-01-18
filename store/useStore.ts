import { create } from 'zustand';
import { Product, CartItem, Order, WishlistItem, Category, Review, Address, PaymentMethod } from '@/types';

interface StoreState {
  // Products
  products: Product[];
  featuredProducts: Product[];
  categories: Category[];
  selectedCategory: string | null;
  searchQuery: string;
  
  // Cart
  cart: CartItem[];
  
  // Wishlist
  wishlist: WishlistItem[];
  
  // Orders
  orders: Order[];
  
  // Reviews
  reviews: Review[];
  
  // Addresses
  addresses: Address[];
  
  // Payment Methods
  paymentMethods: PaymentMethod[];
  
  // Actions
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: string | null) => void;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  getCartTotal: () => number;
  getCartItemCount: () => number;
  getProductById: (id: string) => Product | undefined;
  getReviewsByProductId: (productId: string) => Review[];
}

const mockProducts: Product[] = [
  {
    id: '1',
    title: 'Sony WH-1000XM5 Wireless Headphones',
    description: 'Industry-leading noise cancellation with Auto NC Optimizer. Crystal clear hands-free calling with 4 beamforming microphones.',
    price: 349.99,
    originalPrice: 399.99,
    category: 'Electronics',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800',
    ],
    rating: 4.8,
    reviewCount: 2547,
    stock: 45,
    specifications: {
      'Driver Size': '30mm',
      'Battery Life': '30 hours',
      'Connectivity': 'Bluetooth 5.2',
      'Weight': '250g',
    },
    brand: 'Sony',
    isFeatured: true,
    isNew: true,
  },
  {
    id: '2',
    title: 'Nike Air Max 270 React',
    description: 'The Nike Air Max 270 React combines lifestyle Nike Air cushioning with soft and responsive Nike React foam for an extremely smooth ride.',
    price: 159.99,
    originalPrice: 189.99,
    category: 'Fashion',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800',
    ],
    rating: 4.6,
    reviewCount: 1823,
    stock: 120,
    specifications: {
      'Upper': 'Mesh and synthetic',
      'Midsole': 'React foam',
      'Outsole': 'Rubber',
      'Style': 'Lifestyle',
    },
    brand: 'Nike',
    isFeatured: true,
  },
  {
    id: '3',
    title: 'Apple Watch Series 9 GPS 45mm',
    description: 'The ultimate device for a healthy life. Advanced features, beautiful design, and all-day battery life.',
    price: 429.00,
    category: 'Electronics',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
      'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800',
    ],
    rating: 4.9,
    reviewCount: 4521,
    stock: 78,
    specifications: {
      'Display': 'Always-On Retina',
      'Chip': 'S9 SiP',
      'Storage': '64GB',
      'Water Resistant': '50m',
    },
    brand: 'Apple',
    isFeatured: true,
    isNew: true,
  },
  {
    id: '4',
    title: 'MacBook Pro 14" M3 Pro',
    description: 'Supercharged by M3 Pro. Up to 18 hours battery life. Stunning Liquid Retina XDR display.',
    price: 1999.00,
    category: 'Electronics',
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800',
      'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800',
    ],
    rating: 4.9,
    reviewCount: 3456,
    stock: 25,
    specifications: {
      'Chip': 'Apple M3 Pro',
      'Memory': '18GB unified',
      'Storage': '512GB SSD',
      'Display': '14.2" Liquid Retina XDR',
    },
    brand: 'Apple',
    isFeatured: true,
  },
  {
    id: '5',
    title: 'Dyson V15 Detect Vacuum',
    description: 'Reveals invisible dust with a precisely-angled laser. Intelligently adapts suction power.',
    price: 749.99,
    originalPrice: 849.99,
    category: 'Home',
    images: [
      'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=800',
    ],
    rating: 4.7,
    reviewCount: 892,
    stock: 34,
    specifications: {
      'Run Time': 'Up to 60 minutes',
      'Bin Volume': '0.76L',
      'Weight': '3.1kg',
      'Filtration': 'HEPA',
    },
    brand: 'Dyson',
  },
  {
    id: '6',
    title: 'Samsung 65" Neo QLED 4K TV',
    description: 'Quantum Matrix Technology delivers breathtaking detail with Quantum Mini LEDs.',
    price: 1599.99,
    originalPrice: 1999.99,
    category: 'Electronics',
    images: [
      'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800',
    ],
    rating: 4.8,
    reviewCount: 1567,
    stock: 15,
    specifications: {
      'Screen Size': '65 inches',
      'Resolution': '4K UHD',
      'HDR': 'Quantum HDR 24x',
      'Smart TV': 'Tizen OS',
    },
    brand: 'Samsung',
  },
  {
    id: '7',
    title: 'Lululemon Align High-Rise Pant',
    description: 'Weightless Nulu™ fabric feels silky-soft and stretches with you for a barely-there feel.',
    price: 98.00,
    category: 'Fashion',
    images: [
      'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=800',
    ],
    rating: 4.9,
    reviewCount: 8234,
    stock: 200,
    specifications: {
      'Fabric': 'Nulu™',
      'Rise': 'High',
      'Length': '28"',
      'Activity': 'Yoga',
    },
    brand: 'Lululemon',
  },
  {
    id: '8',
    title: 'Bose QuietComfort Earbuds II',
    description: 'World-class noise cancellation. Personalized sound. Comfortable, secure fit.',
    price: 279.00,
    originalPrice: 299.00,
    category: 'Electronics',
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800',
    ],
    rating: 4.7,
    reviewCount: 3421,
    stock: 67,
    specifications: {
      'Battery Life': '6 hours',
      'Case Battery': '24 hours total',
      'Connectivity': 'Bluetooth 5.3',
      'Water Resistant': 'IPX4',
    },
    brand: 'Bose',
    isNew: true,
  },
];

const mockCategories: Category[] = [
  {
    id: '1',
    name: 'Electronics',
    icon: 'hardware-chip-outline',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400',
    productCount: 1245,
  },
  {
    id: '2',
    name: 'Fashion',
    icon: 'shirt-outline',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400',
    productCount: 2890,
  },
  {
    id: '3',
    name: 'Home',
    icon: 'home-outline',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400',
    productCount: 756,
  },
  {
    id: '4',
    name: 'Beauty',
    icon: 'sparkles-outline',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400',
    productCount: 1432,
  },
  {
    id: '5',
    name: 'Sports',
    icon: 'fitness-outline',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400',
    productCount: 892,
  },
  {
    id: '6',
    name: 'Books',
    icon: 'book-outline',
    image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400',
    productCount: 3456,
  },
];

const mockReviews: Review[] = [
  {
    id: '1',
    productId: '1',
    userId: 'u1',
    user: {
      name: 'Sarah Mitchell',
      avatar: 'https://randomuser.me/api/portraits/women/32.jpg',
    },
    rating: 5,
    title: 'Best headphones I\'ve ever owned!',
    text: 'The noise cancellation is incredible. I use these for work calls and music, and they never disappoint. Battery life is amazing too.',
    images: [],
    helpful: 234,
    createdAt: new Date('2024-01-15'),
  },
  {
    id: '2',
    productId: '1',
    userId: 'u2',
    user: {
      name: 'James Chen',
      avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
    },
    rating: 4,
    title: 'Great sound, minor comfort issues',
    text: 'Sound quality is phenomenal and ANC is top-notch. Only giving 4 stars because they can feel a bit tight after long sessions.',
    images: [],
    helpful: 89,
    createdAt: new Date('2024-01-10'),
  },
  {
    id: '3',
    productId: '2',
    userId: 'u3',
    user: {
      name: 'Emily Rodriguez',
      avatar: 'https://randomuser.me/api/portraits/women/28.jpg',
    },
    rating: 5,
    title: 'Most comfortable sneakers ever!',
    text: 'These feel like walking on clouds. The React foam is incredible. Got them in two colors!',
    images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400'],
    helpful: 156,
    createdAt: new Date('2024-01-08'),
  },
];

export const useStore = create<StoreState>((set, get) => ({
  products: mockProducts,
  featuredProducts: mockProducts.filter(p => p.isFeatured),
  categories: mockCategories,
  selectedCategory: null,
  searchQuery: '',
  cart: [],
  wishlist: [],
  orders: [],
  reviews: mockReviews,
  addresses: [],
  paymentMethods: [
    {
      id: '1',
      type: 'card',
      name: 'Visa ending in 4242',
      last4: '4242',
      icon: 'card-outline',
      isDefault: true,
    },
    {
      id: '2',
      type: 'digital_wallet',
      name: 'Apple Pay',
      icon: 'logo-apple',
      isDefault: false,
    },
  ],

  setSearchQuery: (query) => set({ searchQuery: query }),
  
  setSelectedCategory: (category) => set({ selectedCategory: category }),

  addToCart: (product, quantity = 1) => {
    const { cart } = get();
    const existingItem = cart.find(item => item.productId === product.id);
    
    if (existingItem) {
      set({
        cart: cart.map(item =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        ),
      });
    } else {
      set({
        cart: [...cart, {
          id: `cart-${Date.now()}`,
          productId: product.id,
          product,
          quantity,
          price: product.price,
          addedAt: new Date(),
        }],
      });
    }
  },

  removeFromCart: (productId) => {
    set({ cart: get().cart.filter(item => item.productId !== productId) });
  },

  updateCartQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      get().removeFromCart(productId);
      return;
    }
    set({
      cart: get().cart.map(item =>
        item.productId === productId ? { ...item, quantity } : item
      ),
    });
  },

  clearCart: () => set({ cart: [] }),

  addToWishlist: (product) => {
    const { wishlist } = get();
    if (!wishlist.find(item => item.productId === product.id)) {
      set({
        wishlist: [...wishlist, {
          id: `wish-${Date.now()}`,
          userId: 'user1',
          productId: product.id,
          product,
          addedAt: new Date(),
        }],
      });
    }
  },

  removeFromWishlist: (productId) => {
    set({ wishlist: get().wishlist.filter(item => item.productId !== productId) });
  },

  isInWishlist: (productId) => {
    return get().wishlist.some(item => item.productId === productId);
  },

  getCartTotal: () => {
    return get().cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  },

  getCartItemCount: () => {
    return get().cart.reduce((count, item) => count + item.quantity, 0);
  },

  getProductById: (id) => {
    return get().products.find(p => p.id === id);
  },

  getReviewsByProductId: (productId) => {
    return get().reviews.filter(r => r.productId === productId);
  },
}));