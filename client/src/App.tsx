import { MotionConfig } from 'framer-motion';
import { BrowserRouter } from 'react-router-dom';
import { CartProvider } from '@/context/CartContext';
import { WishlistProvider } from '@/context/WishlistContext';
import { QuickViewProvider } from '@/context/QuickViewContext';
import { ErrorBoundary } from '@/components/feedback/ErrorBoundary';
import { AppRoutes } from '@/routes/AppRoutes';

export function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <CartProvider>
          <WishlistProvider>
            <QuickViewProvider>
              <BrowserRouter
                future={{
                  v7_startTransition: true,
                  v7_relativeSplatPath: true,
                }}
              >
                <AppRoutes />
              </BrowserRouter>
            </QuickViewProvider>
          </WishlistProvider>
        </CartProvider>
      </MotionConfig>
    </ErrorBoundary>
  );
}

export default App;

