import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { calculateCartTotals, resolvePromoCode } from '@/lib/cartMath';
import {
  readSafeCartItems,
  readSafeString,
  writeSafeJson,
  writeSafeString,
} from '@/lib/storage';
import type { CartItem } from '@/types/cart';
import type { Product } from '@/types/product';

const STORAGE_KEY = 'myg_cart_v1';
const PROMO_STORAGE_KEY = 'myg_cart_promo_v1';

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  itemCount: number;
  originalSubtotal: number;
  subtotal: number;
  productDiscount: number;
  promoDiscount: number;
  totalDiscount: number;
  finalTotal: number;
  promoCode: string | null;
  promoLabel: string | null;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (product: Product, selectedOption?: string, quantity?: number) => void;
  removeItem: (productId: string, selectedOption?: string) => void;
  updateQuantity: (productId: string, quantity: number, selectedOption?: string) => void;
  applyPromoCode: (code: string) => { ok: boolean; message: string };
  removePromoCode: () => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const initialRef = useRef<{ items: CartItem[]; skippedCount: number } | null>(null);
  if (initialRef.current === null) {
    initialRef.current = readSafeCartItems(STORAGE_KEY);
  }

  const [items, setItems] = useState<CartItem[]>(initialRef.current.items);
  const [promoCode, setPromoCode] = useState<string | null>(() => {
    const raw = readSafeString(PROMO_STORAGE_KEY);
    return raw && resolvePromoCode(raw) ? raw : null;
  });
  const [isOpen, setIsOpen] = useState(false);

  // Guard against overwriting potentially corrupted raw localStorage on initial load
  const hadCorruptedLoadRef = useRef(initialRef.current.skippedCount > 0);
  const userMutatedRef = useRef(false);

  useEffect(() => {
    if (hadCorruptedLoadRef.current && !userMutatedRef.current) {
      return;
    }
    writeSafeJson(STORAGE_KEY, items);
  }, [items]);

  useEffect(() => {
    if (promoCode) {
      writeSafeString(PROMO_STORAGE_KEY, promoCode);
    } else if (userMutatedRef.current) {
      writeSafeString(PROMO_STORAGE_KEY, null);
    }
  }, [promoCode]);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);
  const toggleCart = useCallback(() => setIsOpen((prev) => !prev), []);

  const addItem = useCallback((product: Product, selectedOption?: string, quantity = 1) => {
    if (!product?.inStock) return;
    userMutatedRef.current = true;
    setItems((prev) => {
      const optionKey = selectedOption ?? product.options?.[0]?.values[0];
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedOption === optionKey,
      );

      if (existingIndex >= 0) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + Math.max(1, quantity),
        };
        return next;
      }

      return [...prev, { product, selectedOption: optionKey, quantity: Math.max(1, quantity) }];
    });
    setIsOpen(true);
  }, []);

  const removeItem = useCallback((productId: string, selectedOption?: string) => {
    userMutatedRef.current = true;
    setItems((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && item.selectedOption === selectedOption),
      ),
    );
  }, []);

  const updateQuantity = useCallback(
    (productId: string, quantity: number, selectedOption?: string) => {
      userMutatedRef.current = true;
      if (quantity <= 0) {
        removeItem(productId, selectedOption);
        return;
      }
      setItems((prev) =>
        prev.map((item) =>
          item.product.id === productId && item.selectedOption === selectedOption
            ? { ...item, quantity }
            : item,
        ),
      );
    },
    [removeItem],
  );

  const applyPromoCode = useCallback((code: string) => {
    const matched = resolvePromoCode(code);
    if (!matched) {
      return { ok: false, message: 'Invalid code. Try demo code MYG10 or UPGRADE5.' };
    }
    userMutatedRef.current = true;
    setPromoCode(matched.code);
    return { ok: true, message: `${matched.code} applied — ${matched.label}` };
  }, []);

  const removePromoCode = useCallback(() => {
    userMutatedRef.current = true;
    setPromoCode(null);
  }, []);

  const clearCart = useCallback(() => {
    userMutatedRef.current = true;
    setItems([]);
    setPromoCode(null);
  }, []);

  const value = useMemo<CartContextValue>(() => {
    const totals = calculateCartTotals(items, promoCode);
    const rule = promoCode ? resolvePromoCode(promoCode) : null;

    return {
      items,
      isOpen,
      itemCount: totals.itemCount,
      originalSubtotal: totals.originalSubtotal,
      subtotal: totals.subtotal,
      productDiscount: totals.productDiscount,
      promoDiscount: totals.promoDiscount,
      totalDiscount: totals.totalDiscount,
      finalTotal: totals.finalTotal,
      promoCode,
      promoLabel: rule?.label ?? null,
      openCart,
      closeCart,
      toggleCart,
      addItem,
      removeItem,
      updateQuantity,
      applyPromoCode,
      removePromoCode,
      clearCart,
    };
  }, [
    items,
    isOpen,
    promoCode,
    openCart,
    closeCart,
    toggleCart,
    addItem,
    removeItem,
    updateQuantity,
    applyPromoCode,
    removePromoCode,
    clearCart,
  ]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
