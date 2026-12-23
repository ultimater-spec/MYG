import { useRef, type ReactNode } from 'react';
import { gsap, prefersReducedMotion, registerGsapPlugins } from './gsap';
import { useIsomorphicLayoutEffect } from '@/hooks/useGsapContext';
import { cn } from '@/lib/cn';

interface ParallaxFrameProps {
  children: ReactNode;
  className?: string;
  offsetY?: number;
}

export function ParallaxFrame({ children, className, offsetY = 36 }: ParallaxFrameProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    const inner = innerRef.current;
    if (!wrapper || !inner) return;

    registerGsapPlugins();

    if (prefersReducedMotion()) {
      gsap.set(inner, { clearProps: 'transform' });
      return;
    }

    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    const distance = isMobile ? offsetY * 0.45 : offsetY;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        inner,
        { y: -distance / 2 },
        {
          y: distance / 2,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapper,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.45,
            invalidateOnRefresh: true,
          },
        },
      );
    }, wrapperRef);

    return () => {
      ctx.revert();
    };
  }, [offsetY]);

  return (
    <div ref={wrapperRef} data-parallax-frame className={cn('overflow-hidden', className)}>
      <div ref={innerRef} data-parallax-inner className="h-full w-full will-change-transform">
        {children}
      </div>
    </div>
  );
}
