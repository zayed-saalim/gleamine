import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { BagDrawer } from './components/BagDrawer';
import { QuickViewModal } from './components/QuickViewModal';
import { SearchOverlay } from './components/SearchOverlay';
import { AccountModal } from './components/AccountModal';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { RoutineFinderPage } from './pages/RoutineFinderPage';
import { SciencePage } from './pages/SciencePage';
import { AboutPage } from './pages/AboutPage';
import { FounderPage } from './pages/FounderPage';
import { ContactPage } from './pages/ContactPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import { PolicyPage } from './pages/PolicyPage';
import { AdminPage } from './pages/AdminPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
};

const ToastBanner: React.FC = () => {
  const { toast } = useStore();
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 14 }}
          transition={{ duration: 0.22 }}
          className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 bg-[#111111] px-6 py-3 text-[12px] font-medium tracking-[0.06em] text-white shadow-xl"
          role="status"
          aria-live="polite"
        >
          {toast.message}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const AppLayout: React.FC = () => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#111111]">
      <ScrollToTop />
      {!isAdmin && <Header />}

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/skincare" element={<ShopPage presetDepartment="Skincare" />} />
          <Route path="/cosmetics" element={<ShopPage presetDepartment="Cosmetics" />} />
          <Route path="/bestsellers" element={<ShopPage presetBestsellers />} />
          <Route path="/product/:slug" element={<ProductDetailPage />} />
          <Route path="/routine-finder" element={<RoutineFinderPage />} />
          <Route path="/our-science" element={<SciencePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/founder" element={<FounderPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/bag" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-confirmation/:orderRef" element={<OrderConfirmationPage />} />
          <Route path="/policy/:slug" element={<PolicyPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>

      {!isAdmin && <Footer />}

      <BagDrawer />
      <QuickViewModal />
      <SearchOverlay />
      <AccountModal />
      <ToastBanner />
    </div>
  );
};

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <BrowserRouter>
          <AppLayout />
        </BrowserRouter>
      </StoreProvider>
    </MotionConfig>
  );
}
