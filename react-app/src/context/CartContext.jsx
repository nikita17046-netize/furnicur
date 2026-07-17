import React, { createContext, useState, useEffect } from 'react';
import { defaultProducts } from '../data/defaultProducts';
import { getProducts } from '../utils/dataStore';

export const CartContext = createContext();

export const productsDB = defaultProducts;

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const addToCart = (productId, quantity = 1) => {
    const product = getProducts().find(p => p.id === parseInt(productId));
    if (!product) return;

    setCart(prev => {
      const existing = prev.find(item => item.id === parseInt(productId));
      if (existing) {
        return prev.map(item =>
          item.id === parseInt(productId)
            ? { ...item, quantity: item.quantity + parseInt(quantity) }
            : item
        );
      } else {
        return [...prev, {
          id: product.id,
          name: product.name,
          price: product.offer ? product.offer.discountPrice : product.price,
          originalPrice: product.offer ? product.offer.originalPrice : product.price,
          offer: product.offer || null,
          image: product.images ? product.images[0] : '',
          quantity: parseInt(quantity)
        }];
      }
    });
  };

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.id !== parseInt(productId)));
  };

  const updateQuantity = (productId, quantity) => {
    const qty = parseInt(quantity);
    if (qty <= 0) {
      removeFromCart(productId);
    } else {
      setCart(prev =>
        prev.map(item =>
          item.id === parseInt(productId) ? { ...item, quantity: qty } : item
        )
      );
    }
  };

  const clearCart = () => setCart([]);

  const getCartTotal = () =>
    cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  const getCartCount = () =>
    cart.reduce((total, item) => total + item.quantity, 0);

  const toggleWishlist = (productId) => {
    const id = parseInt(productId);
    setWishlist(prev => {
      if (prev.includes(id)) {
        return prev.filter(x => x !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  const isInWishlist = (productId) => {
    return wishlist.includes(parseInt(productId));
  };

  return (
    <CartContext.Provider value={{
      cart, addToCart, removeFromCart, updateQuantity,
      clearCart, getCartTotal, getCartCount,
      wishlist, toggleWishlist, isInWishlist
    }}>
      {children}
    </CartContext.Provider>
  );
};
