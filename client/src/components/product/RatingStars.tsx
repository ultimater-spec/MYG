import { Star } from 'lucide-react';
import { cn } from '@/lib/cn';

interface RatingStarsProps {
  rating: number;
  reviewCount?: number;
  size?: 'xs' | 'sm' | 'md';
  showNumeric?: boolean;
  className?: string;
}

export function RatingStars({
  rating,
  reviewCount,
  size = 'sm',
  showNumeric = true,
  className,
}: RatingStarsProps) {
  const rounded = Math.round(rating);
  const iconClass =
    size === 'xs' ? 'h-3 w-3' : size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';

  return (
    <div
      className={cn('inline-flex items-center gap-1.5', className)}
      aria-label={`Rated ${rating.toFixed(1)} out of 5 stars`}
    >
      <span className="inline-flex items-center gap-0.5 text-myg-orange">
        {Array.from({ length: 5 }).map((_, idx) => (
          <Star
            key={idx}
            className={cn(
              iconClass,
              idx < rounded ? 'fill-myg-orange text-myg-orange' : 'text-myg-border',
            )}
          />
        ))}
      </span>
      {showNumeric && (
        <span className="font-mono text-[11px] font-medium text-myg-black tabular-nums">
          {rating.toFixed(1)}
        </span>
      )}
      {reviewCount !== undefined && (
        <span className="font-mono text-[10px] text-myg-muted tabular-nums">
          ({reviewCount})
        </span>
      )}
    </div>
  );
}

