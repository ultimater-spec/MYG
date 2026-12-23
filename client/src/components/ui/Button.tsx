import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'inverse';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-myg-orange text-myg-white border border-myg-orange hover:bg-myg-orange-hover hover:border-myg-orange-hover',
  secondary:
    'bg-myg-black text-myg-white border border-myg-black hover:bg-myg-charcoal',
  outline:
    'bg-transparent text-myg-black border border-myg-black hover:bg-myg-black hover:text-myg-white',
  ghost:
    'bg-transparent text-myg-black border border-transparent hover:bg-myg-surface',
  inverse:
    'bg-myg-white text-myg-black border border-myg-white hover:bg-myg-surface',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-xs tracking-[0.06em]',
  md: 'h-11 px-6 text-xs tracking-[0.08em]',
  lg: 'h-13 px-8 py-3.5 text-sm tracking-[0.06em]',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'secondary', size = 'md', fullWidth = false, type = 'button', ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          'inline-flex items-center justify-center gap-2 whitespace-nowrap font-display font-semibold uppercase transition-colors duration-200 disabled:pointer-events-none disabled:opacity-45',
          variantClasses[variant],
          sizeClasses[size],
          fullWidth && 'w-full',
          className,
        )}
        {...props}
      />
    );
  },
);

Button.displayName = 'Button';

