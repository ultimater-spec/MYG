import type { ProductSpec } from '@/types/product';

interface QuickSpecsListProps {
  specs: ProductSpec[];
  max?: number;
}

export function QuickSpecsList({ specs, max }: QuickSpecsListProps) {
  const visible = max ? specs.slice(0, max) : specs;

  return (
    <dl className="divide-y divide-myg-border border-y border-myg-border">
      {visible.map((spec) => (
        <div key={spec.label} className="flex items-center justify-between gap-4 py-2.5 text-xs">
          <dt className="font-mono uppercase tracking-[0.08em] text-myg-muted">{spec.label}</dt>
          <dd className="text-right font-medium text-myg-black">{spec.value}</dd>
        </div>
      ))}
    </dl>
  );
}

