import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Topbar from './components/Topbar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Contact from './pages/Contact';
import Dashboard from './pages/Dashboard';
import FAQsPage from './pages/FAQsPage';
import ReviewsPage from './pages/ReviewsPage';
import WatchlistPage from './pages/WatchlistPage';
import Offers from './pages/Offers';
import OfferDetails from './pages/OfferDetails';
import OrderSuccess from './pages/OrderSuccess';
import LoginModal from './components/LoginModal';
import LoginToast from './components/LoginToast';
import AdminLogin from './pages/admin/AdminLogin';
import AdminPanel from './pages/admin/AdminPanel';
import AdminRoute from './components/AdminRoute';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { AdminProvider } from './context/AdminContext';
import useScrollReveal from './hooks/useScrollReveal';
import { usePendingCart } from './hooks/usePendingCart';

import { useLocation } from 'react-router-dom';

// Store frontend wrapper (navbar + footer)
const StoreFront = () => {
  useScrollReveal();
  usePendingCart();
  const location = useLocation();
  const isCart = location.pathname === '/cart' || location.pathname === '/checkout';

  return (
    <>
      {!isCart && <Topbar />}
      {!isCart && <Navbar />}
      <LoginModal />
      <LoginToast />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product-details" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/faqs" element={<FAQsPage />} />
        <Route path="/reviews" element={<ReviewsPage />} />
        <Route path="/watchlist" element={<WatchlistPage />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/offer/:offerId" element={<OfferDetails />} />
      </Routes>

      {!isCart && <Footer />}
    </>
  );
};

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AdminProvider>
          <Router>
            <Routes>
              {/* Admin routes — completely separate layout */}
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin" element={<AdminRoute><AdminPanel /></AdminRoute>} />
              {/* Login page — full-screen, no storefront chrome */}
              <Route path="/login" element={<Login />} />
              <Route path="/order-success" element={<OrderSuccess />} />
              {/* All other routes — storefront layout */}
              <Route path="/*" element={<StoreFront />} />
            </Routes>
          </Router>
        </AdminProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
