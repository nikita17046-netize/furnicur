import React, { useState, useEffect, useContext } from 'react';
import { Link, useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { useProtectedAddToCart } from '../hooks/useProtectedAddToCart';
import { useProducts } from '../hooks/useProducts';
import { getCategories } from '../utils/dataStore';
import { toINR } from '../utils/currency';

const ProductCard = ({ p, navigate, delay }) => {
  const { user, showLoginToast } = useContext(AuthContext);
  const { addToCart } = useProtectedAddToCart();
  const { toggleWishlist, isInWishlist } = useContext(CartContext);
  const [imgIndex, setImgIndex] = useState(0);
  const images = p.images || [p.image];
  const [isHovered, setIsHovered] = useState(false);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    let interval;
    if (isHovered && images.length > 1) {
      interval = setInterval(() => {
        setImgIndex(prev => (prev + 1) % images.length);
      }, 1500);
    } else {
      setImgIndex(0);
    }
    return () => clearInterval(interval);
  }, [isHovered, images.length]);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    const success = addToCart(p.id, 1);
    if (success !== false) {
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    }
  };

  return (
    <div
      className="product-card"
      data-animate="fade-up"
      data-delay={delay}
      onClick={() => navigate(`/product-details?id=${p.id}`)}
      style={{ cursor: 'pointer' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className="product-img"
        style={{ backgroundImage: `url('${images[imgIndex].startsWith('data:image') ? images[imgIndex] : images[imgIndex] + '?auto=compress&cs=tinysrgb&w=600'}')`, transition: 'background-image 0.4s ease-in-out', position: 'relative' }}
      >
        <button
          className="wishlist-toggle-btn"
          onClick={e => {
            e.stopPropagation();
            if (!user) {
              showLoginToast('Please log in to save items to your watchlist.');
              return;
            }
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
            transition: 'all 0.2s ease',
            zIndex: 10
          }}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" stroke={isInWishlist(p.id) ? '#e91e63' : '#666'} strokeWidth="2.5" fill={isInWishlist(p.id) ? '#e91e63' : 'none'} style={{ transition: 'all 0.2s ease' }}>
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
      </div>
      <div className="product-info">
        <span className="product-tag">{p.category}</span>
        <h3>{p.name}</h3>
        <div className="product-price-row">
          <span className="product-price">{toINR(p.price)}</span>
        </div>
      </div>
    </div>
  );
};

const Products = () => {
  const productsDB = useProducts();
  const [categories, setCategories] = useState([]);
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';

  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState(initialSearch);
  const navigate = useNavigate();

  useEffect(() => {
    setCategories(getCategories());
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (initialSearch) {
      setSearch(initialSearch);
    }
  }, [initialSearch]);

  const filtered = productsDB.filter(p => {
    const matchCat = activeCategory === 'all' || p.category === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <main>
      {/* Page Hero */}
      <div className="page-hero" style={{ position: 'relative' }}>
        <Link to="/" style={{ position: 'absolute', top: '1.5rem', left: '2rem', color: '#fff', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', opacity: 0.8, transition: 'opacity 0.2s ease' }} onMouseEnter={e => e.currentTarget.style.opacity = '1'} onMouseLeave={e => e.currentTarget.style.opacity = '0.8'}>
          <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
          Back to Home
        </Link>
        <h1 data-animate="fade-up">Our Products</h1>
        <p data-animate="fade-up" data-delay="100">Premium Furniture · Tiles · Marble · Bath · Decor</p>
      </div>

      {/* Filter Bar */}
      <section className="products-filter-section">
        <div className="products-toolbar" data-animate="fade-up">
          <div className="toolbar-title">products</div>
          <div className="toolbar-controls">
            {/* Category Filter */}
            <div className="toolbar-item">
              <select
                className="toolbar-select"
                value={activeCategory}
                onChange={e => setActiveCategory(e.target.value)}
              >
                <option value="all">All Categories</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.label}</option>
                ))}
              </select>
            </div>
            {/* Search */}
            <div className="toolbar-item search-item">
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="#888" strokeWidth="2" fill="none">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              <input
                type="text"
                className="toolbar-search"
                placeholder="Search products..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem 0', color: '#888' }}>
            <p style={{ fontSize: '1.2rem' }}>No products found.</p>
          </div>
        ) : (
          <div className="products-grid" id="productsGrid">
            {filtered.map((p, i) => (
              <ProductCard
                key={p.id}
                p={p}
                navigate={navigate}
                delay={String((i % 4) * 80)}
              />
            ))}
          </div>
        )}
      </section>

      {/* Category Sections (grouped view) */}
      <section className="products-section">
        {categories.map(cat => {
          const catProducts = productsDB.filter(p => p.category === cat.id);
          return (
            <div key={cat.id} id={cat.id}>
              <h2 className="category-title" data-animate="fade-right">{cat.label}</h2>
              <div className="products-grid" style={{ marginBottom: '3rem' }}>
                {catProducts.map((p, i) => (
                  <ProductCard
                    key={p.id}
                    p={p}
                    navigate={navigate}
                    delay={String((i % 4) * 80)}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </section>

      {/* CTA */}
      <section className="contact-cta" data-animate="fade-up">
        <h2>Need Help Choosing?</h2>
        <p>Our experts will guide you to the perfect material for your project.</p>
        <Link to="/#contact" className="cta-btn">Talk to an Expert</Link>
      </section>
    </main>
  );
};

export default Products;
