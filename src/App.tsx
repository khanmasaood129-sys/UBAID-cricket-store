import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { onAuthStateChanged, signOut, type User as FirebaseUser } from 'firebase/auth';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  CATEGORIES,
  FEATURED_BRANDS,
  PRODUCTS,
  PROMO_CODES,
  STORE_CONTACT,
} from './data/catalog';
import type {
  CartItem,
  CategoryId,
  CustomerInfo,
  OrderRecord,
  PageView,
  Product,
  ProductReview,
  StoreSettings,
  UserSession,
} from './types';
import { LoadingSplash } from './components/LoadingSplash';
import { LoginPage } from './components/LoginPage';
import { WelcomeGate } from './components/WelcomeGate';
import { TopBarAndNav } from './components/TopBarAndNav';
import { MobileAppBar } from './components/MobileAppBar';
import { HeroSection } from './components/HeroSection';
import { CategoryCard } from './components/CategoryCard';
import { ProductCard } from './components/ProductCard';
import { SpecialOfferBanner } from './components/SpecialOfferBanner';
import { ShopView, type SortOption } from './components/ShopView';
import { OrdersView } from './components/OrdersView';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { CheckoutView } from './components/CheckoutView';
import {
  WhyChooseUsSection,
  AboutSection,
  ContactSection,
} from './components/InfoSections';
import { Footer } from './components/Footer';
import { AdminView } from './components/AdminView';
import { BrandMarquee } from './components/BrandMarquee';
import { ADMIN_EMAIL, auth } from './lib/firebase';
import {
  addCustomProductToCloud,
  createOrderInCloud,
  createReviewInCloud,
  deleteCustomProductFromCloud,
  fetchCustomProductsFromCloud,
  fetchOrdersFromCloud,
  fetchProductOverridesFromCloud,
  fetchReviewsFromCloud,
  fetchStoreSettingsFromCloud,
  saveProductOverrideToCloud,
  saveStoreSettingsToCloud,
  updateOrderStatusInCloud,
} from './lib/firestoreSync';

const STORAGE_KEYS = {
  cart: 'ubaid_cricket_cart_v1',
  wishlist: 'ubaid_cricket_wishlist_v1',
  orders: 'ubaid_cricket_orders_v1',
  session: 'ubaid_cricket_session_v1',
  settings: 'ubaid_cricket_settings_v1',
  customProducts: 'ubaid_cricket_custom_products_v1',
  overrides: 'ubaid_cricket_overrides_v1',
  reviews: 'ubaid_cricket_reviews_v1',
};

const DEFAULT_STORE_SETTINGS: StoreSettings = {
  phoneDisplay: STORE_CONTACT.phoneDisplay,
  whatsappDisplay: STORE_CONTACT.whatsappDisplay,
  whatsappNumber: STORE_CONTACT.whatsappNumber,
  email: STORE_CONTACT.email,
  location: STORE_CONTACT.location,
  hours: STORE_CONTACT.hours,
  easypaisaTitle: 'Ubaid Cricket Store (Sample)',
  easypaisaNumber: '0300-0000000',
  jazzcashTitle: 'Ubaid Cricket Store (Sample)',
  jazzcashNumber: '0300-0000000',
  bankTitle: STORE_CONTACT.bankTitle,
  bankName: STORE_CONTACT.bankName,
};

type ShelfTab = 'all' | 'bats' | 'balls' | 'protection' | 'shoes-kits';

const SHELF_TABS: { id: ShelfTab; label: string }[] = [
  { id: 'all', label: 'Trending All' },
  { id: 'bats', label: 'Cricket Bats' },
  { id: 'balls', label: 'Cricket Balls' },
  { id: 'protection', label: 'Gloves, Pads & Helmets' },
  { id: 'shoes-kits', label: 'Hardball Kits & Shoes' },
];

type JerseyTab = 'international' | 'psl' | 'ipl' | 'other-leagues';

const JERSEY_TABS: { id: JerseyTab; label: string }[] = [
  { id: 'international', label: 'International (ICC)' },
  { id: 'psl', label: 'PSL Teams' },
  { id: 'ipl', label: 'IPL Teams' },
  { id: 'other-leagues', label: 'BBL / CPL / SA20 / More' },
];

