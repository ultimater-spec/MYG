import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

type BadgeVariant = 'default' | 'orange' | 'dark' | 'outline';

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: 'bg-myg-surface text-myg-black border-myg-border',
  orange: 'bg-myg-orange text-myg-white border-myg-orange',
  dark: 'bg-myg-black text-myg-white border-myg-black',
  outline: 'bg-transparent text-myg-black border-myg-black/25',
};

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 border px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em]',
        variantStyles[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}

