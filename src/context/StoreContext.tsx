import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { PRODUCTS } from '../data/products';
import { INITIAL_REVIEWS } from '../data/reviews';
import { PROMO_CODES, STORE_CONFIG, type PromoCodeRule } from '../config/store';
import { ProductReview } from '../types/product';
import { SupportedLang } from '../utils/formatters';

export interface CartItem {
  key: string;
  productId: string;
  variantId: string;
  selectedOptions?: Record<string, string>;
  quantity: number;
  unitPrice: number;
}

export interface UserProfile {
  name: string;
  email: string;
}

export interface DeliveryAddress {
  id: string;
  fullName: string;
  address: string;
  city: string;
  zipCode: string;
  mobile: string;
  email: string;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  estimatedDelivery: string;
  items: Array<CartItem & { nameEn: string; nameFr: string; colorEn: string; colorFr: string }>;
  subtotal: number;
  discount: number;
  deliveryFee: number;
  tax: number;
  total: number;
  paymentMethod: string;
  shippingAddress: DeliveryAddress;
}

export interface ToastMessage {
  id: string;
  text: string;
  tone?: 'success' | 'info' | 'error';
}

interface StoreContextValue {
  language: SupportedLang;
  setLanguage: (lang: SupportedLang) => void;
  locationId: string;
  setLocationId: (id: string) => void;
  cart: CartItem[];
  cartCount: number;
  addToCart: (
    productId: string,
    variantId: string,
    quantity?: number,
    selectedOptions?: Record<string, string>
  ) => void;
  updateCartQuantity: (key: string, quantity: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  isInCart: (productId: string, variantId?: string) => boolean;
  promoCode: PromoCodeRule | null;
  applyPromoCode: (rawCode: string) => boolean;
  removePromoCode: () => void;
  cartTotals: {
    subtotal: number;
    discount: number;
    deliveryFee: number;
    tax: number;
    total: number;
  };
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  recentlyViewed: string[];
  recordRecentlyViewed: (productId: string) => void;
  reviews: ProductReview[];
  addReview: (review: Omit<ProductReview, 'id' | 'date' | 'verified'>) => void;
  user: UserProfile | null;
  signIn: (name: string, email: string) => void;
  signOut: () => void;
  savedAddress: DeliveryAddress;
  updateSavedAddress: (addr: DeliveryAddress) => void;
  orders: OrderRecord[];
  placeOrder: (payload: {
    address: DeliveryAddress;
    paymentMethod: string;
  }) => OrderRecord;
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  toasts: ToastMessage[];
  pushToast: (text: string, tone?: ToastMessage['tone']) => void;
  dismissToast: (id: string) => void;
}

const DEFAULT_ADDRESS: DeliveryAddress = {
  id: 'default',
  fullName: 'Wade Warren',
  address: '4140 Parker Rd. Allentown, New Mexico 31134',
  city: 'Austin',
  zipCode: '31134',
  mobile: '+44 7700 900077',
  email: 'george.young@example.com',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { i18n, t } = useTranslation();

  const [language, setLanguageState] = useState<SupportedLang>(() =>
    i18n.language === 'fr' ? 'fr' : 'en'
  );
  const [locationId, setLocationId] = useState<string>(() =>
    readStorage('ara_location', 'us')
  );
  const [cart, setCart] = useState<CartItem[]>(() => readStorage('ara_cart', []));
  const [promoCode, setPromoCode] = useState<PromoCodeRule | null>(() =>
    readStorage('ara_promo', null)
  );
  const [wishlist, setWishlist] = useState<string[]>(() => readStorage('ara_wishlist', []));
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(() =>
    readStorage('ara_recently_viewed', [
      'ara-french-door-fridge',
      'ara-smart-tv-4k',
      'ara-floor-standing-ac',
      'ara-gas-cooker-5b',
    ])
  );
  const [reviews, setReviews] = useState<ProductReview[]>(() =>
    readStorage('ara_reviews', INITIAL_REVIEWS)
  );
  const [user, setUser] = useState<UserProfile | null>(() => readStorage('ara_user', null));
  const [savedAddress, setSavedAddress] = useState<DeliveryAddress>(() =>
    readStorage('ara_address', DEFAULT_ADDRESS)
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() => readStorage('ara_orders', []));

  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const pushToast = useCallback(
    (text: string, tone: ToastMessage['tone'] = 'success') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, text, tone }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 3200);
    },
    [dismissToast]
  );

  useEffect(() => {
    window.localStorage.setItem('ara_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    window.localStorage.setItem('ara_promo', JSON.stringify(promoCode));
  }, [promoCode]);

  useEffect(() => {
    window.localStorage.setItem('ara_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    window.localStorage.setItem('ara_recently_viewed', JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  useEffect(() => {
    window.localStorage.setItem('ara_reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    window.localStorage.setItem('ara_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    window.localStorage.setItem('ara_address', JSON.stringify(savedAddress));
  }, [savedAddress]);

  useEffect(() => {
    window.localStorage.setItem('ara_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    window.localStorage.setItem('ara_location', JSON.stringify(locationId));
  }, [locationId]);

  const setLanguage = useCallback(
    (lang: SupportedLang) => {
      setLanguageState(lang);
      i18n.changeLanguage(lang);
      window.localStorage.setItem('ara_language', lang);
      document.documentElement.lang = lang;
      pushToast(
        lang === 'fr' ? 'Langue changée en français' : 'Language switched to English',
        'info'
      );
    },
    [i18n, pushToast]
  );

  const buildCartKey = (
    productId: string,
    variantId: string,
    selectedOptions?: Record<string, string>
  ) => {
    const optStr = selectedOptions
      ? Object.entries(selectedOptions)
          .sort(([a], [b]) => a.localeCompare(b))
          .map(([k, v]) => `${k}:${v}`)
          .join('|')
      : '';
    return `${productId}__${variantId}__${optStr}`;
  };

  const addToCart = useCallback(
    (
      productId: string,
      variantId: string,
      quantity = 1,
      selectedOptions?: Record<string, string>
    ) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      if (!product) return;
      const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0];
      if (!variant) return;

      let unitPrice = variant.price ?? product.price;
      if (selectedOptions && product.optionGroups) {
        for (const group of product.optionGroups) {
          const chosen = group.values.find((val) => val.id === selectedOptions[group.key]);
          if (chosen?.priceDelta) unitPrice += chosen.priceDelta;
        }
      }

      const key = buildCartKey(productId, variant.id, selectedOptions);

      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key
              ? { ...item, quantity: Math.min(variant.stock, item.quantity + quantity) }
              : item
          );
        }
        return [
          ...prev,
          {
            key,
            productId,
            variantId: variant.id,
            selectedOptions,
            quantity: Math.min(variant.stock, quantity),
            unitPrice,
          },
        ];
      });

      pushToast(t('toasts.addedToCart', { name: product.name[language] }));
    },
    [language, pushToast, t]
  );

  const updateCartQuantity = useCallback((key: string, quantity: number) => {
    setCart((prev) => {
      if (quantity <= 0) {
        return prev.filter((item) => item.key !== key);
      }
      return prev.map((item) => {
        if (item.key !== key) return item;
        const product = PRODUCTS.find((p) => p.id === item.productId);
        const variant = product?.variants.find((v) => v.id === item.variantId);
        const maxStock = variant?.stock ?? 99;
        return { ...item, quantity: Math.min(maxStock, quantity) };
      });
    });
  }, []);

  const removeFromCart = useCallback(
    (key: string) => {
      setCart((prev) => {
        const found = prev.find((item) => item.key === key);
        if (found) {
          const product = PRODUCTS.find((p) => p.id === found.productId);
          if (product) {
            pushToast(t('toasts.removedFromCart', { name: product.name[language] }), 'info');
          }
        }
        return prev.filter((item) => item.key !== key);
      });
    },
    [language, pushToast, t]
  );

  const clearCart = useCallback(() => {
    setCart([]);
    setPromoCode(null);
  }, []);

  const isInCart = useCallback(
    (productId: string, variantId?: string) => {
      return cart.some((item) =>
        variantId
          ? item.productId === productId && item.variantId === variantId
          : item.productId === productId
      );
    },
    [cart]
  );

  const applyPromoCode = useCallback((rawCode: string) => {
    const normalized = rawCode.trim().toUpperCase();
    const match = PROMO_CODES.find((c) => c.code === normalized);
    if (!match) return false;
    setPromoCode(match);
    return true;
  }, []);

  const removePromoCode = useCallback(() => {
    setPromoCode(null);
  }, []);

  const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const discount = promoCode
    ? promoCode.type === 'percent'
      ? (subtotal * promoCode.value) / 100
      : Math.min(subtotal, promoCode.value)
    : 0;
  const discountedSubtotal = Math.max(0, subtotal - discount);
  const deliveryFee =
    cart.length === 0 || discountedSubtotal >= STORE_CONFIG.freeShippingThreshold
      ? 0
      : STORE_CONFIG.standardShippingFee;
  const tax = discountedSubtotal * STORE_CONFIG.taxRate;
  const total = discountedSubtotal + deliveryFee + tax;

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (product) {
          pushToast(
            t(exists ? 'toasts.removedFromWishlist' : 'toasts.addedToWishlist', {
              name: product.name[language],
            }),
            exists ? 'info' : 'success'
          );
        }
        return exists ? prev.filter((id) => id !== productId) : [productId, ...prev];
      });
    },
    [language, pushToast, t]
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const recordRecentlyViewed = useCallback((productId: string) => {
    setRecentlyViewed((prev) => [productId, ...prev.filter((id) => id !== productId)].slice(0, 10));
  }, []);

  const addReview = useCallback(
    (review: Omit<ProductReview, 'id' | 'date' | 'verified'>) => {
      const created: ProductReview = {
        ...review,
        id: `rev-${Date.now()}`,
        date: new Date().toISOString().slice(0, 10),
        verified: true,
      };
      setReviews((prev) => [created, ...prev]);
    },
    []
  );

  const signIn = useCallback(
    (name: string, email: string) => {
      const cleanName = name.trim() || email.split('@')[0] || 'ARA Member';
      setUser({ name: cleanName, email });
      setIsAuthModalOpen(false);
      pushToast(t('toasts.signedIn', { name: cleanName }));
    },
    [pushToast, t]
  );

  const signOut = useCallback(() => {
    setUser(null);
    pushToast(t('toasts.signedOut'), 'info');
  }, [pushToast, t]);

  const updateSavedAddress = useCallback(
    (addr: DeliveryAddress) => {
      setSavedAddress(addr);
      pushToast(t('toasts.addressSaved'));
    },
    [pushToast, t]
  );

  const placeOrder = useCallback(
    ({ address, paymentMethod }: { address: DeliveryAddress; paymentMethod: string }) => {
      const eta = new Date();
      eta.setDate(eta.getDate() + 4);

      const newOrder: OrderRecord = {
        id: `ARA-${Math.floor(100000 + Math.random() * 900000)}`,
        createdAt: new Date().toISOString(),
        estimatedDelivery: eta.toISOString(),
        items: cart.map((item) => {
          const product = PRODUCTS.find((p) => p.id === item.productId);
          const variant = product?.variants.find((v) => v.id === item.variantId);
          return {
            ...item,
            nameEn: product?.name.en ?? 'ARA Item',
            nameFr: product?.name.fr ?? 'Article ARA',
            colorEn: variant?.colorName.en ?? '',
            colorFr: variant?.colorName.fr ?? '',
          };
        }),
        subtotal,
        discount,
        deliveryFee,
        tax,
        total,
        paymentMethod,
        shippingAddress: address,
      };

      setOrders((prev) => [newOrder, ...prev]);
      setSavedAddress(address);
      clearCart();
      return newOrder;
    },
    [cart, clearCart, deliveryFee, discount, subtotal, tax, total]
  );

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        language,
        setLanguage,
        locationId,
        setLocationId,
        cart,
        cartCount,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        isInCart,
        promoCode,
        applyPromoCode,
        removePromoCode,
        cartTotals: { subtotal, discount, deliveryFee, tax, total },
        wishlist,
        toggleWishlist,
        isWishlisted,
        recentlyViewed,
        recordRecentlyViewed,
        reviews,
        addReview,
        user,
        signIn,
        signOut,
        savedAddress,
        updateSavedAddress,
        orders,
        placeOrder,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        isAuthModalOpen,
        setIsAuthModalOpen,
        toasts,
        pushToast,
        dismissToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within a StoreProvider');
  return ctx;
}
