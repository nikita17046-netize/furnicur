import React, { useState, useEffect, useContext } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { useProducts } from '../hooks/useProducts';
import { getQuestions, saveQuestions, getContactMessages, saveContactMessages } from '../utils/dataStore';
import CatalogueModal from './CatalogueModal';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCatalogueOpen, setIsCatalogueOpen] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const { getCartCount, wishlist } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const productsDB = useProducts();
  const cartCount = getCartCount();

  const [userQuestions, setUserQuestions] = useState([]);
  const [userContactMessages, setUserContactMessages] = useState([]);
  const [isNotifOpen, setIsNotifOpen] = useState(false);

  useEffect(() => {
    if (!user) {
      setUserQuestions([]);
      setUserContactMessages([]);
      return;
    }
    const load = () => {
      const allQ = getQuestions();
      setUserQuestions(allQ.filter(q => q.userId === user.email && q.status === 'answered'));
      
      const allC = getContactMessages();
      setUserContactMessages(allC.filter(c => c.email === user.email && c.reply));
    };
    load();
    window.addEventListener('rannade-data-update', load);
    return () => window.removeEventListener('rannade-data-update', load);
  }, [user]);

  const allNotifications = [
    ...userQuestions.map(q => ({ ...q, notifType: 'question', time: q.answeredAt })),
    ...userContactMessages.map(c => ({ ...c, notifType: 'contact', time: c.repliedAt }))
  ].sort((a, b) => b.time - a.time);

  const unreadCount = allNotifications.filter(n => !n.readByUser).length;

  const handleMarkAsRead = (notif) => {
    if (notif.notifType === 'question') {
      const allQ = getQuestions();
      const updated = allQ.map(q => q.id === notif.id ? { ...q, readByUser: true } : q);
      saveQuestions(updated);
    } else {
      const allC = getContactMessages();
      const updated = allC.map(c => c.id === notif.id ? { ...c, readByUser: true } : c);
      saveContactMessages(updated);
    }
  };

  // Scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      const navbar = document.getElementById('navbar');
      if (navbar) {
        if (window.scrollY > 50) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when search or modal is open
  useEffect(() => {
    if (isSearchOpen || isCatalogueOpen) {
      document.body.style.overflow = 'hidden';
      if (isSearchOpen) setTimeout(() => document.getElementById('overlaySearchInput')?.focus(), 100);
    } else {
      document.body.style.overflow = '';
      if (!isSearchOpen) setSearchInput('');
    }
    return () => { document.body.style.overflow = ''; };
  }, [isSearchOpen, isCatalogueOpen]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);
  const isActive = (path) => location.pathname === path ? 'active' : '';

  const searchResults = searchInput.trim() === '' 
    ? [] 
    : productsDB.filter(p => p.name.toLowerCase().includes(searchInput.toLowerCase()));

  return (
    <>
      <header className="navbar" id="navbar">
        <Link to="/" className="logo" onClick={closeMenu}>
          <div className="logo-wrapper">
            <div className="logo-icon">
              <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" fill="none">
                <path d="M3 21h18M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16M9 21V9h6v12"></path>
              </svg>
            </div>
            <div className="logo-text">
              <span className="logo-main">RANNADE</span>
              <span className="logo-sub">BUILDMART</span>
            </div>
          </div>
        </Link>
        <nav className={`nav-links ${isMenuOpen ? 'active' : ''}`} id="navLinks">
          <Link to="/" className={isActive('/')} onClick={closeMenu}>HOME</Link>
          <Link to="/about" className={isActive('/about')} onClick={closeMenu}>ABOUT</Link>
          <div className="nav-dropdown">
            <Link to="/products" className={isActive('/products')} onClick={closeMenu}>PRODUCTS</Link>
            <div className="nav-dropdown-menu">
              {['furniture', 'tiles', 'marble', 'decor', 'bath'].map(cat => (
                <div key={cat} className="dropdown-column">
                  <h4 className="dropdown-title">{cat}</h4>
                  {productsDB.filter(p => p.category === cat).map(p => (
                    <Link key={p.id} to={`/product-details?id=${p.id}`} className="dropdown-item" onClick={closeMenu}>
                      {p.name}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="nav-dropdown">
            <Link to="/products#tiles" onClick={closeMenu}>TILES</Link>
            <div className="nav-dropdown-menu" style={{ minWidth: '200px', padding: '1.5rem', gap: '0' }}>
              <div className="dropdown-column">
                <h4 className="dropdown-title">Our Tiles</h4>
                {productsDB.filter(p => p.category === 'tiles').map(p => (
                  <Link key={p.id} to={`/product-details?id=${p.id}`} className="dropdown-item" onClick={closeMenu}>
                    {p.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          
          <div className="nav-dropdown">
            <Link to="/products#marble" onClick={closeMenu}>MARBLE</Link>
            <div className="nav-dropdown-menu" style={{ minWidth: '220px', padding: '1.5rem', gap: '0' }}>
              <div className="dropdown-column">
                <h4 className="dropdown-title">Marble & Granite</h4>
                {productsDB.filter(p => p.category === 'marble').map(p => (
                  <Link key={p.id} to={`/product-details?id=${p.id}`} className="dropdown-item" onClick={closeMenu}>
                    {p.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <Link to="/contact" className={isActive('/contact')} onClick={closeMenu}>CONTACT US</Link>
        </nav>
        <div className="nav-actions" style={{ gap: '1.5rem' }}>
          {/* Search Toggle */}
          <button 
            className="nav-search-toggle" 
            aria-label="Search"
            onClick={() => setIsSearchOpen(true)}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>

          <Link
            to="/watchlist"
            className="wishlist-icon"
            aria-label="Wishlist"
            style={{ position: 'relative', color: 'inherit', display: 'flex', alignItems: 'center', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
          >
            <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="2" fill={wishlist.length > 0 ? '#e91e63' : 'none'} color={wishlist.length > 0 ? '#e91e63' : 'currentColor'}>
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
            <span className="cart-badge" style={{ display: wishlist.length > 0 ? 'flex' : 'none', background: '#e91e63' }}>{wishlist.length}</span>
          </Link>

          {location.pathname !== '/about' && (
            <Link
              to="/cart"
              className="cart-icon"
              aria-label="Cart"
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, textDecoration: 'none', position: 'relative', display: 'flex', alignItems: 'center', color: 'inherit' }}
            >
              <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="2" fill="none">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              <span className="cart-badge" id="cartCount" style={{ display: cartCount > 0 ? 'flex' : 'none' }}>{cartCount}</span>
            </Link>
          )}

          {user && (
            <div style={{ position: 'relative' }}>
              <button 
                className="icon-btn" 
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, position: 'relative', display: 'flex', alignItems: 'center' }}
                onClick={() => setIsNotifOpen(!isNotifOpen)}
              >
                <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="2" fill="none">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                  <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                </svg>
                {unreadCount > 0 && (
                  <span className="cart-badge" style={{ background: '#ef4444', top: '-5px', right: '-5px', display: 'flex' }}>
                    {unreadCount}
                  </span>
                )}
              </button>

              {isNotifOpen && (
                <div style={{ position: 'absolute', top: '100%', right: 0, marginTop: '0.5rem', width: '320px', background: 'white', border: '1px solid #e2e8f0', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', zIndex: 1000, overflow: 'hidden' }}>
                  <div style={{ padding: '0.75rem 1rem', background: '#f8fafc', borderBottom: '1px solid #e2e8f0', fontWeight: '600', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>Notifications</span>
                    <button onClick={() => setIsNotifOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem', color: '#64748b' }}>×</button>
                  </div>
                  <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                    {allNotifications.length === 0 ? (
                      <div style={{ padding: '2rem 1rem', textAlign: 'center', color: '#64748b', fontSize: '0.9rem' }}>No notifications yet.</div>
                    ) : (
                      allNotifications.map(n => (
                        <div 
                          key={`${n.notifType}-${n.id}`} 
                          style={{ padding: '1rem', borderBottom: '1px solid #f1f5f9', background: n.readByUser ? 'white' : '#f0fdfa', cursor: 'pointer', transition: 'background 0.2s' }}
                          onClick={() => !n.readByUser && handleMarkAsRead(n)}
                        >
                          <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '0.25rem', display: 'flex', justifyContent: 'space-between' }}>
                            <span>{new Date(n.time).toLocaleString()}</span>
                            <span style={{ background: '#e2e8f0', padding: '0.1rem 0.4rem', borderRadius: '4px', fontSize: '0.7rem' }}>
                              {n.notifType === 'question' ? 'FAQ Question' : 'Contact Us'}
                            </span>
                          </div>
                          <div style={{ fontSize: '0.9rem', color: '#0f172a', marginBottom: '0.5rem' }}>
                            <strong>Your Message:</strong> {n.notifType === 'question' ? n.question : n.message}
                          </div>
                          <div style={{ fontSize: '0.9rem', color: '#334155', background: '#f8fafc', padding: '0.5rem', borderRadius: '4px' }}>
                            <strong>Admin Reply:</strong> {n.reply}
                          </div>
                          {!n.readByUser && (
                            <div style={{ fontSize: '0.75rem', color: '#0d9488', marginTop: '0.5rem', fontWeight: 'bold' }}>• New Reply</div>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
          
          {user ? (
            <Link to="/dashboard" className="icon-btn" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              &#128100; {user.name.split(' ')[0]}
            </Link>
          ) : (
            <Link to="/login" className="icon-btn" id="loginBtn" aria-label="Login" style={{ textDecoration: 'none' }}>
              &#128100; LOGIN
            </Link>
          )}
          
          <div className="hamburger" id="hamburger" onClick={toggleMenu}>&#9776;</div>
        </div>
      </header>

      {/* CATALOGUE MODAL */}
      <CatalogueModal isOpen={isCatalogueOpen} onClose={() => setIsCatalogueOpen(false)} />

      {/* FULL SCREEN SEARCH OVERLAY */}
      {isSearchOpen && (
        <div className="search-overlay">
          <button className="search-overlay-close" onClick={() => setIsSearchOpen(false)}>&#10005;</button>
          
          <div className="search-input-wrapper">
            <svg className="search-input-icon" viewBox="0 0 24 24" width="28" height="28" stroke="currentColor" strokeWidth="2" fill="none">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input 
              id="overlaySearchInput"
              type="text" 
              className="search-overlay-input" 
              placeholder="What are you looking for..." 
              autoComplete="off"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
            {searchInput.trim() !== '' && (
              <button className="search-input-clear" onClick={() => setSearchInput('')}>
                &#10005;
              </button>
            )}
          </div>

          {searchInput.trim() !== '' && searchResults.length === 0 && (
            <div className="no-results">No products found for "{searchInput}"</div>
          )}

          {searchResults.length > 0 && (
            <div className="search-results-grid">
              {searchResults.map(product => (
                <Link 
                  key={product.id} 
                  to={`/product-details?id=${product.id}`} 
                  className="search-result-card"
                  onClick={() => setIsSearchOpen(false)}
                >
                  <div className="search-result-img" style={{ backgroundImage: `url('${product.image}?auto=compress&cs=tinysrgb&w=400')` }}></div>
                  <div className="search-result-info">
                    <h4 className="search-result-title">{product.name}</h4>
                    <span className="search-result-price">${product.price}</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default Navbar;
