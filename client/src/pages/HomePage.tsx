import { useCallback, useEffect, useRef, useState } from 'react';
import { ScrollTrigger, refreshScrollTriggers } from '@/animations/gsap';
import { useLenisScroll } from '@/hooks/useLenisScroll';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import {
  AboutSection,
  ContactFooter,
  ShowcaseJourney,
  ShowcaseNavbar,
  productShowcaseChapters,
  showcaseNavItems,
  type ShowcaseChapter,
} from '@/components/showcase';

export default function HomePage() {
  const [activeId, setActiveId] = useState<ShowcaseChapter['id']>('mobiles');
  const progressBarRef = useRef<HTMLDivElement>(null);
  const pinnedRangeRef = useRef<{ start: number; end: number } | null>(null);

  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const reducedMotion = useReducedMotion();
  const usePinned = isDesktop && !reducedMotion;

  const { scrollToSection, scrollToY } = useLenisScroll(true);

  const handleRegisterRange = useCallback((start: number, end: number) => {
    pinnedRangeRef.current = { start, end };
  }, []);

  const handleNavigate = useCallback(
    (id: ShowcaseChapter['id']) => {
      const stageChapter = productShowcaseChapters.find((c) => c.id === id);
      if (stageChapter && usePinned && pinnedRangeRef.current) {
        const { start, end } = pinnedRangeRef.current;
        const targetY = start + (end - start) * stageChapter.stageProgress;
        scrollToY(targetY);
        setActiveId(id);
        return;
      }
      scrollToSection(id);
    },
    [scrollToSection, scrollToY, usePinned],
  );

  useEffect(() => {
    const progressTrigger = ScrollTrigger.create({
      start: 0,
      end: 'max',
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, self.progress))})`;
        }
      },
    });

    const sectionTriggers = (['about', 'contact'] as const).map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      return ScrollTrigger.create({
        trigger: el,
        start: 'top 50%',
        end: 'bottom 50%',
        invalidateOnRefresh: true,
        onEnter: () => setActiveId(id),
        onEnterBack: () => setActiveId(id),
      });
    });

    // When scrolling on mobile (non-sticky), spy all 4 product chapters directly
    const mobileTriggers = usePinned
      ? []
      : showcaseNavItems.map((item) => {
          const el = document.getElementById(item.id);
          if (!el) return null;
          return ScrollTrigger.create({
            trigger: el,
            start: 'top 45%',
            end: 'bottom 45%',
            invalidateOnRefresh: true,
            onEnter: () => setActiveId(item.id),
            onEnterBack: () => setActiveId(item.id),
          });
        });

    refreshScrollTriggers();

    return () => {
      progressTrigger.kill();
      sectionTriggers.forEach((t) => t?.kill());
      mobileTriggers.forEach((t) => t?.kill());
    };
  }, [usePinned]);

  return (
    <div className="relative bg-[#121110]">
      <ShowcaseNavbar
        activeId={activeId}
        progressBarRef={progressBarRef}
        onNavigate={handleNavigate}
      />

      {/* Sections 1–4: Continuous Cinematic 3D Transition Journey */}
      <ShowcaseJourney
        onActiveChapterChange={setActiveId}
        onRegisterScrollRange={handleRegisterRange}
        onJumpToNext={() => handleNavigate('about')}
      />

      {/* Section 5: About MYG */}
      <AboutSection />

      {/* Section 6: Contact & Footer */}
      <ContactFooter onNavigate={handleNavigate} />
    </div>
  );
}
