import React, { useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { toINR } from '../utils/currency';
import './Cart.css';

const Cart = () => {
  const { cart, getCartTotal, updateQuantity, removeFromCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login', {
        state: {
          from: '/cart',
          message: 'Please log in to view your cart.',
        },
      });
    }
  }, [user, navigate]);

  if (!user) return null;

  return (
    <div className="cart-page-wrapper">
      {/* Mini Header for Cart Page */}
      <header className="cart-mini-header">
        <Link to="/products" className="cart-back-link">
          <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2.5" fill="none">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          Continue Shopping
        </Link>
        <div className="cart-brand">
          <span style={{ fontWeight: 800, letterSpacing: '2px', fontSize: '1.2rem' }}>RANNADE</span>
          <span style={{ color: 'var(--color-accent)' }}>.</span>
        </div>
        <div className="cart-secure">
          <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
          </svg>
          Secure Checkout
        </div>
      </header>

      <div className="cart-container">
        <div className="cart-title-section">
          <h1 className="cart-main-title">Shopping Cart</h1>
          <p className="cart-count-subtitle">
            You have {cart.length} item{cart.length !== 1 ? 's' : ''} in your cart.
          </p>
        </div>

        {cart.length === 0 ? (
          <div className="cart-empty-state">
            <div className="cart-empty-circle">
              <svg viewBox="0 0 24 24" width="60" height="60" stroke="#ccc" strokeWidth="1" fill="none">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
            </div>
            <h2>Your cart is feeling a bit light.</h2>
            <p>Discover our premium building materials and furniture to build your dream space.</p>
            <Link to="/products" className="cart-btn-primary">Explore Products</Link>
          </div>
        ) : (
          <div className="cart-grid">
            {/* Left Column: Items */}
            <div className="cart-items-list">
              <div className="cart-list-header">
                <div style={{ flex: 2 }}>Product</div>
                <div style={{ flex: 1, textAlign: 'center' }}>Quantity</div>
                <div style={{ flex: 1, textAlign: 'right' }}>Total</div>
                <div style={{ width: '40px' }}></div>
              </div>

              {cart.map((item, index) => (
                <div key={item.id} className="cart-item-row" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="cart-item-product" style={{ flex: 2 }}>
                    <div className="cart-item-img-wrap">
                      <img src={item.image} alt={item.name} />
                    </div>
                    <div className="cart-item-details">
                      <Link to={`/product-details?id=${item.id}`} className="cart-item-title">
                        {item.name}
                      </Link>
                      
                      <div className="cart-item-price-info">
                        {item.offer ? (
                          <>
                            <span className="cart-item-original-price">{toINR(item.originalPrice)}</span>
                            <span className="cart-item-current-price">{toINR(item.price)}</span>
                            <span className="cart-item-discount-badge">{item.offer.offerText}</span>
                          </>
                        ) : (
                          <span className="cart-item-current-price">{toINR(item.price)}</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="cart-item-quantity" style={{ flex: 1 }}>
                    <div className="qty-control">
                      <button onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}>−</button>
                      <input type="text" value={item.quantity} readOnly />
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                    </div>
                  </div>

                  <div className="cart-item-total-price" style={{ flex: 1 }}>
                    {toINR(item.price * item.quantity)}
                  </div>

                  <div className="cart-item-actions" style={{ width: '40px', textAlign: 'right' }}>
                    <button className="remove-item-btn" onClick={() => removeFromCart(item.id)} title="Remove Item">
                      <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column: Order Summary */}
            <div className="cart-summary-col">
              <div className="cart-summary-card">
                <h3>Order Summary</h3>
                
                <div className="summary-line">
                  <span>Subtotal ({cart.length} items)</span>
                  <span>{toINR(cart.reduce((total, item) => total + (item.offer ? item.originalPrice : item.price) * item.quantity, 0))}</span>
                </div>

                <div className="summary-line discount-line">
                  <span>Discount</span>
                  <span>- {toINR(cart.reduce((total, item) => total + (item.offer ? (item.originalPrice - item.price) * item.quantity : 0), 0))}</span>
                </div>

                <div className="summary-line">
                  <span>Shipping Estimate</span>
                  <span className="free-shipping">FREE</span>
                </div>

                <div className="summary-divider"></div>

                <div className="summary-line total-line">
                  <span>Total Amount</span>
                  <span>{toINR(getCartTotal())}</span>
                </div>

                <Link to="/checkout" className="cart-btn-primary full-width">
                  Proceed to Checkout
                  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2.5" fill="none" style={{ marginLeft: '10px' }}>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </Link>

                <div className="secure-badge-bottom">
                  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                  </svg>
                  <span>100% Secure & Encrypted Payments</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
