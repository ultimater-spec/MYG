import { useRef, type ReactNode } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion, registerGsapPlugins } from './gsap';
import { useIsomorphicLayoutEffect } from '@/hooks/useGsapContext';
import { cn } from '@/lib/cn';

interface RevealProps {
  children: ReactNode;
  className?: string;
  y?: number;
  delay?: number;
  duration?: number;
  once?: boolean;
}

export function Reveal({
  children,
  className,
  y = 26,
  delay = 0,
  duration = 0.72,
  once = false,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    registerGsapPlugins();

    if (prefersReducedMotion()) {
      gsap.set(el, { clearProps: 'transform,opacity,visibility' });
      return;
    }

    const ctx = gsap.context(() => {
      const rect = el.getBoundingClientRect();
      const alreadyVisible = rect.top < window.innerHeight * 0.96;

      if (alreadyVisible) {
        gsap.fromTo(
          el,
          { opacity: 0, y: Math.min(y, 18) },
          {
            opacity: 1,
            y: 0,
            delay,
            duration: Math.min(duration, 0.55),
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
        );
        return;
      }

      gsap.set(el, { opacity: 0, y });

      const tween = gsap.to(el, {
        opacity: 1,
        y: 0,
        delay,
        duration,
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
  }, [y, delay, duration, once]);

  return (
    <div ref={ref} data-reveal className={cn(className)}>
      {children}
    </div>
  );
}
