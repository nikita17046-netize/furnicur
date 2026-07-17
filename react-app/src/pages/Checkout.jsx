import React, { useState, useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { createOrder } from '../utils/dataStore';
import { toINR } from '../utils/currency';
import './Checkout.css';

const Checkout = () => {
  // 4-step checkout states
  const [currentStep, setCurrentStep] = useState(() => {
    const saved = localStorage.getItem('rannade_checkout_step');
    return saved ? parseInt(saved, 10) : 1;
  });
  const [formData, setFormData] = useState(() => {
    const saved = localStorage.getItem('rannade_checkout_form');
    return saved ? JSON.parse(saved) : {
      firstName: '', lastName: '', email: '',
      address: '', city: '', zip: '',
      payment: 'credit'
    };
  });

  useEffect(() => {
    localStorage.setItem('rannade_checkout_step', currentStep.toString());
  }, [currentStep]);

  useEffect(() => {
    localStorage.setItem('rannade_checkout_form', JSON.stringify(formData));
  }, [formData]);

  const { cart, getCartTotal, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login', {
        state: { from: '/checkout', message: 'Please log in to complete your purchase.' },
      });
    } else if (user && !formData.email) {
      setFormData(prev => ({ ...prev, email: user.email }));
    }
  }, [user, navigate]);

  if (!user) return null;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleNextStep = (e) => {
    if (e) e.preventDefault();
    if (currentStep === 1) {
      if (!formData.firstName || !formData.lastName || !formData.email || !formData.address || !formData.city || !formData.zip) {
        alert("Please fill in all shipping details.");
        return;
      }
    }
    setCurrentStep(prev => prev + 1);
  };

  const handlePrevStep = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleCheckout = (e) => {
    e.preventDefault();
    const order = createOrder({ user, cart, shipping: formData });
    clearCart();
    localStorage.removeItem('rannade_checkout_step');
    localStorage.removeItem('rannade_checkout_form');
    navigate('/order-success', { state: { orderId: order.id } });
  };

  const steps = [
    { step: 1, label: 'Shipping Details' },
    { step: 2, label: 'Order Summary' },
    { step: 3, label: 'Payment Method' },
    { step: 4, label: 'Review Order' }
  ];

  return (
    <div className="checkout-page-wrapper">
      {/* Mini Header */}
      <header className="checkout-mini-header">
        <Link to="/cart" className="checkout-back-link">
          <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2.5" fill="none">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          Back to Cart
        </Link>
        <div className="checkout-brand">
          <span style={{ fontWeight: 800, letterSpacing: '2px', fontSize: '1.2rem' }}>RANNADE</span>
          <span style={{ color: 'var(--color-accent)' }}>.</span>
        </div>
        <div className="checkout-secure">
          <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
          </svg>
          Secure Checkout
        </div>
      </header>

      <div className="checkout-container">
        <h1 className="checkout-main-title">Complete Your Order</h1>
        
        {cart.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '5rem', background: 'white', borderRadius: '16px', boxShadow: '0 10px 40px rgba(0,0,0,0.04)' }}>
            <div style={{ fontSize: '4rem', opacity: 0.2, marginBottom: '1rem' }}>🛒</div>
            <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Your cart is empty</h2>
            <Link to="/products" className="btn-primary" style={{ display: 'inline-flex', marginTop: '1.5rem' }}>Explore Products</Link>
          </div>
        ) : (
          <div className="checkout-layout">
            
            {/* Left Stepper */}
            <div className="checkout-stepper">
              {steps.map((item, index) => {
                const isActive = currentStep === item.step;
                const isCompleted = currentStep > item.step;
                const isPending = currentStep < item.step;
                
                return (
                  <div key={item.step} className="stepper-item">
                    <div className="stepper-header" onClick={() => isCompleted && setCurrentStep(item.step)}>
                      <div className={`step-circle ${isActive ? 'active' : isCompleted ? 'completed' : 'pending'}`}>
                        {isCompleted ? '✓' : item.step}
                      </div>
                      <span className={`step-label ${isActive ? 'active' : isCompleted ? 'completed' : 'pending'}`}>
                        {item.label}
                      </span>
                    </div>
                    {index < steps.length - 1 && (
                      <div className={`step-line ${isCompleted ? 'completed' : 'pending'}`} />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Right Content */}
            <div className="checkout-content">
              {currentStep === 1 && (
                <form onSubmit={handleNextStep} style={{ animation: 'fadeIn 0.4s ease' }}>
                  <h2 className="checkout-step-title">Shipping Details</h2>
                  <p className="checkout-step-subtitle">Where should we deliver your premium furniture?</p>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">First Name</label>
                      <input type="text" name="firstName" className="form-input" value={formData.firstName} onChange={handleInputChange} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Last Name</label>
                      <input type="text" name="lastName" className="form-input" value={formData.lastName} onChange={handleInputChange} required />
                    </div>
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group full">
                      <label className="form-label">Email Address</label>
                      <input type="email" name="email" className="form-input" value={formData.email} onChange={handleInputChange} required />
                    </div>
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group full">
                      <label className="form-label">Street Address</label>
                      <input type="text" name="address" className="form-input" value={formData.address} onChange={handleInputChange} required />
                    </div>
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group" style={{ flex: 2 }}>
                      <label className="form-label">City</label>
                      <input type="text" name="city" className="form-input" value={formData.city} onChange={handleInputChange} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Zip Code</label>
                      <input type="text" name="zip" className="form-input" value={formData.zip} onChange={handleInputChange} required />
                    </div>
                  </div>

                  <div className="checkout-actions" style={{ justifyContent: 'flex-end' }}>
                    <button type="submit" className="btn-primary">Continue to Order Summary &rarr;</button>
                  </div>
                </form>
              )}

              {currentStep === 2 && (
                <div style={{ animation: 'fadeIn 0.4s ease' }}>
                  <h2 className="checkout-step-title">Order Summary</h2>
                  <p className="checkout-step-subtitle">Verify your items before proceeding to payment.</p>
                  
                  <div className="order-items-list">
                    {cart.map(item => (
                      <div key={item.id} className="order-item">
                        <div className="order-item-img-wrapper">
                          <img src={item.image} alt={item.name} className="order-item-img" />
                          <span className="order-item-qty-badge">{item.quantity}</span>
                        </div>
                        
                        <div className="order-item-info">
                          <div className="order-item-name">{item.name}</div>
                          {item.offer ? (
                            <div className="order-item-meta">
                              {item.quantity} &times; <span style={{ textDecoration: 'line-through' }}>{toINR(item.originalPrice)}</span> {toINR(item.price)}
                              <div style={{ color: '#059669', fontWeight: 600, fontSize: '0.8rem', marginTop: '0.2rem' }}>{item.offer.offerText}</div>
                            </div>
                          ) : (
                            <div className="order-item-meta">{item.quantity} &times; {toINR(item.price)}</div>
                          )}
                        </div>
                        
                        <div className="order-item-total">
                          {toINR(item.price * item.quantity)}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="promo-code-box">
                    <input type="text" placeholder="Gift card or discount code" className="form-input" style={{ flex: 1 }} />
                    <button type="button" className="btn-secondary" onClick={() => alert("Invalid promo code")}>Apply</button>
                  </div>

                  <div className="summary-totals">
                    <div className="summary-row">
                      <span>Subtotal</span>
                      <span style={{ fontWeight: 500, color: '#111' }}>{toINR(cart.reduce((total, item) => total + (item.offer ? item.originalPrice : item.price) * item.quantity, 0))}</span>
                    </div>
                    <div className="summary-row discount">
                      <span>Discount</span>
                      <span>- {toINR(cart.reduce((total, item) => total + (item.offer ? (item.originalPrice - item.price) * item.quantity : 0), 0))}</span>
                    </div>
                    <div className="summary-row shipping">
                      <span>Shipping</span>
                      <span>Free</span>
                    </div>
                    <div className="summary-row">
                      <span>Estimated Tax (18% GST)</span>
                      <span style={{ fontWeight: 500, color: '#111' }}>{toINR(0)}</span>
                    </div>
                  </div>

                  <div className="summary-grand-total">
                    <span>Total</span>
                    <span>{toINR(getCartTotal())}</span>
                  </div>

                  <div className="checkout-actions">
                    <button type="button" className="btn-back" onClick={handlePrevStep}>&larr; Back to Shipping</button>
                    <button type="button" className="btn-primary" onClick={handleNextStep}>Continue to Payment &rarr;</button>
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <form onSubmit={handleNextStep} style={{ animation: 'fadeIn 0.4s ease' }}>
                  <h2 className="checkout-step-title">Payment Method</h2>
                  <p className="checkout-step-subtitle">All transactions are secure and encrypted.</p>
                  
                  <div className="payment-methods">
                    {[
                      { id: 'credit', label: 'Credit / Debit Card', icon: '💳' },
                      { id: 'paypal', label: 'PayPal', icon: '🅿️' },
                      { id: 'cod', label: 'Cash on Delivery', icon: '🚚' }
                    ].map(method => (
                      <label key={method.id} className={`payment-method-card ${formData.payment === method.id ? 'active' : 'inactive'}`}>
                        <input type="radio" name="payment" value={method.id} checked={formData.payment === method.id} onChange={handleInputChange} className="payment-radio" />
                        <span className="payment-icon">{method.icon}</span>
                        <span className={`payment-label ${formData.payment === method.id ? 'active' : 'inactive'}`}>
                          {method.label}
                        </span>
                      </label>
                    ))}
                  </div>

                  <div className="checkout-actions">
                    <button type="button" className="btn-back" onClick={handlePrevStep}>&larr; Back to Order Summary</button>
                    <button type="submit" className="btn-primary">Review Order &rarr;</button>
                  </div>
                </form>
              )}

              {currentStep === 4 && (
                <form onSubmit={handleCheckout} style={{ animation: 'fadeIn 0.4s ease' }}>
                  <h2 className="checkout-step-title">Review Your Order</h2>
                  <p className="checkout-step-subtitle">Please review your details before finalizing.</p>
                  
                  <div className="review-grid">
                    <div className="review-card">
                      <div className="review-card-header">
                        <div className="review-card-title">📍 Shipping Address</div>
                        <button type="button" className="review-edit-btn" onClick={() => setCurrentStep(1)}>Edit</button>
                      </div>
                      <div className="review-card-content">
                        <p className="review-highlight">{formData.firstName} {formData.lastName}</p>
                        <p>{formData.email}</p>
                        <p>{formData.address}</p>
                        <p>{formData.city} - {formData.zip}</p>
                      </div>
                    </div>
                    
                    <div className="review-card">
                      <div className="review-card-header">
                        <div className="review-card-title">💳 Payment Method</div>
                        <button type="button" className="review-edit-btn" onClick={() => setCurrentStep(3)}>Edit</button>
                      </div>
                      <div className="review-card-content">
                        <p className="review-highlight">
                          {formData.payment === 'credit' ? 'Credit / Debit Card' : formData.payment === 'paypal' ? 'PayPal' : 'Cash on Delivery'}
                        </p>
                        <div className="review-secure-text">
                          <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none"><polyline points="20 6 9 17 4 12"></polyline></svg>
                          Secure Transaction
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="checkout-actions">
                    <button type="button" className="btn-back" onClick={handlePrevStep}>&larr; Back to Payment</button>
                    <button type="submit" className="btn-primary" style={{ padding: '1.2rem 3.5rem', fontSize: '1.2rem' }}>Complete Purchase</button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Checkout;
