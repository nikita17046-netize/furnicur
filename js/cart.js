let cart = JSON.parse(localStorage.getItem('cart')) || [];

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(productId, quantity = 1) {
  // requires productsDB to be loaded first
  if (typeof productsDB === 'undefined') {
    console.error("productsDB not loaded");
    return;
  }
  
  const product = productsDB.find(p => p.id === parseInt(productId));
  if (!product) return;

  const existingItem = cart.find(item => item.id === parseInt(productId));
  if (existingItem) {
    existingItem.quantity += parseInt(quantity);
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: parseInt(quantity)
    });
  }
  
  saveCart();
  
  // Create a nice toast notification
  showToast(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== parseInt(productId));
  saveCart();
}

function updateQuantity(productId, quantity) {
  const item = cart.find(item => item.id === parseInt(productId));
  if (item) {
    item.quantity = parseInt(quantity);
    if (item.quantity <= 0) {
      removeFromCart(productId);
    } else {
      saveCart();
    }
  }
}

function getCartTotal() {
  return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function updateCartBadge() {
  const badge = document.getElementById('cartCount');
  if (badge) {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    badge.innerText = totalItems;
    badge.style.display = totalItems > 0 ? 'flex' : 'none';
  }
}

function clearCart() {
  cart = [];
  saveCart();
}

function showToast(message) {
  let toast = document.getElementById('cart-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'cart-toast';
    document.body.appendChild(toast);
    
    // basic styling for toast (can also be in css)
    Object.assign(toast.style, {
      position: 'fixed',
      bottom: '20px',
      right: '20px',
      background: 'var(--color-accent, #d4af37)',
      color: '#111',
      padding: '12px 24px',
      borderRadius: '4px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
      fontWeight: '600',
      zIndex: '10000',
      transition: 'opacity 0.3s ease, transform 0.3s ease',
      opacity: '0',
      transform: 'translateY(20px)'
    });
  }
  
  toast.innerText = message;
  toast.style.opacity = '1';
  toast.style.transform = 'translateY(0)';
  
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(20px)';
  }, 3000);
}

document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
});
