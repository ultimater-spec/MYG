import { Suspense, useEffect } from 'react';
import { useLocation, useOutlet } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Navbar, Footer } from '@/components/navigation';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { WishlistDrawer } from '@/components/wishlist/WishlistDrawer';
import { QuickViewModal } from '@/components/product/QuickViewModal';
import { ErrorBoundary } from '@/components/feedback/ErrorBoundary';
import { Container } from '@/components/ui/Container';
import { Skeleton } from '@/components/ui/Skeleton';
import { PageTransition } from '@/animations/PageTransition';

function RouteLoadingFallback() {
  return (
    <Container className="py-16">
      <Skeleton className="h-4 w-32" />
      <Skeleton className="mt-4 h-12 w-2/3" />
      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Skeleton className="aspect-square w-full" />
        <Skeleton className="aspect-square w-full" />
        <Skeleton className="aspect-square w-full" />
        <Skeleton className="aspect-square w-full" />
      </div>
    </Container>
  );
}

export function RootLayout() {
  const { pathname } = useLocation();
  const outlet = useOutlet();
  const isStoryHome = pathname === '/';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-myg-white text-myg-black">
      {!isStoryHome && <Navbar />}
      <main className="flex flex-1 flex-col">
        <ErrorBoundary variant="page" resetKey={pathname}>
          <AnimatePresence mode="wait" initial={false}>
            <PageTransition key={pathname}>
              <Suspense fallback={<RouteLoadingFallback />}>{outlet}</Suspense>
            </PageTransition>
          </AnimatePresence>
        </ErrorBoundary>
      </main>
      {!isStoryHome && <Footer />}
      {!isStoryHome && <CartDrawer />}
      {!isStoryHome && <WishlistDrawer />}
      {!isStoryHome && <QuickViewModal />}
    </div>
  );
}
