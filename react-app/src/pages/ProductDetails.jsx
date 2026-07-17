import React, { useContext, useState, useEffect } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { useProtectedAddToCart } from '../hooks/useProtectedAddToCart';
import { useProducts } from '../hooks/useProducts';
import { toINR } from '../utils/currency';
import './ProductDetails.css';

const ProductDetails = () => {
  const [searchParams] = useSearchParams();
  const productsDB = useProducts();
  const productId = searchParams.get('id');
  const { toggleWishlist, isInWishlist } = useContext(CartContext);
  const { addToCart } = useProtectedAddToCart();
  const { user, showLoginToast } = useContext(AuthContext);
  const navigate = useNavigate();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [activeImg, setActiveImg] = useState('');

  const product = productsDB.find(p => p.id === parseInt(productId));

  // ✅ Scroll to top whenever productId changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setQty(1);
    setAdded(false);
    if (product) {
      setActiveImg(product.images ? product.images[0] : product.image);
    }
  }, [productId, product]);

  // Related products (same category, excluding current)
  const related = product
    ? productsDB.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3)
    : [];

  if (!productId || !product) {
    return (
      <main className="pd-not-found">
        <div>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🔍</div>
          <h2>Product not found.</h2>
          <Link to="/products" className="pd-back-btn" style={{ marginTop: '1.5rem', display: 'inline-block' }}>← Back to Products</Link>
        </div>
      </main>
    );
  }

  const handleAddToCart = () => {
    if (addToCart(product.id, qty)) {
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    }
  };

  return (
    <main className="pd-main">

      {/* Breadcrumb */}
      <div className="pd-breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/products">Products</Link>
        <span>/</span>
        <span className="pd-crumb-active">{product.name}</span>
      </div>

      {/* Main Product Section */}
      <div className="pd-container">

        {/* Left: Image */}
        <div className="pd-image-wrap">
          <img
            src={activeImg.startsWith('data:image') ? activeImg : `${activeImg}?auto=compress&cs=tinysrgb&w=800`}
            alt={product.name}
            className="pd-main-img"
          />
          <div className="pd-category-badge">{product.category}</div>
          
          {product.images && product.images.length > 0 && (
            <div className="pd-thumbnails">
              {product.images.map((img, idx) => (
                <img 
                  key={idx}
                  src={img.startsWith('data:image') ? img : `${img}?auto=compress&cs=tinysrgb&w=150`}
                  className={`pd-thumb ${activeImg === img ? 'active' : ''}`}
                  onClick={() => setActiveImg(img)}
                  alt={`Thumbnail ${idx + 1}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Right: Info */}
        <div className="pd-info">
          <p className="pd-tag">{product.category}</p>
          <h1 className="pd-title">{product.name}</h1>

          <div className="pd-price-row">
            {product.offer ? (
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span className="pd-price" style={{ color: '#d32f2f' }}>{toINR(product.offer.discountPrice)}</span>
                <span style={{ textDecoration: 'line-through', color: '#999', fontSize: '1rem', marginTop: '0.2rem' }}>
                  {toINR(product.offer.originalPrice)}
                </span>
              </div>
            ) : (
              <span className="pd-price">{toINR(product.price)}</span>
            )}
            <span className="pd-in-stock">✓ In Stock</span>
          </div>
          {product.offer && (
            <div style={{ display: 'inline-block', background: '#e8f5e9', color: '#2e7d32', padding: '0.4rem 0.8rem', borderRadius: '4px', fontSize: '0.9rem', fontWeight: 600, marginTop: '0.5rem', marginBottom: '1rem' }}>
              {product.offer.offerText}
            </div>
          )}

          <p className="pd-desc">{product.description}</p>
          
          {/* Specifications */}
          {product.specs && product.specs.length > 0 && (
            <div className="pd-specs">
              <h3>Specifications</h3>
              <ul>
                {product.specs.map((spec, i) => (
                  <li key={i}><span>&#10003;</span> {spec}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Quantity + Add to Cart */}
          <div className="pd-actions">
            <div className="pd-qty-wrap">
              <button
                className="pd-qty-btn"
                onClick={() => setQty(q => Math.max(1, parseInt(q) - 1))}
              >−</button>
              <input
                type="number"
                value={qty}
                min="1"
                onChange={e => setQty(Math.max(1, parseInt(e.target.value) || 1))}
                className="pd-qty-input"
              />
              <button
                className="pd-qty-btn"
                onClick={() => setQty(q => parseInt(q) + 1)}
              >+</button>
            </div>

             <button
              onClick={handleAddToCart}
              className={`pd-add-btn ${added ? 'pd-add-btn--added' : ''}`}
            >
              {added ? (
                <>
                  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="3" fill="none" style={{ marginRight: '0.5rem' }}>
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  Added to Cart!
                </>
              ) : (
                <>
                  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2.5" fill="none" style={{ marginRight: '0.5rem' }}>
                    <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                  </svg>
                  Add to Cart
                </>
              )}
            </button>

            <button
              onClick={() => {
                if (!user) {
                  showLoginToast('Please log in to save items to your watchlist.');
                  return;
                }
                toggleWishlist(product.id);
              }}
              className="pd-wishlist-btn"
              style={{
                background: 'none',
                border: '1px solid #ddd',
                borderRadius: '8px',
                width: '48px',
                height: '48px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              <svg viewBox="0 0 24 24" width="22" height="22" stroke={isInWishlist(product.id) ? '#e91e63' : '#666'} strokeWidth="2.5" fill={isInWishlist(product.id) ? '#e91e63' : 'none'} style={{ transition: 'all 0.2s ease' }}>
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </button>
          </div>

          <Link to="/cart" className="pd-checkout-link">
            Go to Cart & Checkout →
          </Link>

          {/* Benefits */}
          <div className="pd-benefits">
            <div className="pd-benefit">
              <span>🚚</span>
              <div>
                <strong>Free Shipping</strong>
                <p>On orders over $500</p>
              </div>
            </div>
            <div className="pd-benefit">
              <span>↩️</span>
              <div>
                <strong>30-Day Returns</strong>
                <p>Hassle-free returns</p>
              </div>
            </div>
            <div className="pd-benefit">
              <span>🛡️</span>
              <div>
                <strong>Quality Assured</strong>
                <p>Premium grade materials</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="pd-related">
          <h2 className="pd-related-title">You May Also Like</h2>
          <div className="pd-related-grid">
            {related.map(rp => (
              <Link
                key={rp.id}
                to={`/product-details?id=${rp.id}`}
                className="pd-related-card"
              >
                {/* Image wrapper with overflow hidden */}
                <div style={{ overflow: 'hidden', borderRadius: '12px 12px 0 0' }}>
                  <div
                    className="pd-related-img"
                    style={{ backgroundImage: `url('${rp.images?.[0]?.startsWith('data:image') ? rp.images[0] : (rp.image || rp.images?.[0]) + '?auto=compress&cs=tinysrgb&w=400'}')` }}
                  />
                </div>
                <div className="pd-related-info">
                  <span className="pd-related-cat">{rp.category}</span>
                  <h4>{rp.name}</h4>
                  <p className="pd-related-price">{toINR(rp.price)}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

    </main>
  );
};

export default ProductDetails;
