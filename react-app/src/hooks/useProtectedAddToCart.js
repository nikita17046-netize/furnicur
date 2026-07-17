import { useContext, useCallback } from 'react';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

export const useProtectedAddToCart = () => {
  const { addToCart } = useContext(CartContext);
  const { user, openLoginModal } = useContext(AuthContext);

  const protectedAddToCart = useCallback((productId, quantity = 1) => {
    if (!user) {
      openLoginModal('Please log in to add items to your cart.');
      return false;
    }

    addToCart(productId, quantity);
    return true;
  }, [user, addToCart, openLoginModal]);

  return { addToCart: protectedAddToCart, isLoggedIn: !!user };
};
