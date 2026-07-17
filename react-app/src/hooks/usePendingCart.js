import { useEffect, useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

export const usePendingCart = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const pendingCart = location.state?.pendingCart;
    if (!pendingCart) return;

    const { productId, quantity } = pendingCart;
    addToCart(productId, quantity);

    navigate(
      { pathname: location.pathname, search: location.search },
      { replace: true, state: {} }
    );
  }, [location.state, location.pathname, location.search, addToCart, navigate]);
};