function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activePage, setActivePage] = useState<PageView>('home');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [selectedLeague, setSelectedLeague] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [dealsOnly, setDealsOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [shelfTab, setShelfTab] = useState<ShelfTab>('all');
  const [jerseyTab, setJerseyTab] = useState<JerseyTab>('international');
  const [appliedPromo, setAppliedPromo] = useState('');

  const [cart, setCart] = useState<CartItem[]>(() => loadJSON<CartItem[]>(STORAGE_KEYS.cart, []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    loadJSON<string[]>(STORAGE_KEYS.wishlist, [])
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    loadJSON<OrderRecord[]>(STORAGE_KEYS.orders, [])
  );
  const [user, setUser] = useState<UserSession | null>(() =>
    loadJSON<UserSession | null>(STORAGE_KEYS.session, null)
  );
  const [enteredStore, setEnteredStore] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem('ubaid_entered_store_v1') === 'true';
    } catch {
      return false;
    }
  });
  const [storeSettings, setStoreSettings] = useState<StoreSettings>(() => ({
    ...DEFAULT_STORE_SETTINGS,
    ...loadJSON<Partial<StoreSettings>>(STORAGE_KEYS.settings, {}),
  }));
  const [customProducts, setCustomProducts] = useState<Product[]>(() =>
    loadJSON<Product[]>(STORAGE_KEYS.customProducts, [])
  );
  const [productOverrides, setProductOverrides] = useState<
    Record<string, { price: number; inStock: boolean }>
  >(() =>
    loadJSON<Record<string, { price: number; inStock: boolean }>>(STORAGE_KEYS.overrides, {})
  );
  const [reviews, setReviews] = useState<ProductReview[]>(() =>
    loadJSON<ProductReview[]>(STORAGE_KEYS.reviews, [])
  );
  const [authReady, setAuthReady] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);

  const isCloudAdmin = Boolean(
    firebaseUser &&
      firebaseUser.emailVerified &&
      firebaseUser.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase()
  );

  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 620);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage quota issues
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota issues
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // Ignore storage quota issues
    }
  }, [orders]);

  useEffect(() => {
    try {
      if (user) {
        window.localStorage.setItem(STORAGE_KEYS.session, JSON.stringify(user));
      } else {
        window.localStorage.removeItem(STORAGE_KEYS.session);
      }
    } catch {
      // Ignore storage quota issues
    }
  }, [user]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(storeSettings));
    } catch {
      // Ignore storage quota issues
    }
  }, [storeSettings]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.customProducts, JSON.stringify(customProducts));
    } catch {
      // Ignore storage quota issues
    }
  }, [customProducts]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.overrides, JSON.stringify(productOverrides));
    } catch {
      // Ignore storage quota issues
    }
  }, [productOverrides]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(reviews));
    } catch {
      // Ignore storage quota issues
    }
  }, [reviews]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (fbUser) => {
      setFirebaseUser(fbUser);
      setAuthReady(true);
      if (fbUser) {
        setUser((prev) =>
          prev && prev.id === fbUser.uid
            ? prev
            : {
                id: fbUser.uid,
                name: fbUser.displayName || fbUser.email?.split('@')[0] || 'Player',
                email: fbUser.email || '',
                phone: fbUser.phoneNumber || undefined,
                isGuest: false,
                createdAt: fbUser.metadata.creationTime || new Date().toISOString(),
              }
        );
      }
    });
    return unsubscribe;
  }, []);

  // Load public catalog settings, custom products, and price overrides once ready
  useEffect(() => {
    if (!authReady) return;
    let active = true;
    (async () => {
      try {
        const [cloudSettings, cloudProducts, cloudOverrides] = await Promise.all([
          fetchStoreSettingsFromCloud(),
          fetchCustomProductsFromCloud(),
          fetchProductOverridesFromCloud(),
        ]);
        if (!active) return;
        if (cloudSettings) {
          setStoreSettings((prev) => ({ ...prev, ...cloudSettings }));
        }
        if (cloudProducts.length > 0) {
          setCustomProducts(cloudProducts);
        }
        if (Object.keys(cloudOverrides).length > 0) {
          setProductOverrides(cloudOverrides);
        }
      } catch {
        // Keep local cache cleanly if offline or empty
      }
    })();
    return () => {
      active = false;
    };
  }, [authReady]);

  // Load private orders when authenticated with Google
  useEffect(() => {
    if (!authReady || !firebaseUser) return;
    let active = true;
    (async () => {
      try {
        const cloudOrders = await fetchOrdersFromCloud(isCloudAdmin);
        if (!active) return;
        if (cloudOrders.length > 0) {
          setOrders(cloudOrders);
        }
      } catch {
        // Leave existing local orders visible if cloud read fails
      }
    })();
    return () => {
      active = false;
    };
  }, [authReady, firebaseUser, isCloudAdmin]);

  // Load reviews for the currently viewed product (quota-efficient single-product query)
  useEffect(() => {
    if (!authReady || !quickViewProduct) return;
    const productId = quickViewProduct.id;
    let active = true;
    (async () => {
      try {
        const cloudReviews = await fetchReviewsFromCloud(productId);
        if (!active || cloudReviews.length === 0) return;
        setReviews((prev) => {
          const existingIds = new Set(prev.map((r) => r.id));
          const merged = [...prev];
          for (const rev of cloudReviews) {
            if (!existingIds.has(rev.id)) {
              merged.push(rev);
            }
          }
          return merged.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
        });
      } catch {
        // Keep local reviews cleanly
      }
    })();
    return () => {
      active = false;
    };
  }, [authReady, quickViewProduct]);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  const catalogProducts = useMemo(() => {
    const merged = [...customProducts, ...PRODUCTS];
    return merged.map((product) => {
      const ov = productOverrides[product.id];
      if (!ov) return product;
      const discountPercent =
        product.originalPrice > ov.price
          ? Math.round(((product.originalPrice - ov.price) / product.originalPrice) * 100)
          : 0;
      return {
        ...product,
        price: ov.price,
        inStock: ov.inStock,
        discountPercent,
      };
    });
  }, [customProducts, productOverrides]);

  const customProductIds = useMemo(
    () => customProducts.map((p) => p.id),
    [customProducts]
  );

  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart]
  );

  const featuredProducts = useMemo(
    () => catalogProducts.filter((product) => product.featured),
    [catalogProducts]
  );

  const shelfProducts = useMemo(() => {
    let list = catalogProducts;
    if (shelfTab === 'bats') {
      list = catalogProducts.filter((p) => p.category === 'bats');
    } else if (shelfTab === 'balls') {
      list = catalogProducts.filter((p) => p.category === 'balls');
    } else if (shelfTab === 'protection') {
      list = catalogProducts.filter((p) =>
        ['batting-gloves', 'batting-pads', 'helmets', 'wk-gloves'].includes(p.category)
      );
    } else if (shelfTab === 'shoes-kits') {
      list = catalogProducts.filter((p) =>
        ['shoes', 'kits', 'hardball-kits', 'accessories'].includes(p.category)
      );
    } else {
      list = catalogProducts.filter((p) => p.trending || p.discountPercent >= 25);
    }
    return list.slice(0, 8);
  }, [catalogProducts, shelfTab]);

  const jerseyShelfProducts = useMemo(() => {
    if (jerseyTab === 'international') {
      return catalogProducts
        .filter((p) => p.category === 'international-jerseys')
        .slice(0, 8);
    }
    if (jerseyTab === 'psl') {
      return catalogProducts.filter((p) => p.league === 'PSL');
    }
    if (jerseyTab === 'ipl') {
      return catalogProducts.filter((p) => p.league === 'IPL').slice(0, 8);
    }
    return catalogProducts
      .filter((p) =>
        ['BBL', 'CPL', 'SA20', 'The Hundred', 'ILT20', 'BPL'].includes(p.league ?? '')
      )
      .slice(0, 8);
  }, [catalogProducts, jerseyTab]);

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const p of catalogProducts) {
      map[p.category] = (map[p.category] ?? 0) + 1;
    }
    return map;
  }, [catalogProducts]);

  const navigateTo = useCallback((page: PageView) => {
    setActivePage(page);
    if (page === 'home') {
      setDealsOnly(false);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectCategory = useCallback((categoryId: CategoryId) => {
    setSelectedCategory(categoryId);
    setSelectedBrand('all');
    setSelectedLeague('all');
    setDealsOnly(false);
    setActivePage('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectBrand = useCallback((brand: string) => {
    setSelectedCategory('all');
    setSelectedBrand(brand);
    setSelectedLeague('all');
    setSearchQuery('');
    setDealsOnly(false);
    setActivePage('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectLeague = useCallback((league: string) => {
    setSelectedCategory('all');
    setSelectedBrand('all');
    setSelectedLeague(league);
    setSearchQuery('');
    setDealsOnly(false);
    setActivePage('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleShopDeals = useCallback(() => {
    setSelectedCategory('all');
    setSelectedBrand('all');
    setSelectedLeague('all');
    setSearchQuery('');
    setDealsOnly(true);
    setSortBy('discount');
    setActivePage('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSearchSubmit = useCallback((query: string) => {
    setSearchQuery(query);
    setSelectedCategory('all');
    setSelectedBrand('all');
    setSelectedLeague('all');
    setDealsOnly(false);
    setActivePage('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleAddToCart = useCallback(
    (product: Product, variant?: string, quantity = 1, customPrint?: string) => {
      const chosenVariant = variant ?? product.variants[0] ?? 'Standard';
      const normalizedPrint = customPrint?.trim() || undefined;
      setCart((prev) => {
        const idx = prev.findIndex(
          (item) =>
            item.productId === product.id &&
            item.variant === chosenVariant &&
            (item.customPrint ?? '') === (normalizedPrint ?? '')
        );
        if (idx >= 0) {
          const updated = [...prev];
          updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + quantity };
          return updated;
        }
        return [
          ...prev,
          {
            productId: product.id,
            variant: chosenVariant,
            quantity,
            ...(normalizedPrint ? { customPrint: normalizedPrint } : {}),
          },
        ];
      });
      showToast(`Added ${product.name} to cart`);
    },
    [showToast]
  );

  const handleBuyNow = useCallback(
    (product: Product, variant?: string, quantity = 1, customPrint?: string) => {
      handleAddToCart(product, variant, quantity, customPrint);
      setCartOpen(false);
      setActivePage('checkout');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [handleAddToCart]
  );

  const handleUpdateCartQuantity = useCallback(
    (productId: string, variant: string, delta: number, customPrint?: string) => {
      const printKey = customPrint ?? '';
      setCart((prev) =>
        prev
          .map((item) =>
            item.productId === productId &&
            item.variant === variant &&
            (item.customPrint ?? '') === printKey
              ? { ...item, quantity: item.quantity + delta }
              : item
          )
          .filter((item) => item.quantity > 0)
      );
    },
    []
  );

  const handleRemoveFromCart = useCallback(
    (productId: string, variant: string, customPrint?: string) => {
      const printKey = customPrint ?? '';
      setCart((prev) =>
        prev.filter(
          (item) =>
            !(
              item.productId === productId &&
              item.variant === variant &&
              (item.customPrint ?? '') === printKey
            )
        )
      );
    },
    []
  );

  const handleToggleWishlist = useCallback(
    (productId: string) => {
      const product = catalogProducts.find((p) => p.id === productId);
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          if (product) showToast(`Removed ${product.name} from wishlist`);
          return prev.filter((id) => id !== productId);
        }
        if (product) showToast(`Saved ${product.name} to wishlist`);
        return [...prev, productId];
      });
    },
    [catalogProducts, showToast]
  );

  const handleMoveWishlistToCart = useCallback(
    (product: Product) => {
      handleAddToCart(product);
      setWishlist((prev) => prev.filter((id) => id !== product.id));
      setWishlistOpen(false);
      setCartOpen(true);
    },
    [handleAddToCart]
  );

  const handlePlaceOrder = useCallback(
    (customer: CustomerInfo): OrderRecord => {
      const enriched = cart
        .map((item) => {
          const p = catalogProducts.find((prod) => prod.id === item.productId);
          return p
            ? {
                productId: p.id,
                name: p.name,
                variant: item.variant,
                quantity: item.quantity,
                unitPrice: p.price,
                originalPrice: p.originalPrice,
                ...(item.customPrint ? { customPrint: item.customPrint } : {}),
              }
            : null;
        })
        .filter((x): x is NonNullable<typeof x> => x !== null);

      const subtotal = enriched.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
      const originalTotal = enriched.reduce((sum, i) => sum + i.originalPrice * i.quantity, 0);
      const promoSpec = appliedPromo ? PROMO_CODES[appliedPromo] : undefined;
      const promoDiscount = promoSpec
        ? promoSpec.type === 'percent'
          ? Math.round((subtotal * promoSpec.value) / 100)
          : Math.min(subtotal, promoSpec.value)
        : 0;
      const finalTotal = Math.max(0, subtotal - promoDiscount);
      const orderNumber = `UCS-${Math.floor(100000 + Math.random() * 900000)}`;

      const record: OrderRecord = {
        orderNumber,
        createdAt: new Date().toISOString(),
        status: 'Processing',
        items: enriched.map(({ originalPrice: _op, ...rest }) => rest),
        subtotal,
        savings: Math.max(0, originalTotal - subtotal),
        promoCode: appliedPromo || undefined,
        promoDiscount,
        total: finalTotal,
        customer,
      };

      setOrders((prev) => [record, ...prev]);
      setCart([]);
      setAppliedPromo('');
      showToast(`Order #${orderNumber} confirmed!`);
      if (firebaseUser && firebaseUser.emailVerified) {
        void createOrderInCloud(record).catch(() => {
          showToast('Order saved locally (cloud sync pending).');
        });
      }
      return record;
    },
    [cart, catalogProducts, appliedPromo, firebaseUser, showToast]
  );

  const handleUpdateOrderStatus = useCallback(
    (orderNumber: string, status: OrderRecord['status']) => {
      setOrders((prev) =>
        prev.map((order) =>
          order.orderNumber === orderNumber ? { ...order, status } : order
        )
      );
      showToast(`Order #${orderNumber} marked ${status}`);
      if (isCloudAdmin) {
        void updateOrderStatusInCloud(orderNumber, status).catch(() => {
          showToast('Status updated locally (cloud sync failed).');
        });
      }
    },
    [isCloudAdmin, showToast]
  );

  const handleAddProduct = useCallback(
    (product: Product) => {
      setCustomProducts((prev) => [product, ...prev]);
      showToast(`Added ${product.name} to store`);
      if (isCloudAdmin) {
        void addCustomProductToCloud(product).catch(() => {
          showToast('Product added locally (admin cloud sync failed).');
        });
      }
    },
    [isCloudAdmin, showToast]
  );

  const handleUpdateProductPrice = useCallback(
    (productId: string, newPrice: number, inStock: boolean) => {
      const safePrice = Math.max(0, newPrice);
      setProductOverrides((prev) => ({
        ...prev,
        [productId]: { price: safePrice, inStock },
      }));
      showToast('Product updated');
      if (isCloudAdmin) {
        void saveProductOverrideToCloud(productId, safePrice, inStock).catch(() => {
          showToast('Updated locally (admin cloud sync failed).');
        });
      }
    },
    [isCloudAdmin, showToast]
  );

  const handleDeleteProduct = useCallback(
    (productId: string) => {
      setCustomProducts((prev) => prev.filter((p) => p.id !== productId));
      setWishlist((prev) => prev.filter((id) => id !== productId));
      setCart((prev) => prev.filter((item) => item.productId !== productId));
      setProductOverrides((prev) => {
        const next = { ...prev };
        delete next[productId];
        return next;
      });
      showToast('Custom product deleted');
      if (isCloudAdmin) {
        void deleteCustomProductFromCloud(productId).catch(() => {
          showToast('Deleted locally (admin cloud sync failed).');
        });
      }
    },
    [isCloudAdmin, showToast]
  );

  const handleSaveSettings = useCallback(
    (settings: StoreSettings) => {
      setStoreSettings(settings);
      showToast('Store contact & payment settings saved');
      if (isCloudAdmin) {
        void saveStoreSettingsToCloud(settings).catch(() => {
          showToast('Saved locally (admin cloud sync failed).');
        });
      }
    },
    [isCloudAdmin, showToast]
  );

  const handleAddReview = useCallback(
    (review: ProductReview) => {
      setReviews((prev) => [review, ...prev]);
      showToast('Thank you! Review published.');
      if (firebaseUser && firebaseUser.emailVerified) {
        void createReviewInCloud(review).catch(() => {
          showToast('Review saved locally (cloud sync failed).');
        });
      }
    },
    [firebaseUser, showToast]
  );

  const handleLoginSuccess = useCallback((session: UserSession) => {
    setUser(session);
    setEnteredStore(false);
    try {
      window.sessionStorage.removeItem('ubaid_entered_store_v1');
    } catch {
      // Ignore storage issues
    }
    setActivePage('home');
    window.scrollTo({ top: 0 });
  }, []);

  const handleEnterWebsite = useCallback(
    (page: PageView = 'home') => {
      setEnteredStore(true);
      try {
        window.sessionStorage.setItem('ubaid_entered_store_v1', 'true');
      } catch {
        // Ignore storage issues
      }
      setActivePage(page);
      window.scrollTo({ top: 0 });
      if (user) {
        showToast(
          user.isGuest
            ? 'Welcome to Ubaid Cricket Store!'
            : `Welcome, ${user.name.split(' ')[0]}!`
        );
      }
    },
    [user, showToast]
  );

  const handleLogout = useCallback(() => {
    void signOut(auth).catch(() => {
      // Ignore sign out issues for local guest sessions
    });
    setUser(null);
    setEnteredStore(false);
    try {
      window.sessionStorage.removeItem('ubaid_entered_store_v1');
    } catch {
      // Ignore storage issues
    }
    setCartOpen(false);
    setWishlistOpen(false);
    setQuickViewProduct(null);
    setActivePage('home');
    window.scrollTo({ top: 0 });
  }, []);

  if (!user) {
    return (
      <MotionConfig reducedMotion="user">
        <AnimatePresence>{loading && <LoadingSplash />}</AnimatePresence>
        <LoginPage onLoginSuccess={handleLoginSuccess} />
      </MotionConfig>
    );
  }

  if (!enteredStore) {
    return (
      <MotionConfig reducedMotion="user">
        <WelcomeGate
          user={user}
          onEnterStore={() => handleEnterWebsite('home')}
          onEnterShop={() => {
            setSelectedCategory('all');
            setDealsOnly(false);
            handleEnterWebsite('shop');
          }}
          onLogout={handleLogout}
        />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="min-h-screen flex flex-col text-white pb-14 md:pb-0 bg-[#0B0B0D] relative"
        style={{
          backgroundImage:
            'radial-gradient(circle at 12% 8%, rgba(200,16,46,0.26) 0%, transparent 42%), radial-gradient(circle at 88% 28%, rgba(234,179,8,0.16) 0%, transparent 42%), radial-gradient(circle at 50% 82%, rgba(200,16,46,0.18) 0%, transparent 50%)',
          backgroundAttachment: 'fixed',
        }}
      >
        <AnimatePresence>{loading && <LoadingSplash />}</AnimatePresence>

        <TopBarAndNav
          activePage={activePage}
          onNavigate={navigateTo}
          cartCount={cartCount}
          wishlistCount={wishlist.length}
          orderCount={orders.length}
          onOpenCart={() => setCartOpen(true)}
          onOpenWishlist={() => setWishlistOpen(true)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSearchSubmit={handleSearchSubmit}
          products={catalogProducts}
          onSelectProduct={(p) => setQuickViewProduct(p)}
          user={user}
          onLogout={handleLogout}
          storeSettings={storeSettings}
        />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            {activePage === 'home' && (
              <motion.div
                key="page-home"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {/* Hero Banner */}
                <HeroSection
                  onShopNow={() => {
                    setSelectedCategory('all');
                    setDealsOnly(false);
                    navigateTo('shop');
                  }}
                  onExploreProducts={() => {
                    const el = document.getElementById('featured-products');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                />

                {/* Smooth Infinite Clickable Brands Ticker */}
                <BrandMarquee onSelectBrand={handleSelectBrand} />

                {/* Shop By Category (All 12 Categories with real counts) */}
                <motion.section
                  id="categories"
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="max-w-[1380px] mx-auto px-4 sm:px-6 py-16 sm:py-20"
                >
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                    <div>
                      <p className="text-xs font-bold tracking-[0.22em] text-[#EAB308] uppercase">
                        Browse Our Range · {catalogProducts.length} Products
                      </p>
                      <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-1">
                        Shop By Category
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigateTo('categories')}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#EAB308] hover:text-[#E01A38] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      All Categories
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {CATEGORIES.map((category) => (
                      <CategoryCard
                        key={category.id}
                        category={category}
                        productCount={categoryCounts[category.id] ?? 0}
                        onSelect={handleSelectCategory}
                      />
                    ))}
                  </div>
                </motion.section>

                {/* Featured Products (Flagship 5 + Full Catalog CTA Tile) */}
                <section id="featured-products" className="bg-[#18070B] border-y border-[#EAB308]/25">
                  <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-16 sm:py-20">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                      <div>
                        <p className="text-xs font-bold tracking-[0.22em] text-[#EAB308] uppercase">
                          Top Picks
                        </p>
                        <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-1">
                          Featured Products
                        </h2>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleSelectCategory('all')}
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#EAB308] hover:text-[#E01A38] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        View All {catalogProducts.length} Products
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {featuredProducts.map((product) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          isWishlisted={wishlist.includes(product.id)}
                          onToggleWishlist={handleToggleWishlist}
                          onAddToCart={(p) => handleAddToCart(p)}
                          onBuyNow={(p) => handleBuyNow(p)}
                          onQuickView={(p) => setQuickViewProduct(p)}
                        />
                      ))}

                      <button
                        type="button"
                        onClick={() => handleSelectCategory('all')}
                        className="group relative flex flex-col justify-between p-8 rounded-lg bg-[#0B0B0D] text-white border border-zinc-800 hover:border-[#EAB308] overflow-hidden text-left transition-all duration-300 hover:-translate-y-0.5 cursor-pointer min-h-[340px]"
                      >
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 opacity-60"
                          style={{
                            background:
                              'radial-gradient(circle at 85% 15%, rgba(200,16,46,0.45) 0%, transparent 55%)',
                          }}
                        />
                        <div className="relative z-10">
                          <p className="text-xs font-bold tracking-[0.24em] text-[#EAB308] uppercase">
                            Full Mega Store
                          </p>
                          <h3 className="font-display text-3xl sm:text-4xl font-extrabold leading-tight mt-2">
                            Shop All {catalogProducts.length} Products &amp; Team Shirts
                          </h3>
                          <p className="text-sm text-zinc-300 mt-3 leading-relaxed">
                            Bats &amp; kits from Gray-Nicolls, BMC, CA, GM, MB Malik, Kookaburra,
                            SG, SS, MRF &amp; Ihsan plus International, PSL, IPL, BBL, CPL &amp;
                            SA20 jerseys. Use <strong className="text-[#EAB308]">UBAID10</strong>{' '}
                            for 10% extra off.
                          </p>
                        </div>
                        <span className="relative z-10 mt-6 inline-flex items-center gap-2 text-sm font-bold tracking-wider text-[#EAB308] group-hover:translate-x-1 transition-transform">
                          OPEN FULL CATALOG
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </button>
                    </div>
                  </div>
                </section>

                {/* Shop By Official Company / Brand */}
                <section className="bg-[#0B0B0D] text-white border-y border-[#C8102E]/40">
                  <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-14 sm:py-16">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
                      <div>
                        <p className="text-xs font-bold tracking-[0.22em] text-[#EAB308] uppercase">
                          Top Cricket Companies
                        </p>
                        <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-1">
                          Shop By Brand
                        </h2>
                      </div>
                      <p className="text-xs text-zinc-300">
                        Click any company to filter its bats, balls, gloves, pads &amp; kits
                      </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
                      {FEATURED_BRANDS.map((brand) => {
                        const count = catalogProducts.filter((p) => p.brand === brand).length;
                        return (
                          <button
                            key={brand}
                            type="button"
                            onClick={() => handleSelectBrand(brand)}
                            className="group p-3.5 rounded-lg bg-[#161013] text-white border border-[#EAB308]/25 hover:border-[#EAB308] hover:bg-[#C8102E] transition-all duration-200 text-center cursor-pointer"
                          >
                            <p className="font-display text-lg font-extrabold tracking-tight leading-tight">
                              {brand}
                            </p>
                            <p className="text-[10px] font-semibold text-[#EAB308] mt-1 tabular-nums">
                              {count} Items
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </section>

                {/* International & League Team Jerseys Showcase */}
                <section className="bg-[#140A0D] border-b border-[#EAB308]/20">
                  <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-16 sm:py-20">
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
                      <div>
                        <p className="text-xs font-bold tracking-[0.22em] text-[#EAB308] uppercase">
                          Official-Style Match Kits ·{' '}
                          {catalogProducts.filter((p) =>
                            ['international-jerseys', 'league-jerseys'].includes(p.category)
                          ).length}{' '}
                          Teams
                        </p>
                        <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-1">
                          International &amp; League Team Shirts
                        </h2>
                      </div>

                      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
                        {JERSEY_TABS.map((tab) => (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setJerseyTab(tab.id)}
                            className={`h-9 px-4 rounded-md text-xs font-bold tracking-wide whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                              jerseyTab === tab.id
                                ? 'bg-[#C8102E] text-white'
                                : 'bg-[#22161A] text-zinc-200 hover:bg-[#312026]'
                            }`}
                          >
                            {tab.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
                      {jerseyShelfProducts.map((product) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          isWishlisted={wishlist.includes(product.id)}
                          onToggleWishlist={handleToggleWishlist}
                          onAddToCart={(p) => handleAddToCart(p)}
                          onBuyNow={(p) => handleBuyNow(p)}
                          onQuickView={(p) => setQuickViewProduct(p)}
                        />
                      ))}
                    </div>

                    <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleSelectLeague('International (ICC)')}
                        className="h-11 px-6 rounded-md bg-[#0B0B0D] hover:bg-[#C8102E] text-white text-xs font-bold tracking-wider transition-colors cursor-pointer tabular-nums"
                      >
                        ALL {categoryCounts['international-jerseys'] ?? 0} INTERNATIONAL JERSEYS
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSelectCategory('league-jerseys')}
                        className="h-11 px-6 rounded-md bg-[#EAB308] hover:bg-[#FACC15] text-[#0B0B0D] text-xs font-bold tracking-wider transition-colors cursor-pointer tabular-nums"
                      >
                        ALL {categoryCounts['league-jerseys'] ?? 0} LEAGUE TEAM SHIRTS
                      </button>
                    </div>
                  </div>
                </section>

                {/* Special Offer Banner */}
                <SpecialOfferBanner onShopDeals={handleShopDeals} />

                {/* Trending & Best Sellers Multi-Item Tabbed Shelf */}
                <section className="max-w-[1380px] mx-auto px-4 sm:px-6 py-16 sm:py-20">
                  <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
                    <div>
                      <p className="text-xs font-bold tracking-[0.22em] text-[#EAB308] uppercase">
                        More From Our Store
                      </p>
                      <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-1">
                        Best Sellers &amp; New Arrivals
                      </h2>
                    </div>

                    <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
                      {SHELF_TABS.map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setShelfTab(tab.id)}
                          className={`h-9 px-4 rounded-md text-xs font-bold tracking-wide whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                            shelfTab === tab.id
                              ? 'bg-[#EAB308] text-[#0B0B0D]'
                              : 'bg-[#1D1619] text-zinc-200 hover:bg-[#2C2025]'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
                    {shelfProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        isWishlisted={wishlist.includes(product.id)}
                        onToggleWishlist={handleToggleWishlist}
                        onAddToCart={(p) => handleAddToCart(p)}
                        onBuyNow={(p) => handleBuyNow(p)}
                        onQuickView={(p) => setQuickViewProduct(p)}
                      />
                    ))}
                  </div>

                  <div className="mt-10 text-center">
                    <button
                      type="button"
                      onClick={() => handleSelectCategory('all')}
                      className="h-12 px-8 rounded-md bg-[#0B0B0D] hover:bg-[#C8102E] text-white text-xs font-bold tracking-wider inline-flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      BROWSE ALL {catalogProducts.length} PRODUCTS
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </section>

                {/* Why Choose Us */}
                <WhyChooseUsSection />

                {/* About Us */}
                <AboutSection onExploreShop={() => handleSelectCategory('all')} />

                {/* Contact Us */}
                <ContactSection storeSettings={storeSettings} />
              </motion.div>
            )}

            {activePage === 'shop' && (
              <motion.div
                key="page-shop"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
              >
                <ShopView
                  products={catalogProducts}
                  selectedCategory={selectedCategory}
                  onCategoryChange={setSelectedCategory}
                  selectedBrand={selectedBrand}
                  onBrandChange={setSelectedBrand}
                  selectedLeague={selectedLeague}
                  onLeagueChange={setSelectedLeague}
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  dealsOnly={dealsOnly}
                  onToggleDealsOnly={setDealsOnly}
                  sortBy={sortBy}
                  onSortChange={setSortBy}
                  wishlistIds={wishlist}
                  onToggleWishlist={handleToggleWishlist}
                  onAddToCart={(p) => handleAddToCart(p)}
                  onBuyNow={(p) => handleBuyNow(p)}
                  onQuickView={(p) => setQuickViewProduct(p)}
                />
              </motion.div>
            )}

            {activePage === 'categories' && (
              <motion.div
                key="page-categories"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="max-w-[1380px] mx-auto px-4 sm:px-6 py-12 sm:py-16"
              >
                <div className="mb-10">
                  <p className="text-xs font-bold tracking-[0.22em] text-[#EAB308] uppercase">
                    All Departments · {catalogProducts.length} Items
                  </p>
                  <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-white mt-1">
                    Shop By Category
                  </h1>
                  <p className="text-sm text-zinc-300 mt-2 max-w-xl">
                    Every category stocks multiple authentic cricket products with size and
                    brand options.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {CATEGORIES.map((category) => (
                    <CategoryCard
                      key={category.id}
                      category={category}
                      productCount={categoryCounts[category.id] ?? 0}
                      onSelect={handleSelectCategory}
                    />
                  ))}
                </div>
              </motion.div>
            )}

            {activePage === 'orders' && (
              <motion.div
                key="page-orders"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="bg-[#F7F6F3] text-[#0B0B0D]"
              >
                <OrdersView orders={orders} onStartShopping={() => navigateTo('shop')} />
              </motion.div>
            )}

            {activePage === 'about' && (
              <motion.div
                key="page-about"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
              >
                <AboutSection onExploreShop={() => handleSelectCategory('all')} />
                <WhyChooseUsSection />
              </motion.div>
            )}

            {activePage === 'contact' && (
              <motion.div
                key="page-contact"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
              >
                <ContactSection storeSettings={storeSettings} />
              </motion.div>
            )}

            {activePage === 'checkout' && (
              <motion.div
                key="page-checkout"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="bg-[#F7F6F3] text-[#0B0B0D]"
              >
                <CheckoutView
                  items={cart}
                  products={catalogProducts}
                  appliedPromo={appliedPromo}
                  storeSettings={storeSettings}
                  onBackToShop={() => navigateTo('shop')}
                  onViewOrders={() => navigateTo('orders')}
                  onPlaceOrder={handlePlaceOrder}
                  latestOrders={orders}
                />
              </motion.div>
            )}

            {activePage === 'admin' && (
              <motion.div
                key="page-admin"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="bg-[#F7F6F3] text-[#0B0B0D]"
              >
                <AdminView
                  products={catalogProducts}
                  customProductIds={customProductIds}
                  orders={orders}
                  storeSettings={storeSettings}
                  onUpdateOrderStatus={handleUpdateOrderStatus}
                  onAddProduct={handleAddProduct}
                  onUpdateProductPrice={handleUpdateProductPrice}
                  onDeleteProduct={handleDeleteProduct}
                  onSaveSettings={handleSaveSettings}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <Footer
          onNavigate={navigateTo}
          onSelectCategory={handleSelectCategory}
          storeSettings={storeSettings}
        />

        {/* Fixed Mobile Bottom Shopping App Bar */}
        <MobileAppBar
          activePage={activePage}
          cartCount={cartCount}
          orderCount={orders.length}
          onNavigate={navigateTo}
          onOpenCart={() => setCartOpen(true)}
        />

        {/* Interactive Modals & Drawers */}
        <ProductDetailModal
          product={quickViewProduct}
          isWishlisted={quickViewProduct ? wishlist.includes(quickViewProduct.id) : false}
          reviews={
            quickViewProduct
              ? reviews.filter((r) => r.productId === quickViewProduct.id)
              : []
          }
          onClose={() => setQuickViewProduct(null)}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
          onBuyNow={handleBuyNow}
          onAddReview={handleAddReview}
        />

        <CartDrawer
          open={cartOpen}
          onClose={() => setCartOpen(false)}
          items={cart}
          products={catalogProducts}
          appliedPromo={appliedPromo}
          onApplyPromo={setAppliedPromo}
          onUpdateQuantity={handleUpdateCartQuantity}
          onRemoveItem={handleRemoveFromCart}
          onProceedToCheckout={() => navigateTo('checkout')}
          onExploreShop={() => handleSelectCategory('all')}
        />

        <WishlistDrawer
          open={wishlistOpen}
          onClose={() => setWishlistOpen(false)}
          wishlistIds={wishlist}
          products={catalogProducts}
          onRemoveWishlist={handleToggleWishlist}
          onMoveToCart={handleMoveWishlistToCart}
        />

        {/* Lightweight Action Toast */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              role="status"
              className="fixed bottom-18 md:bottom-5 right-4 md:right-5 z-50 px-4 py-3 rounded-lg bg-[#0B0B0D] text-white border border-[#EAB308]/40 shadow-2xl flex items-center gap-2.5 text-sm font-semibold"
            >
              <CheckCircle2 className="w-4 h-4 text-[#EAB308] shrink-0" />
              <span>{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
