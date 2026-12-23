import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Category } from '@/types/category';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/cn';

interface CategoryCardProps {
  category: Category;
  variant?: 'default' | 'compact';
  className?: string;
}

export function CategoryCard({ category, variant = 'default', className }: CategoryCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const canHover = useMediaQuery('(hover: hover) and (pointer: fine)');
  const reducedMotion = useReducedMotion();
  const enableTilt = canHover && !reducedMotion;
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enableTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rotateX: -py * 4.5, rotateY: px * 4.5, y: -4 });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, y: 0 });
  };

  return (
    <div data-stagger-item className={cn('h-full', className)}>
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={enableTilt ? tilt : undefined}
        transition={{ type: 'spring', stiffness: 260, damping: 22, mass: 0.6 }}
        style={enableTilt ? { transformPerspective: 1000 } : undefined}
        className="h-full"
      >
        <Link
          to={category.href}
          className="group flex h-full flex-col border border-myg-border bg-myg-white transition-colors duration-200 hover:border-myg-black"
        >
          <div className="flex items-center justify-between border-b border-myg-border px-4 py-3 font-mono text-[10px] uppercase tracking-[0.14em]">
            <span className="font-semibold text-myg-orange">{category.index}</span>
            <span className="text-myg-muted">{category.itemCountLabel}</span>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden bg-myg-surface">
            <img
              src={category.imageUrl}
              alt={category.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
            />
            <span
              aria-hidden="true"
              className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center border border-myg-black/15 bg-myg-white text-myg-black transition-all duration-200 group-hover:border-myg-orange group-hover:bg-myg-orange group-hover:text-myg-white"
            >
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </div>

          <div
            className={cn(
              'flex flex-1 flex-col justify-between',
              variant === 'compact' ? 'p-4' : 'p-5',
            )}
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-myg-muted">
                {category.eyebrow}
              </p>
              <h3
                className={cn(
                  'mt-1.5 font-display font-bold tracking-[-0.02em] text-myg-black transition-colors group-hover:text-myg-orange',
                  variant === 'compact' ? 'text-lg' : 'text-xl',
                )}
              >
                {category.name}
              </h3>
              {variant === 'default' && (
                <p className="mt-2 text-sm leading-relaxed text-myg-muted">
                  {category.description}
                </p>
              )}
            </div>

            {variant === 'default' && (
              <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-myg-border pt-3.5 font-mono text-[10px] uppercase tracking-[0.08em] text-myg-black/80">
                {category.highlights.map((highlight) => (
                  <span key={highlight} className="inline-flex items-center gap-1.5">
                    <span className="h-1 w-1 bg-myg-orange" aria-hidden="true" />
                    {highlight}
                  </span>
                ))}
              </div>
            )}
          </div>
        </Link>
      </motion.div>
    </div>
  );
}
