import { Minus, Plus, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { CartItem } from '@/types/cart';
import { formatPrice } from '@/lib/format';

interface CartItemRowProps {
  item: CartItem;
  onUpdateQuantity: (quantity: number) => void;
  onRemove: () => void;
  onNavigate: () => void;
}

export function CartItemRow({
  item,
  onUpdateQuantity,
  onRemove,
  onNavigate,
}: CartItemRowProps) {
  return (
    <div className="flex gap-4 py-4">
      <Link
        to={`/product/${item.product.slug}`}
        onClick={onNavigate}
        className="h-20 w-20 shrink-0 overflow-hidden border border-myg-border bg-myg-surface"
      >
        <img
          src={item.product.imageUrl}
          alt={item.product.name}
          className="h-full w-full object-cover"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between">
        <div className="flex items-start justify-between gap-2">
          <div>
            <Link
              to={`/product/${item.product.slug}`}
              onClick={onNavigate}
              className="font-display text-sm font-bold leading-snug text-myg-black hover:text-myg-orange"
            >
              {item.product.name}
            </Link>
            {item.selectedOption && (
              <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-myg-muted">
                {item.selectedOption}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onRemove}
            aria-label={`Remove ${item.product.name}`}
            className="text-myg-muted transition-colors hover:text-myg-orange"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="inline-flex items-center border border-myg-border">
            <button
              type="button"
              onClick={() => onUpdateQuantity(item.quantity - 1)}
              aria-label="Decrease quantity"
              className="inline-flex h-7 w-7 items-center justify-center hover:bg-myg-surface"
            >
              <Minus className="h-3 w-3" />
            </button>
            <span className="w-8 text-center font-mono text-xs tabular-nums">
              {item.quantity}
            </span>
            <button
              type="button"
              onClick={() => onUpdateQuantity(item.quantity + 1)}
              aria-label="Increase quantity"
              className="inline-flex h-7 w-7 items-center justify-center hover:bg-myg-surface"
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>

          <span className="font-display text-sm font-bold text-myg-black tabular-nums">
            {formatPrice(item.product.price * item.quantity)}
          </span>
        </div>
      </div>
    </div>
  );
}

