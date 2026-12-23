import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface ContainerProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  className?: string;
  as?: ElementType;
}

export function Container({ children, className, as: Tag = 'div', ...props }: ContainerProps) {
  return (
    <Tag
      className={cn('mx-auto w-full max-w-container px-5 sm:px-8 lg:px-12', className)}
      {...props}
    >
      {children}
    </Tag>
  );
}

