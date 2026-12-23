import { calculateSavingsPercent, formatPrice } from '@/lib/format';
import { cn } from '@/lib/cn';

interface ProductPriceProps {
  price: number;
  compareAtPrice?: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function ProductPrice({
  price,
  compareAtPrice,
  size = 'md',
  className,
}: ProductPriceProps) {
  const savings = calculateSavingsPercent(price, compareAtPrice);

  return (
    <div className={cn('flex flex-wrap items-baseline gap-2 tabular-nums', className)}>
      <span
        className={cn(
          'font-display font-bold text-myg-black',
          size === 'sm' && 'text-base',
          size === 'md' && 'text-lg',
          size === 'lg' && 'text-3xl',
        )}
      >
        {formatPrice(price)}
      </span>

      {compareAtPrice && compareAtPrice > price && (
        <span className="font-mono text-xs text-myg-muted line-through">
          {formatPrice(compareAtPrice)}
        </span>
      )}

      {savings && (
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-myg-orange">
          -{savings}%
        </span>
      )}
    </div>
  );
}

