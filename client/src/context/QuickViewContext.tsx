import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import type { Product } from '@/types/product';

interface QuickViewContextValue {
  product: Product | null;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
}

const QuickViewContext = createContext<QuickViewContextValue | null>(null);

export function QuickViewProvider({ children }: { children: ReactNode }) {
  const [product, setProduct] = useState<Product | null>(null);

  const openQuickView = useCallback((item: Product) => setProduct(item), []);
  const closeQuickView = useCallback(() => setProduct(null), []);

  const value = useMemo<QuickViewContextValue>(
    () => ({ product, openQuickView, closeQuickView }),
    [product, openQuickView, closeQuickView],
  );

  return <QuickViewContext.Provider value={value}>{children}</QuickViewContext.Provider>;
}

export function useQuickView(): QuickViewContextValue {
  const ctx = useContext(QuickViewContext);
  if (!ctx) {
    throw new Error('useQuickView must be used within a QuickViewProvider');
  }
  return ctx;
}

