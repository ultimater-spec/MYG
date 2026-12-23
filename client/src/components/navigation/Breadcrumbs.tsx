import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-myg-muted">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
            {idx > 0 && <ChevronRight className="h-3 w-3 text-myg-muted/60" aria-hidden="true" />}
            {item.href && !isLast ? (
              <Link to={item.href} className="transition-colors hover:text-myg-black">
                {item.label}
              </Link>
            ) : (
              <span className={isLast ? 'text-myg-black' : undefined}>{item.label}</span>
            )}
          </span>
        );
      })}
    </nav>
  );
}

