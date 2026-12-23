import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ChevronDown, Heart, Menu, ShoppingBag } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { primaryNavLinks } from '@/config/navigation';
import { MygLogo } from '@/components/brand/MygLogo';
import { Container } from '@/components/ui/Container';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { cn } from '@/lib/cn';
import { AnnouncementBar } from './AnnouncementBar';
import { CategoryMegaMenu } from './CategoryMegaMenu';
import { MobileMenuDrawer } from './MobileMenuDrawer';

export function Navbar() {
  const { itemCount, openCart } = useCart();
  const { count: wishlistCount, openWishlist } = useWishlist();
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMegaMenuOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className="sticky top-0 z-40 w-full bg-myg-white"
      onMouseLeave={() => setMegaMenuOpen(false)}
    >
      <AnnouncementBar />

      <div
        className={cn(
          'relative border-b transition-colors duration-200',
          scrolled ? 'border-myg-black/20' : 'border-myg-border',
        )}
      >
        <Container className="flex h-[72px] items-center justify-between gap-4">
          <div className="flex items-center gap-8 lg:gap-10">
            <Link to="/" aria-label="MYG Home" className="shrink-0">
              <MygLogo size="md" />
            </Link>

            <nav aria-label="Primary navigation" className="hidden lg:block">
              <ul className="flex items-center gap-6">
                {primaryNavLinks.map((link) => {
                  if (link.hasMegaMenu) {
                    return (
                      <li
                        key={link.href}
                        onMouseEnter={() => setMegaMenuOpen(true)}
                      >
                        <button
                          type="button"
                          onClick={() => setMegaMenuOpen((prev) => !prev)}
                          aria-expanded={megaMenuOpen}
                          className={cn(
                            'inline-flex items-center gap-1 py-2 font-display text-[13px] font-semibold uppercase tracking-[0.04em] transition-colors hover:text-myg-orange',
                            megaMenuOpen ? 'text-myg-orange' : 'text-myg-black',
                          )}
                        >
                          {link.label}
                          <ChevronDown
                            className={cn(
                              'h-3.5 w-3.5 transition-transform duration-200',
                              megaMenuOpen && 'rotate-180',
                            )}
                          />
                        </button>
                      </li>
                    );
                  }

                  return (
                    <li key={link.href}>
                      <NavLink
                        to={link.href}
                        className={({ isActive }) =>
                          cn(
                            'relative py-2 font-display text-[13px] font-semibold uppercase tracking-[0.04em] transition-colors hover:text-myg-orange',
                            isActive
                              ? 'text-myg-orange after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-myg-orange'
                              : 'text-myg-black',
                          )
                        }
                      >
                        {link.label}
                      </NavLink>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/services/repair"
              className="hidden h-9 items-center border border-myg-black px-3.5 font-display text-[11px] font-semibold uppercase tracking-[0.08em] text-myg-black transition-colors hover:bg-myg-black hover:text-myg-white xl:inline-flex"
            >
              Book Repair
            </Link>

            <button
              type="button"
              onClick={openWishlist}
              aria-label={`Open wishlist (${wishlistCount} saved)`}
              className="relative inline-flex h-9 items-center gap-1.5 border border-myg-border bg-myg-white px-2.5 font-mono text-xs font-medium text-myg-black transition-colors hover:border-myg-black"
            >
              <Heart className={cn('h-3.5 w-3.5', wishlistCount > 0 && 'fill-myg-orange text-myg-orange')} />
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
              className="relative inline-flex h-9 items-center gap-2 border border-myg-border bg-myg-surface px-3.5 font-mono text-xs font-medium text-myg-black transition-colors hover:border-myg-black"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Bag</span>
              <span
                className={cn(
                  'inline-flex h-5 min-w-5 items-center justify-center px-1 text-[10px] font-semibold tabular-nums',
                  itemCount > 0 ? 'bg-myg-orange text-myg-white' : 'bg-myg-black text-myg-white',
                )}
              >
                {itemCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center border border-myg-border text-myg-black transition-colors hover:border-myg-black lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </Container>

        <AnimatePresence>
          {megaMenuOpen && <CategoryMegaMenu onNavigate={() => setMegaMenuOpen(false)} />}
        </AnimatePresence>
      </div>

      <MobileMenuDrawer isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </header>
  );
}

