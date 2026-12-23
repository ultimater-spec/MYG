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
import { readSafeWishlistItems, writeSafeJson } from '@/lib/storage';
import type { Product } from '@/types/product';

const STORAGE_KEY = 'myg_wishlist_v1';

interface WishlistContextValue {
  items: Product[];
  isOpen: boolean;
  count: number;
  openWishlist: () => void;
  closeWishlist: () => void;
  toggleWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
}

const WishlistContext = createContext<WishlistContextValue | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const initialRef = useRef<{ items: Product[]; skippedCount: number } | null>(null);
  if (initialRef.current === null) {
    initialRef.current = readSafeWishlistItems(STORAGE_KEY);
  }

  const [items, setItems] = useState<Product[]>(initialRef.current.items);
  const [isOpen, setIsOpen] = useState(false);

  const hadCorruptedLoadRef = useRef(initialRef.current.skippedCount > 0);
  const userMutatedRef = useRef(false);

  useEffect(() => {
    if (hadCorruptedLoadRef.current && !userMutatedRef.current) {
      return;
    }
    writeSafeJson(STORAGE_KEY, items);
  }, [items]);

  const openWishlist = useCallback(() => setIsOpen(true), []);
  const closeWishlist = useCallback(() => setIsOpen(false), []);

  const toggleWishlist = useCallback((product: Product) => {
    if (!product?.id) return;
    userMutatedRef.current = true;
    setItems((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) return prev.filter((item) => item.id !== product.id);
      return [product, ...prev];
    });
  }, []);

  const removeFromWishlist = useCallback((productId: string) => {
    userMutatedRef.current = true;
    setItems((prev) => prev.filter((item) => item.id !== productId));
  }, []);

  const isWishlisted = useCallback(
    (productId: string) => items.some((item) => item.id === productId),
    [items],
  );

  const value = useMemo<WishlistContextValue>(
    () => ({
      items,
      isOpen,
      count: items.length,
      openWishlist,
      closeWishlist,
      toggleWishlist,
      removeFromWishlist,
      isWishlisted,
    }),
    [items, isOpen, openWishlist, closeWishlist, toggleWishlist, removeFromWishlist, isWishlisted],
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist(): WishlistContextValue {
  const ctx = useContext(WishlistContext);
  if (!ctx) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return ctx;
}
