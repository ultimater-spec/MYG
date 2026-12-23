import type { CartItem } from '@/types/cart';

export interface PromoRule {
  code: string;
  label: string;
  percentOff: number;
}

export const DEMO_PROMO_CODES: Record<string, PromoRule> = {
  MYG10: { code: 'MYG10', label: '10% Welcome Discount', percentOff: 10 },
  UPGRADE5: { code: 'UPGRADE5', label: '5% Member Bonus', percentOff: 5 },
};

export interface CartTotals {
  itemCount: number;
  originalSubtotal: number;
  subtotal: number;
  productDiscount: number;
  promoDiscount: number;
  totalDiscount: number;
  finalTotal: number;
}

export function resolvePromoCode(input: string): PromoRule | null {
  const normalized = input.trim().toUpperCase();
  if (!normalized) return null;
  return DEMO_PROMO_CODES[normalized] ?? null;
}

export function calculateCartTotals(
  items: CartItem[],
  appliedPromoCode?: string | null,
): CartTotals {
  let itemCount = 0;
  let originalSubtotal = 0;
  let subtotal = 0;

  for (const item of items) {
    const qty = Math.max(0, item.quantity);
    itemCount += qty;
    const unitPrice = item.product.price;
    const unitOriginal =
      item.product.compareAtPrice && item.product.compareAtPrice > unitPrice
        ? item.product.compareAtPrice
        : unitPrice;

    subtotal += unitPrice * qty;
    originalSubtotal += unitOriginal * qty;
  }

  const productDiscount = Math.max(0, originalSubtotal - subtotal);
  const promoRule = appliedPromoCode ? resolvePromoCode(appliedPromoCode) : null;
  const promoDiscount = promoRule ? Math.round((subtotal * promoRule.percentOff) / 100) : 0;
  const totalDiscount = productDiscount + promoDiscount;
  const finalTotal = Math.max(0, subtotal - promoDiscount);

  return {
    itemCount,
    originalSubtotal,
    subtotal,
    productDiscount,
    promoDiscount,
    totalDiscount,
    finalTotal,
  };
}

