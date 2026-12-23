import { forwardRef, type InputHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, ...props }, ref) => {
    const inputId = id ?? props.name;
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-myg-black"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            'h-11 w-full border border-myg-border bg-myg-white px-3.5 text-sm text-myg-black placeholder:text-myg-muted/70 transition-colors focus:border-myg-black focus:outline-none',
            error && 'border-myg-orange',
            className,
          )}
          {...props}
        />
        {error && <p className="text-xs text-myg-orange">{error}</p>}
      </div>
    );
  },
);

Input.displayName = 'Input';

