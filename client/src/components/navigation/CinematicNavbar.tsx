import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Heart, Menu, ShoppingBag, X } from 'lucide-react';
import { storyChapters } from '@/config/chapters';
import { MygLogo } from '@/components/brand/MygLogo';
import { Container } from '@/components/ui/Container';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useScrollLock } from '@/hooks/useScrollLock';
import { drawerBackdropVariants, drawerPanelVariants, MYG_EASE } from '@/lib/motion';
import { cn } from '@/lib/cn';

interface CinematicNavbarProps {
  activeChapterId: string;
  scrollProgress: number;
  onNavigateChapter: (id: string) => void;
}

const navChapters = storyChapters.filter((c) => c.showInNav);

export function CinematicNavbar({
  activeChapterId,
  scrollProgress,
  onNavigateChapter,
}: CinematicNavbarProps) {
  const { itemCount, openCart } = useCart();
  const { count: wishlistCount, openWishlist } = useWishlist();
  const [mobileOpen, setMobileOpen] = useState(false);

  useScrollLock(mobileOpen);

  const activeChapter = storyChapters.find((c) => c.id === activeChapterId) ?? storyChapters[0];
  const isDark = activeChapter.theme === 'dark';

  const handleSelect = (id: string) => {
    setMobileOpen(false);
    onNavigateChapter(id);
  };

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300',
          isDark
            ? 'border-myg-white/10 bg-myg-black text-myg-white'
            : 'border-myg-border bg-myg-white text-myg-black',
        )}
      >
        {/* Top 2px live orange chapter scroll progress hairline */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] origin-left bg-myg-orange transition-transform duration-75"
          style={{ transform: `scaleX(${Math.min(1, Math.max(0, scrollProgress))})` }}
        />

        <Container className="flex h-[68px] items-center justify-between gap-4">
          {/* Left: Logo + Current Chapter Indicator */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => handleSelect('intro')}
              aria-label="MYG — Back to top"
              className="shrink-0"
            >
              <MygLogo tone={isDark ? 'light' : 'dark'} size="md" />
            </button>
            <span
              className={cn(
                'hidden items-center gap-2 border-l pl-4 font-mono text-[10px] uppercase tracking-[0.14em] sm:inline-flex',
                isDark
                  ? 'border-myg-white/15 text-myg-white/60'
                  : 'border-myg-border text-myg-muted',
              )}
            >
              <span className="font-semibold text-myg-orange">{activeChapter.index}</span>
              <span>{activeChapter.label}</span>
            </span>
          </div>

          {/* Right: Chapter Navigation + Wishlist + Cart */}
          <div className="flex items-center gap-2 lg:gap-6">
            <nav aria-label="Chapter navigation" className="hidden lg:block">
              <ul className="flex items-center gap-5">
                {navChapters.map((chapter) => {
                  const isActive = activeChapterId === chapter.id;
                  return (
                    <li key={chapter.id}>
                      <button
                        type="button"
                        onClick={() => handleSelect(chapter.id)}
                        className={cn(
                          'relative py-2 font-display text-[12px] font-semibold uppercase tracking-[0.06em] transition-colors',
                          isActive
                            ? 'text-myg-orange'
                            : isDark
                              ? 'text-myg-white/75 hover:text-myg-white'
                              : 'text-myg-black/75 hover:text-myg-black',
                        )}
                      >
                        {chapter.navLabel}
                        {isActive && (
                          <motion.span
                            layoutId="chapter-active-indicator"
                            transition={{ duration: 0.28, ease: MYG_EASE }}
                            className="absolute inset-x-0 bottom-0 h-[2px] bg-myg-orange"
                          />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={openWishlist}
                aria-label={`Open wishlist (${wishlistCount} saved)`}
                className={cn(
                  'inline-flex h-9 items-center gap-1.5 border px-2.5 font-mono text-xs transition-colors',
                  isDark
                    ? 'border-myg-white/15 bg-myg-white/5 text-myg-white hover:border-myg-white/40'
                    : 'border-myg-border bg-myg-white text-myg-black hover:border-myg-black',
                )}
              >
                <Heart
                  className={cn('h-3.5 w-3.5', wishlistCount > 0 && 'fill-myg-orange text-myg-orange')}
                />
                {wishlistCount > 0 && (
                  <span className="text-[10px] font-semibold text-myg-orange tabular-nums">
                    {wishlistCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                data-cart-target
                onClick={openCart}
                aria-label={`Open shopping bag (${itemCount} items)`}
                className={cn(
                  'inline-flex h-9 items-center gap-2 border px-3 font-mono text-xs font-medium transition-colors',
                  isDark
                    ? 'border-myg-white/20 bg-myg-white text-myg-black hover:border-myg-orange'
                    : 'border-myg-black bg-myg-black text-myg-white hover:border-myg-orange hover:bg-myg-orange',
                )}
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Bag</span>
                <span
                  className={cn(
                    'inline-flex h-5 min-w-5 items-center justify-center px-1 text-[10px] font-semibold tabular-nums',
                    itemCount > 0
                      ? 'bg-myg-orange text-myg-white'
                      : isDark
                        ? 'bg-myg-black text-myg-white'
                        : 'bg-myg-white text-myg-black',
                  )}
                >
                  {itemCount}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open chapter menu"
                className={cn(
                  'inline-flex h-9 w-9 items-center justify-center border transition-colors lg:hidden',
                  isDark
                    ? 'border-myg-white/20 text-myg-white'
                    : 'border-myg-border text-myg-black',
                )}
              >
                <Menu className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Container>
      </header>

      {/* Mobile Chapter Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
            <motion.div
              variants={drawerBackdropVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-myg-black/60"
            />
            <motion.nav
              variants={drawerPanelVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col justify-between bg-myg-black text-myg-white"
            >
              <div>
                <div className="flex h-[68px] items-center justify-between border-b border-myg-border-dark px-6">
                  <MygLogo tone="light" size="md" />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="inline-flex h-9 w-9 items-center justify-center border border-myg-border-dark text-myg-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <ul className="divide-y divide-myg-border-dark border-b border-myg-border-dark">
                  {storyChapters.map((chapter) => {
                    const isActive = activeChapterId === chapter.id;
                    return (
                      <li key={chapter.id}>
                        <button
                          type="button"
                          onClick={() => handleSelect(chapter.id)}
                          className="flex w-full items-center justify-between px-6 py-4 text-left transition-colors hover:bg-myg-charcoal"
                        >
                          <span className="flex items-center gap-3.5">
                            <span className="font-mono text-xs text-myg-orange">
                              {chapter.index}
                            </span>
                            <span
                              className={cn(
                                'font-display text-lg font-bold',
                                isActive ? 'text-myg-orange' : 'text-myg-white',
                              )}
                            >
                              {chapter.label}
                            </span>
                          </span>
                          <ArrowUpRight className="h-4 w-4 text-myg-muted-dark" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="border-t border-myg-border-dark p-6 font-mono text-[10px] uppercase tracking-[0.14em] text-myg-muted-dark">
                Scroll Experience · MYG 2026
              </div>
            </motion.nav>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
