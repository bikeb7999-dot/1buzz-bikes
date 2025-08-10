import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { X } from 'lucide-react';
import { CartProvider } from './contexts/CartContext';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductPage from './pages/ProductPage';
import CheckoutPage from './pages/CheckoutPage';
import PrivacyPolicy from './pages/PrivacyPolicy';
import RefundPolicy from './pages/RefundPolicy';
import TermsOfService from './pages/TermsOfService';
import ShippingPolicy from './pages/ShippingPolicy';
import DroneEbikePage from './pages/DroneEbikePage';
import AboutUsPage from './pages/AboutUsPage';
import ContactUsPage from './pages/ContactUsPage';
import ThankYouPage from './pages/ThankYouPage';

function App() {
  const [showAnnouncement, setShowAnnouncement] = useState(true);

  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen bg-white">
          {/* Announcement Bar */}
          {showAnnouncement && (
            <div style={{ backgroundColor: '#FFA400' }} className="relative py-3 px-4">
              <div className="max-w-7xl mx-auto text-center">
                <p className="text-black font-semibold text-sm md:text-base">
                  Up to 70% Discount on Summer Days
                </p>
                <button
                  onClick={() => setShowAnnouncement(false)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-black hover:text-gray-700 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>
            </div>
          )}
          
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/product/:id" element={<ProductPage />} />
              <Route path="/drone-ebike" element={<DroneEbikePage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/about-us" element={<AboutUsPage />} />
              <Route path="/contact-us" element={<ContactUsPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/refund-policy" element={<RefundPolicy />} />
              <Route path="/terms-of-service" element={<TermsOfService />} />
              <Route path="/shipping-policy" element={<ShippingPolicy />} />
              <Route path="/thank-you" element={<ThankYouPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;