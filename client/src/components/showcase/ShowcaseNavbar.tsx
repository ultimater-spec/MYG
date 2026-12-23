import { useState, type RefObject } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { showcaseNavItems, type ShowcaseChapter } from './showcaseConfig';
import { useScrollLock } from '@/hooks/useScrollLock';
import { drawerBackdropVariants, drawerPanelVariants, MYG_EASE } from '@/lib/motion';
import { cn } from '@/lib/cn';

interface ShowcaseNavbarProps {
  activeId: ShowcaseChapter['id'];
  progressBarRef: RefObject<HTMLDivElement>;
  onNavigate: (id: ShowcaseChapter['id']) => void;
}

export function ShowcaseNavbar({
  activeId,
  progressBarRef,
  onNavigate,
}: ShowcaseNavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  useScrollLock(mobileOpen);

  const activeItem = showcaseNavItems.find((i) => i.id === activeId) ?? showcaseNavItems[0];
  const isDark = activeItem.theme === 'dark';

  const handleClick = (id: ShowcaseChapter['id']) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-40 border-b transition-colors duration-500',
          isDark
            ? 'border-[#C9A96E]/20 bg-[#121110]/95 text-[#F6F1E7]'
            : 'border-[#121110]/10 bg-[#F6F1E7]/95 text-[#121110]',
        )}
      >
        {/* Minimal champagne-gold scroll progress hairline */}
        <div
          ref={progressBarRef}
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] origin-left bg-[#C9A96E] will-change-transform"
          style={{ transform: 'scaleX(0)' }}
        />

        <div className="mx-auto flex h-[72px] w-full max-w-container items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* MYG Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleClick('mobiles')}
            aria-label="MYG — Back to top"
            className="inline-flex items-baseline gap-1.5 font-display text-2xl font-bold tracking-[-0.06em]"
          >
            <span>MYG</span>
            <span className="inline-block h-2 w-2 bg-[#C9A96E]" aria-hidden="true" />
          </button>

          {/* Clean Brand Showcase Navigation (NO cart, NO wishlist, NO checkout) */}
          <nav aria-label="Brand showcase navigation" className="hidden md:block">
            <ul className="flex items-center gap-7 lg:gap-9">
              {showcaseNavItems.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleClick(item.id)}
                      className={cn(
                        'relative py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors',
                        isActive
                          ? isDark
                            ? 'text-[#E8D5B0]'
                            : 'text-[#8A6C37]'
                          : isDark
                            ? 'text-[#F6F1E7]/70 hover:text-[#F6F1E7]'
                            : 'text-[#121110]/65 hover:text-[#121110]',
                      )}
                    >
                      {item.label}
                      {isActive && (
                        <motion.span
                          layoutId="showcase-nav-underline"
                          transition={{ duration: 0.3, ease: MYG_EASE }}
                          className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#C9A96E]"
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className={cn(
              'inline-flex h-10 w-10 items-center justify-center border transition-colors md:hidden',
              isDark ? 'border-[#C9A96E]/35 text-[#F6F1E7]' : 'border-[#121110]/20 text-[#121110]',
            )}
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true">
            <motion.div
              variants={drawerBackdropVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-[#0B0A09]/70"
            />
            <motion.nav
              variants={drawerPanelVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="absolute inset-y-0 right-0 flex w-full max-w-xs flex-col justify-between bg-[#121110] text-[#F6F1E7]"
            >
              <div>
                <div className="flex h-[72px] items-center justify-between border-b border-[#C9A96E]/20 px-6">
                  <span className="inline-flex items-baseline gap-1.5 font-display text-xl font-bold tracking-[-0.06em]">
                    <span>MYG</span>
                    <span className="inline-block h-2 w-2 bg-[#C9A96E]" />
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-9 w-9 items-center justify-center border border-[#C9A96E]/30"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <ul className="divide-y divide-[#C9A96E]/15 border-b border-[#C9A96E]/15">
                  {showcaseNavItems.map((item, idx) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => handleClick(item.id)}
                        className="flex w-full items-center gap-4 px-6 py-4 text-left transition-colors hover:bg-[#1B1917]"
                      >
                        <span className="font-mono text-[10px] text-[#C9A96E]">
                          0{idx + 1}
                        </span>
                        <span
                          className={cn(
                            'font-mono text-xs uppercase tracking-[0.16em]',
                            activeId === item.id ? 'text-[#E8D5B0]' : 'text-[#F6F1E7]',
                          )}
                        >
                          {item.label}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-[#C9A96E]/20 p-6 font-mono text-[10px] uppercase tracking-[0.18em] text-[#C9A96E]/80">
                Brand Showcase · 2026
              </div>
            </motion.nav>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

