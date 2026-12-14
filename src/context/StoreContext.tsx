import React, {createContext, useContext, useEffect, useState, useCallback} from 'react';
import {PRODUCT_MAP} from '../content';

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface DemoSubscription {
  id: string;
  planId: string;
  planName: string;
  deliveryDays: string;
  rounds: number;
  totalPrice: number;
  createdAt: string;
}

export interface DemoOrder {
  id: string;
  itemsCount: number;
  summaryTitle: string;
  totalPrice: number;
  createdAt: string;
}

export type ActiveModal =
  | null
  | 'phone'
  | 'zipcode'
  | 'coupon'
  | 'auth'
  | 'kakao'
  | 'terms'
  | 'privacy';

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  subscriptions: DemoSubscription[];
  orders: DemoOrder[];
  cartCount: number;
  toastMessage: string | null;
  activeModal: ActiveModal;
  openModal: (modal: ActiveModal) => void;
  closeModal: () => void;
  showToast: (message: string) => void;
  addToCart: (productId: string, quantity?: number, silent?: boolean) => void;
  addManyToCart: (productIds: string[]) => void;
  updateCartQty: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  addDemoSubscription: (sub: Omit<DemoSubscription, 'id' | 'createdAt'>) => void;
  addDemoOrder: (order: Omit<DemoOrder, 'id' | 'createdAt'>) => void;
}

const CART_KEY = 'sobandam_cart_v1';
const WISHLIST_KEY = 'sobandam_wishlist_v1';
const SUBS_KEY = 'sobandam_subs_v1';
const ORDERS_KEY = 'sobandam_orders_v1';

const StoreContext = createContext<StoreContextValue | null>(null);

function safeLoad<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function StoreProvider({children}: {children: React.ReactNode}) {
  const [cart, setCart] = useState<CartItem[]>(() =>
    safeLoad<CartItem[]>(CART_KEY, []).filter((item) => Boolean(PRODUCT_MAP[item.productId]))
  );
  const [wishlist, setWishlist] = useState<string[]>(() =>
    safeLoad<string[]>(WISHLIST_KEY, []).filter((id) => Boolean(PRODUCT_MAP[id]))
  );
  const [subscriptions, setSubscriptions] = useState<DemoSubscription[]>(() =>
    safeLoad<DemoSubscription[]>(SUBS_KEY, [])
  );
  const [orders, setOrders] = useState<DemoOrder[]>(() => safeLoad<DemoOrder[]>(ORDERS_KEY, []));
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore storage quota errors
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(SUBS_KEY, JSON.stringify(subscriptions));
    } catch {
      // ignore
    }
  }, [subscriptions]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const addToCart = useCallback(
    (productId: string, quantity = 1, silent = false) => {
      if (!PRODUCT_MAP[productId]) return;
      setCart((prev) => {
        const existing = prev.find((item) => item.productId === productId);
        if (existing) {
          return prev.map((item) =>
            item.productId === productId
              ? {...item, quantity: item.quantity + quantity}
              : item
          );
        }
        return [...prev, {productId, quantity}];
      });
      if (!silent) {
        showToast('장바구니에 담았어요');
      }
    },
    [showToast]
  );

  const addManyToCart = useCallback(
    (productIds: string[]) => {
      const validIds = productIds.filter((id) => Boolean(PRODUCT_MAP[id]));
      if (validIds.length === 0) return;
      setCart((prev) => {
        const next = [...prev];
        for (const id of validIds) {
          const idx = next.findIndex((item) => item.productId === id);
          if (idx >= 0) {
            next[idx] = {...next[idx], quantity: next[idx].quantity + 1};
          } else {
            next.push({productId: id, quantity: 1});
          }
        }
        return next;
      });
      showToast(`${validIds.length}개 반찬을 장바구니에 한번에 담았어요`);
    },
    [showToast]
  );

  const updateCartQty = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.productId !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.productId === productId ? {...item, quantity} : item))
    );
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast('찜 목록에서 삭제했어요');
          return prev.filter((id) => id !== productId);
        }
        showToast('찜 목록에 담았어요');
        return [productId, ...prev];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const addDemoSubscription = useCallback(
    (sub: Omit<DemoSubscription, 'id' | 'createdAt'>) => {
      const entry: DemoSubscription = {
        ...sub,
        id: `SUB-${Date.now().toString().slice(-6)}`,
        createdAt: new Date().toLocaleDateString('ko-KR'),
      };
      setSubscriptions((prev) => [entry, ...prev]);
    },
    []
  );

  const addDemoOrder = useCallback((order: Omit<DemoOrder, 'id' | 'createdAt'>) => {
    const entry: DemoOrder = {
      ...order,
      id: `ORD-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toLocaleDateString('ko-KR'),
    };
    setOrders((prev) => [entry, ...prev]);
  }, []);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        subscriptions,
        orders,
        cartCount,
        toastMessage,
        activeModal,
        openModal: setActiveModal,
        closeModal: () => setActiveModal(null),
        showToast,
        addToCart,
        addManyToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        toggleWishlist,
        isWishlisted,
        addDemoSubscription,
        addDemoOrder,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
