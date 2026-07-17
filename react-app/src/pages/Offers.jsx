import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getProducts } from '../utils/dataStore';
import './Offers.css';

const Offers = () => {
  const [offerProducts, setOfferProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    // Add a slight delay to ensure local storage is ready if needed
    setTimeout(() => {
      const allProducts = getProducts();
      const withOffers = allProducts.filter(p => p && p.offer);
      setOfferProducts(withOffers);
    }, 100);
  }, []);

  const handleClaimOffer = (productId) => {
    navigate(`/product-details?id=${productId}`);
  };

  return (
    <main className="offers-premium-main">
      {/* Premium Hero Section */}
      <section className="offers-premium-hero">
        <div className="hero-gradient-overlay"></div>
        
        <div className="offers-premium-hero-content">
          <div className="badge-glow">LIMITED TIME DEALS</div>
          <h1 className="hero-title">
            Exclusive <span className="gold-text">Offers</span>
          </h1>
          <p className="hero-subtitle">
            Discover our handpicked premium selections at unbeatable prices. 
            Elevate your space today.
          </p>
          <div className="hero-actions">
            <Link to="/" className="premium-back-btn">
              <span className="arrow">&larr;</span> BACK TO HOME
            </Link>
            <a href="#offer-grid" className="premium-scroll-btn">
              VIEW OFFERS
            </a>
          </div>
        </div>
      </section>

      {/* Offers Grid Section */}
      <section id="offer-grid" className="offers-premium-grid-section">
        <div className="offers-premium-grid">
          {offerProducts.map((product, idx) => (
            <div 
              className="premium-offer-card" 
              key={product.id} 
              style={{ animationDelay: `${idx * 0.15}s` }}
            >
              <div className="premium-card-image">
                <img src={product.images[0]} alt={product.name} />
                <div className="premium-discount-badge">{product.offer.offerText}</div>
                <div className="image-overlay"></div>
              </div>
              
              <div className="premium-card-content">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-desc">{product.description}</p>
                
                <div className="price-container">
                  <span className="price-old">₹{product.offer.originalPrice.toLocaleString()}</span>
                  <span className="price-new">₹{product.offer.discountPrice.toLocaleString()}</span>
                </div>
                
                <div className="offer-tagline">✨ {product.offer.description}</div>
                
                <button className="premium-claim-btn" onClick={() => handleClaimOffer(product.id)}>
                  CLAIM OFFER
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="M12 5l7 7-7 7"></path></svg>
                </button>
              </div>
            </div>
          ))}
          
          {offerProducts.length === 0 && (
            <div className="premium-no-offers">
              <div className="loader-spinner"></div>
              <h2>Loading exclusive offers...</h2>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default Offers;
