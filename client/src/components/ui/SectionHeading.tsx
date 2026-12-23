import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface SectionHeadingProps {
  eyebrow?: string;
  index?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  dark?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  index,
  title,
  description,
  action,
  dark = false,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-5 border-b pb-6 md:flex-row md:items-end md:justify-between',
        dark ? 'border-myg-border-dark' : 'border-myg-border',
        className,
      )}
    >
      <div className="max-w-2xl">
        {(eyebrow || index) && (
          <div className="mb-3 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em]">
            {index && <span className="font-semibold text-myg-orange">{index}</span>}
            {eyebrow && (
              <span className={dark ? 'text-myg-muted-dark' : 'text-myg-muted'}>{eyebrow}</span>
            )}
          </div>
        )}
        <h2
          className={cn(
            'font-display text-display-lg font-bold tracking-[-0.03em]',
            dark ? 'text-myg-white' : 'text-myg-black',
          )}
        >
          {title}
        </h2>
        {description && (
          <p
            className={cn(
              'mt-3 max-w-xl text-sm leading-relaxed md:text-base',
              dark ? 'text-myg-muted-dark' : 'text-myg-muted',
            )}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

