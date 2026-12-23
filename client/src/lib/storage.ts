import type { CartItem } from '@/types/cart';
import type { Product } from '@/types/product';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function getSafeStorage(): Storage | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    return window.localStorage;
  } catch (err) {
    if (import.meta.env.DEV) {
      console.warn('[MYG Storage] localStorage is unavailable:', err);
    }
    return null;
  }
}

export function isValidProduct(value: unknown): value is Product {
  if (!isRecord(value)) return false;
  return (
    typeof value.id === 'string' &&
    value.id.length > 0 &&
    typeof value.slug === 'string' &&
    value.slug.length > 0 &&
    typeof value.name === 'string' &&
    typeof value.price === 'number' &&
    Number.isFinite(value.price) &&
    value.price >= 0 &&
    typeof value.imageUrl === 'string'
  );
}

export function normalizeProduct(raw: Product): Product {
  return {
    ...raw,
    brand: typeof raw.brand === 'string' ? raw.brand : 'MYG',
    sku: typeof raw.sku === 'string' ? raw.sku : raw.id,
    shortDescription: typeof raw.shortDescription === 'string' ? raw.shortDescription : '',
    description: typeof raw.description === 'string' ? raw.description : '',
    inStock: typeof raw.inStock === 'boolean' ? raw.inStock : true,
    specs: Array.isArray(raw.specs) ? raw.specs : [],
    compareAtPrice:
      typeof raw.compareAtPrice === 'number' && Number.isFinite(raw.compareAtPrice)
        ? raw.compareAtPrice
        : undefined,
  };
}

/**
 * Safely parses persisted cart items WITHOUT deleting localStorage automatically.
 * Valid items are preserved and normalized; malformed entries are skipped with a dev warning.
 */
export function readSafeCartItems(storageKey: string): {
  items: CartItem[];
  skippedCount: number;
} {
  const storage = getSafeStorage();
  if (!storage) return { items: [], skippedCount: 0 };

  let raw: string | null = null;
  try {
    raw = storage.getItem(storageKey);
  } catch (err) {
    if (import.meta.env.DEV) {
      console.warn(`[MYG Storage] Failed to read "${storageKey}":`, err);
    }
    return { items: [], skippedCount: 0 };
  }

  if (!raw) return { items: [], skippedCount: 0 };

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      if (import.meta.env.DEV) {
        console.warn(
          `[MYG Storage] Expected array in "${storageKey}", received ${typeof parsed}. Preserving raw entry untouched.`,
        );
      }
      return { items: [], skippedCount: 1 };
    }

    const items: CartItem[] = [];
    let skippedCount = 0;

    for (const entry of parsed) {
      if (!isRecord(entry) || !isValidProduct(entry.product)) {
        skippedCount += 1;
        continue;
      }

      const rawQty = Number(entry.quantity);
      const quantity = Number.isFinite(rawQty) && rawQty > 0 ? Math.floor(rawQty) : 1;
      const selectedOption =
        typeof entry.selectedOption === 'string' ? entry.selectedOption : undefined;

      items.push({
        product: normalizeProduct(entry.product),
        quantity,
        selectedOption,
      });
    }

    if (skippedCount > 0 && import.meta.env.DEV) {
      console.warn(
        `[MYG Storage] Skipped ${skippedCount} invalid cart entry(ies) from "${storageKey}" while preserving ${items.length} valid item(s).`,
      );
    }

    return { items, skippedCount };
  } catch (err) {
    if (import.meta.env.DEV) {
      console.warn(
        `[MYG Storage] Corrupted JSON in "${storageKey}" (left untouched for safety):`,
        err,
      );
    }
    return { items: [], skippedCount: 1 };
  }
}

/**
 * Safely parses persisted wishlist products WITHOUT deleting localStorage automatically.
 */
export function readSafeWishlistItems(storageKey: string): {
  items: Product[];
  skippedCount: number;
} {
  const storage = getSafeStorage();
  if (!storage) return { items: [], skippedCount: 0 };

  let raw: string | null = null;
  try {
    raw = storage.getItem(storageKey);
  } catch (err) {
    if (import.meta.env.DEV) {
      console.warn(`[MYG Storage] Failed to read "${storageKey}":`, err);
    }
    return { items: [], skippedCount: 0 };
  }

  if (!raw) return { items: [], skippedCount: 0 };

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      if (import.meta.env.DEV) {
        console.warn(
          `[MYG Storage] Expected array in "${storageKey}", received ${typeof parsed}. Preserving raw entry untouched.`,
        );
      }
      return { items: [], skippedCount: 1 };
    }

    const items: Product[] = [];
    let skippedCount = 0;

    for (const entry of parsed) {
      if (!isValidProduct(entry)) {
        skippedCount += 1;
        continue;
      }
      items.push(normalizeProduct(entry));
    }

    if (skippedCount > 0 && import.meta.env.DEV) {
      console.warn(
        `[MYG Storage] Skipped ${skippedCount} invalid wishlist entry(ies) from "${storageKey}" while preserving ${items.length} valid item(s).`,
      );
    }

    return { items, skippedCount };
  } catch (err) {
    if (import.meta.env.DEV) {
      console.warn(
        `[MYG Storage] Corrupted JSON in "${storageKey}" (left untouched for safety):`,
        err,
      );
    }
    return { items: [], skippedCount: 1 };
  }
}

export function readSafeString(storageKey: string): string | null {
  const storage = getSafeStorage();
  if (!storage) return null;
  try {
    return storage.getItem(storageKey);
  } catch {
    return null;
  }
}

export function writeSafeJson(storageKey: string, value: unknown): boolean {
  const storage = getSafeStorage();
  if (!storage) return false;
  try {
    storage.setItem(storageKey, JSON.stringify(value));
    return true;
  } catch (err) {
    if (import.meta.env.DEV) {
      console.warn(`[MYG Storage] Failed to persist "${storageKey}":`, err);
    }
    return false;
  }
}

export function writeSafeString(storageKey: string, value: string | null): boolean {
  const storage = getSafeStorage();
  if (!storage) return false;
  try {
    if (value === null) {
      storage.removeItem(storageKey);
    } else {
      storage.setItem(storageKey, value);
    }
    return true;
  } catch (err) {
    if (import.meta.env.DEV) {
      console.warn(`[MYG Storage] Failed to update "${storageKey}":`, err);
    }
    return false;
  }
}

