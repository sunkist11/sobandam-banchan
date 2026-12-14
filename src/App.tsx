import React, {useEffect} from 'react';
import {HashRouter, Route, Routes, useLocation} from 'react-router-dom';
import {StoreProvider} from './context/StoreContext';
import {Header} from './components/Header';
import {Footer} from './components/Footer';
import {MobileBottomNav} from './components/MobileBottomNav';
import {ModalsAndToast} from './components/ModalsAndToast';
import {HomePage} from './pages/HomePage';
import {ShopPage} from './pages/ShopPage';
import {ProductDetailPage} from './pages/ProductDetailPage';
import {SubscribePage} from './pages/SubscribePage';
import {BrandPage} from './pages/BrandPage';
import {CartPage} from './pages/CartPage';
import {MyPage} from './pages/MyPage';

function ScrollToTop() {
  const {pathname, search} = useLocation();
  useEffect(() => {
    window.scrollTo({top: 0, behavior: 'auto'});
  }, [pathname, search]);
  return null;
}

export default function App() {
  return (
    <HashRouter>
      <StoreProvider>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-white text-[#2B2622]">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/product/:id" element={<ProductDetailPage />} />
              <Route path="/subscribe" element={<SubscribePage />} />
              <Route path="/brand" element={<BrandPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/mypage" element={<MyPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>
          <Footer />
          <MobileBottomNav />
          <ModalsAndToast />
        </div>
      </StoreProvider>
    </HashRouter>
  );
}
