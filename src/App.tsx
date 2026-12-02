import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { TopBar } from './components/layout/TopBar';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { CartDrawer } from './components/cart/CartDrawer';
import { AuthModal } from './components/auth/AuthModal';
import { ToastContainer } from './components/common/ToastContainer';
import { ProductGridSkeleton } from './components/common/Skeletons';

const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const ProductDetailPage = lazy(() =>
  import('./pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage }))
);
const CartPage = lazy(() => import('./pages/CartPage').then((m) => ({ default: m.CartPage })));
const WishlistPage = lazy(() =>
  import('./pages/WishlistPage').then((m) => ({ default: m.WishlistPage }))
);
const CheckoutPage = lazy(() =>
  import('./pages/CheckoutPage').then((m) => ({ default: m.CheckoutPage }))
);
const OrderSuccessPage = lazy(() =>
  import('./pages/OrderSuccessPage').then((m) => ({ default: m.OrderSuccessPage }))
);
const AccountPage = lazy(() =>
  import('./pages/AccountPage').then((m) => ({ default: m.AccountPage }))
);
const SearchPage = lazy(() =>
  import('./pages/SearchPage').then((m) => ({ default: m.SearchPage }))
);
const DealsPage = lazy(() =>
  import('./pages/CatalogPresetPages').then((m) => ({ default: m.DealsPage }))
);
const WhatsNewPage = lazy(() =>
  import('./pages/CatalogPresetPages').then((m) => ({ default: m.WhatsNewPage }))
);
const DeliveryPage = lazy(() =>
  import('./pages/CatalogPresetPages').then((m) => ({ default: m.DeliveryPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/CatalogPresetPages').then((m) => ({ default: m.NotFoundPage }))
);

function RouteFallback() {
  return (
    <div className="mx-auto max-w-[1280px] px-4 sm:px-6 py-10">
      <ProductGridSkeleton count={4} />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <div className="flex min-h-screen flex-col bg-white text-neutral-900">
          <TopBar />
          <Header />
          <div className="flex-1">
            <Suspense fallback={<RouteFallback />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/product/:id" element={<ProductDetailPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/wishlist" element={<WishlistPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/order-success" element={<OrderSuccessPage />} />
                <Route path="/account" element={<AccountPage />} />
                <Route path="/search" element={<SearchPage />} />
                <Route path="/deals" element={<DealsPage />} />
                <Route path="/whats-new" element={<WhatsNewPage />} />
                <Route path="/delivery" element={<DeliveryPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </div>
          <Footer />
          <CartDrawer />
          <AuthModal />
          <ToastContainer />
        </div>
      </StoreProvider>
    </BrowserRouter>
  );
}
