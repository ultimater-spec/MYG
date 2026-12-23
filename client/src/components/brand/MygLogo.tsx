import { cn } from '@/lib/cn';

interface MygLogoProps {
  tone?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeMap = {
  sm: { text: 'text-lg', square: 'h-2 w-2' },
  md: { text: 'text-2xl', square: 'h-2.5 w-2.5' },
  lg: { text: 'text-3xl', square: 'h-3 w-3' },
};

export function MygLogo({ tone = 'dark', size = 'md', className }: MygLogoProps) {
  const s = sizeMap[size];
  return (
    <span
      className={cn(
        'inline-flex items-baseline gap-1 font-display font-bold leading-none tracking-[-0.06em]',
        tone === 'dark' ? 'text-myg-black' : 'text-myg-white',
        s.text,
        className,
      )}
    >
      <span>MYG</span>
      <span
        className={cn('inline-block shrink-0 bg-myg-orange', s.square)}
        aria-hidden="true"
      />
    </span>
  );
}

