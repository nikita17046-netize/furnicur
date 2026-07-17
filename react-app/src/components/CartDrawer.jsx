import React, { useContext } from 'react';
import { createPortal } from 'react-dom';
import { CartContext } from '../context/CartContext';
import { toINR } from '../utils/currency';
import { Link, useLocation } from 'react-router-dom';

const CartDrawer = () => {
  const { cart, isDrawerOpen, closeDrawer, updateQuantity, removeFromCart, getCartTotal, getCartCount } = useContext(CartContext);
  const location = useLocation();

  // Close drawer automatically when route changes
  React.useEffect(() => {
    if (isDrawerOpen) {
      closeDrawer();
    }
  }, [location.pathname]);

  // Hide cart drawer completely on checkout and about pages
  if (location.pathname === '/checkout' || location.pathname === '/about') return null;

  // Filter out any invalid items to prevent rendering crashes
  const safeCart = (cart || []).filter(item => item && item.id && item.name);

  return createPortal(
    <>
      {/* Backdrop */}
      <div
        className={`cart-backdrop ${isDrawerOpen ? 'cart-backdrop--open' : ''}`}
        onClick={closeDrawer}
      />

      {/* Drawer Panel */}
      <div className={`cart-drawer ${isDrawerOpen ? 'cart-drawer--open' : ''}`}>

        {/* Header */}
        <div className="cart-drawer__header">
          <div className="cart-drawer__title">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            Your Cart
            {getCartCount() > 0 && (
              <span className="cart-drawer__count">{getCartCount()}</span>
            )}
          </div>
          <button className="cart-drawer__close" onClick={closeDrawer} aria-label="Close">
            &#10005;
          </button>
        </div>

        {/* Items */}
        <div className="cart-drawer__body">
          {safeCart.length === 0 ? (
            <div className="cart-drawer__empty">
              <div className="cart-drawer__empty-icon">&#128722;</div>
              <p>Your cart is empty</p>
              <button className="cart-drawer__shop-btn" onClick={closeDrawer}>
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="cart-drawer__items">
              {safeCart.map(item => {
                const itemPrice = parseFloat(item.price) || 0;
                const itemQty = parseInt(item.quantity) || 1;
                const imageUrl = item.image || 'https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg';
                return (
                  <div key={item.id} className="cart-drawer__item">
                    <img
                      src={`${imageUrl}?auto=compress&cs=tinysrgb&w=150`}
                      alt={item.name}
                      className="cart-drawer__item-img"
                    />
                    <div className="cart-drawer__item-info">
                      <p className="cart-drawer__item-name">{item.name}</p>
                      
                      {item.offer ? (
                        <>
                          <p className="cart-drawer__item-price" style={{ marginBottom: '0.2rem' }}>
                            <span style={{ textDecoration: 'line-through', color: '#999', marginRight: '0.5rem', fontSize: '0.8rem' }}>
                              {toINR(item.originalPrice)}
                            </span>
                            {toINR(itemPrice)}
                          </p>
                          <span style={{ fontSize: '0.7rem', color: '#22a55a', fontWeight: 'bold', display: 'block', marginBottom: '0.5rem' }}>
                            {item.offer.offerText} Applied!
                          </span>
                        </>
                      ) : (
                        <p className="cart-drawer__item-price">{toINR(itemPrice)}</p>
                      )}

                      <div className="cart-drawer__item-qty">
                        <button onClick={() => updateQuantity(item.id, itemQty - 1)}>&#8722;</button>
                        <span>{itemQty}</span>
                        <button onClick={() => updateQuantity(item.id, itemQty + 1)}>&#43;</button>
                      </div>
                    </div>
                    <div className="cart-drawer__item-right">
                      <p className="cart-drawer__item-total">{toINR(itemPrice * itemQty)}</p>
                      <button
                        className="cart-drawer__item-remove"
                        onClick={() => removeFromCart(item.id)}
                        aria-label="Remove"
                      >
                        &#128465;
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {safeCart.length > 0 && (
          <div className="cart-drawer__footer">
            <div className="cart-drawer__subtotal">
              <span>Subtotal</span>
              <span className="cart-drawer__total-amt">{toINR(parseFloat(getCartTotal()) || 0)}</span>
            </div>
            <p className="cart-drawer__shipping-note">&#128666; Free shipping on orders over {toINR(500)}</p>
            <Link
              to="/checkout"
              className="cart-drawer__checkout-btn"
              onClick={closeDrawer}
            >
              Proceed to Checkout &nbsp;&rarr;
            </Link>
            <Link
              to="/cart"
              className="cart-drawer__view-btn"
              onClick={closeDrawer}
            >
              View Full Cart
            </Link>
          </div>
        )}
      </div>
    </>
    , document.body
  );
};

export default CartDrawer;
