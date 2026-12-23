import { useRef, type ReactNode } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion, registerGsapPlugins } from './gsap';
import { useIsomorphicLayoutEffect } from '@/hooks/useGsapContext';
import { cn } from '@/lib/cn';

interface StaggerGridProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
  y?: number;
  itemSelector?: string;
  once?: boolean;
}

export function StaggerGrid({
  children,
  className,
  stagger = 0.08,
  y = 24,
  itemSelector = '[data-stagger-item]',
  once = false,
}: StaggerGridProps) {
  const ref = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    registerGsapPlugins();

    const items = el.querySelectorAll<HTMLElement>(itemSelector);
    if (!items.length) return;

    if (prefersReducedMotion()) {
      gsap.set(items, { clearProps: 'transform,opacity,visibility' });
      return;
    }

    const ctx = gsap.context(() => {
      const rect = el.getBoundingClientRect();
      const alreadyVisible = rect.top < window.innerHeight * 0.96;

      if (alreadyVisible) {
        gsap.fromTo(
          items,
          { opacity: 0, y: Math.min(y, 16) },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
        );
        return;
      }

      gsap.set(items, { opacity: 0, y });

      const tween = gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: 0.68,
        stagger,
        ease: 'power3.out',
        clearProps: 'transform',
        paused: true,
      });

      ScrollTrigger.create({
        trigger: el,
        start: 'top 90%',
        end: 'bottom 5%',
        invalidateOnRefresh: true,
        onEnter: () => tween.play(),
        onEnterBack: () => {
          if (!once) tween.play();
        },
        onLeaveBack: () => {
          if (!once) tween.reverse();
        },
      });
    }, ref);

    return () => {
      ctx.revert();
    };
  }, [stagger, y, itemSelector, once]);

  return (
    <div ref={ref} data-stagger-grid className={cn(className)}>
      {children}
    </div>
  );
}
