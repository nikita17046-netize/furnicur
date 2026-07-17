import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { useProtectedAddToCart } from '../hooks/useProtectedAddToCart';
import { useProducts } from '../hooks/useProducts';
import './FAQ.css';

const WatchlistPage = () => {
  const productsDB = useProducts();
  const { wishlist, toggleWishlist } = useContext(CartContext);
  const { addToCart } = useProtectedAddToCart();
  const navigate = useNavigate();

  // Find all products in wishlist
  const likedProducts = productsDB.filter(p => wishlist.includes(p.id));

  const handleAddToCart = (productId) => {
    addToCart(productId, 1);
  };

  return (
    <main className="faqs-page-container" style={{ paddingBottom: '6rem' }}>
      <div className="faqs-hero" style={{ background: 'linear-gradient(135deg, #f7f4ee 0%, #ecdcc0 100%)' }}>
        <div className="faqs-hero-content">
          <div className="back-home-wrapper">
            <Link to="/" className="back-home-link">
              <span className="arrow-left">&larr;</span> Back to Home
            </Link>
          </div>
          <span className="faqs-subtitle">Personal Collection</span>
          <h1>My Watchlist</h1>
          <p>Manage your saved premium building supplies, luxury furniture, and decor accessories.</p>
        </div>
      </div>

      <div className="reviews-container" style={{ marginTop: '4rem', padding: '0 2rem' }}>
        {likedProducts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '5rem 0', color: '#666' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>❤️</div>
            <h2>Your watchlist is currently empty.</h2>
            <p style={{ marginTop: '0.5rem', marginBottom: '2rem', color: '#888' }}>
              Explore our premium catalog to add products to your watchlist.
            </p>
            <Link to="/products" className="view-all-faqs-btn" style={{ textDecoration: 'none', display: 'inline-block' }}>
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="products-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
            {likedProducts.map((p, idx) => {
              const mainImage = p.images ? p.images[0] : p.image;
              return (
                <div 
                  key={p.id} 
                  className="product-card"
                  style={{ 
                    animation: 'faqFadeIn 0.5s ease both', 
                    animationDelay: `${idx * 80}ms`,
                    cursor: 'pointer'
                  }}
                  onClick={() => navigate(`/product-details?id=${p.id}`)}
                >
                  <div
                    className="product-img"
                    style={{ 
                      backgroundImage: `url('${mainImage.startsWith('data:image') ? mainImage : mainImage + '?auto=compress&cs=tinysrgb&w=600'}')`, 
                      position: 'relative'
                    }}
                  >
                    <button
                      className="wishlist-toggle-btn"
                      onClick={e => {
                        e.stopPropagation();
                        toggleWishlist(p.id);
                      }}
                      style={{
                        position: 'absolute',
                        top: '15px',
                        right: '15px',
                        background: 'rgba(255, 255, 255, 0.9)',
                        border: 'none',
                        borderRadius: '50%',
                        width: '36px',
                        height: '36px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
                        zIndex: 10
                      }}
                    >
                      <svg viewBox="0 0 24 24" width="18" height="18" stroke="#e91e63" strokeWidth="2.5" fill="#e91e63">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                      </svg>
                    </button>
                  </div>
                  <div className="product-info">
                    <span className="product-tag">{p.category}</span>
                    <h3>{p.name}</h3>
                    <div className="product-price-row">
                      <span className="product-price">₹{p.price.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
};

export default WatchlistPage;
