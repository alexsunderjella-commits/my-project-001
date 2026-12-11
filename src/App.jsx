import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import {
  NavbarHeader,
  FooterSitemap,
  MobileBottomTabBar,
  CookieConsentModal,
  QuickAccessFloatingMenu,
  ErrorPageFallback,
} from './components/uiFramework';
import { TravelCartDrawer } from './components/bookingCheckout';
import { UserAuthModal } from './components/accountExperience';

import Home from './pages/Home';
import Product from './pages/Product';
import ProductDetail from './pages/ProductDetail';
import Login from './pages/Login';
import Cart from './pages/Cart';
import Account from './pages/Account';
import Explore from './pages/Explore';
import Support from './pages/Support';
import Partner from './pages/Partner';
import Admin from './pages/Admin';

function AnimatedMain() {
  const location = useLocation();
  return (
    <main key={location.pathname} className="flex-grow-1 vw-page-enter">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Product />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/account" element={<Account />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/support" element={<Support />} />
        <Route path="/partner" element={<Partner />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<ErrorPageFallback />} />
      </Routes>
    </main>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <CartProvider>
            <BrowserRouter>
              <div className="d-flex flex-column min-vh-100">
                <NavbarHeader />
                <AnimatedMain />
                <FooterSitemap />
                <MobileBottomTabBar />
                <TravelCartDrawer />
                <UserAuthModal />
                <CookieConsentModal />
                <QuickAccessFloatingMenu />
              </div>
            </BrowserRouter>
          </CartProvider>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
