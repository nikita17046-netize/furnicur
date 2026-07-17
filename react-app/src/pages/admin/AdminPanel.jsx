import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdmin } from '../../context/AdminContext';
import Overview from './sections/Overview';
import ProductsManager from './sections/ProductsManager';
import UsersManager from './sections/UsersManager';
import OrdersManager from './sections/OrdersManager';
import CategoriesManager from './sections/CategoriesManager';
import ContactManager from './sections/ContactManager';
import FAQManager from './sections/FAQManager';
import QuestionsManager from './sections/QuestionsManager';
import ReviewsManager from './sections/ReviewsManager';
import OffersManager from './sections/OffersManager';
import { getQuestions } from '../../utils/dataStore';
import './admin.css';

const NAV_ITEMS = [
  { id: 'overview',   icon: '📊', label: 'Overview',   section: 'MAIN' },
  { id: 'categories', icon: '📁', label: 'Categories', section: 'MAIN' },
  { id: 'products',   icon: '📦', label: 'Products',   section: 'MAIN' },
  { id: 'orders',     icon: '🛒', label: 'Orders',     section: 'MAIN' },
  { id: 'users',      icon: '👥', label: 'Users',      section: 'MAIN' },
  { id: 'questions',  icon: '🤔', label: 'Questions',  section: 'MAIN' },
  { id: 'messages',   icon: '✉️', label: 'Messages',   section: 'MAIN' },
  { id: 'faqs',       icon: '❓', label: 'FAQs',       section: 'MAIN' },
  { id: 'reviews',    icon: '⭐', label: 'Reviews',    section: 'MAIN' },
  { id: 'offers',     icon: '🏷️', label: 'Offers',     section: 'MAIN' },
];

const PAGE_TITLES = {
  overview:   { title: 'Dashboard Overview', subtitle: "Welcome back, here's what's happening today" },
  categories: { title: 'Categories Management', subtitle: 'Add, edit and manage product categories' },
  products:   { title: 'Products Management', subtitle: 'Add, edit and manage your product catalog' },
  orders:     { title: 'Orders Management', subtitle: 'View and update customer orders' },
  users:      { title: 'Users Management', subtitle: 'Manage registered customer accounts' },
  questions:  { title: 'User Questions', subtitle: 'Answer user questions and add to FAQs' },
  messages:   { title: 'Contact Messages', subtitle: 'View messages from the Contact Us page' },
  faqs:       { title: 'FAQ Management', subtitle: 'Manage Frequently Asked Questions' },
  reviews:    { title: 'Reviews Management', subtitle: 'Manage customer reviews on the website' },
  offers:     { title: 'Offers Management', subtitle: 'View and manage product offers' },
};

const AdminPanel = () => {
  const { adminUser, adminLogout, isValidAdminSession } = useAdmin();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('overview');
  const [pendingCount, setPendingCount] = useState(0);

  useEffect(() => {
    const load = () => {
      const q = getQuestions();
      setPendingCount(q.filter(item => item.status === 'pending').length);
    };
    load();
    window.addEventListener('rannade-data-update', load);
    return () => window.removeEventListener('rannade-data-update', load);
  }, []);

  useEffect(() => {
    if (!isValidAdminSession(adminUser)) {
      if (adminUser) adminLogout();
      navigate('/admin/login', { replace: true });
    }
  }, [adminUser, adminLogout, navigate, isValidAdminSession]);

  if (!isValidAdminSession(adminUser)) return null;

  const handleLogout = () => {
    adminLogout();
    navigate('/admin/login');
  };

  const page = PAGE_TITLES[activeSection];
  const userCount = JSON.parse(localStorage.getItem('rannade_accounts') || '[]').length;

  return (
    <div className="admin-root">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        {/* Logo */}
        <div className="admin-sidebar__logo">
          <div className="admin-sidebar__logo-icon">🏛️</div>
          <div className="admin-sidebar__logo-text">
            Rannade
            <span>Admin Portal</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="admin-sidebar__nav">
          <div className="admin-sidebar__section-label">Main Menu</div>
          {NAV_ITEMS.map(item => (
            <button
              key={item.id}
              className={`admin-nav-item ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => setActiveSection(item.id)}
            >
              <span className="admin-nav-icon">{item.icon}</span>
              {item.label}
              {item.id === 'users' && userCount > 0 && (
                <span className="admin-nav-badge" style={{ background: '#3b82f6' }}>{userCount}</span>
              )}
            </button>
          ))}

          <div className="admin-sidebar__section-label" style={{ marginTop: '1rem' }}>Quick Links</div>
          <button className="admin-nav-item" onClick={() => window.open('/', '_blank')}>
            <span className="admin-nav-icon">🌐</span>
            View Website
          </button>
        </nav>

        {/* Footer */}
        <div className="admin-sidebar__footer">
          <div className="admin-sidebar__user">
            <div className="admin-sidebar__avatar">A</div>
            <button className="admin-header-btn" onClick={() => setActiveSection('questions')} style={{ position: 'relative', background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '1.2rem', padding: '0 10px' }}>
              🔔
              {pendingCount > 0 && (
                <span style={{ position: 'absolute', top: '-5px', right: '-5px', background: '#ef4444', color: 'white', borderRadius: '50%', width: '18px', height: '18px', fontSize: '0.7rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                  {pendingCount}
                </span>
              )}
            </button>
            <div className="admin-sidebar__user-info">
              <div className="admin-sidebar__user-name">Admin</div>
              <div className="admin-sidebar__user-role">Super Admin</div>
            </div>
            <button className="admin-logout-btn" onClick={handleLogout} title="Logout">⏻</button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        {/* Top Bar */}
        <div className="admin-topbar">
          <div>
            <div className="admin-topbar__title">{page.title}</div>
            <div className="admin-topbar__subtitle">{page.subtitle}</div>
          </div>
          <div className="admin-topbar__actions">
            <div className="admin-topbar__badge">
              <span className="dot"></span>
              System Online
            </div>
            <button
              className="admin-btn admin-btn--outline"
              style={{ fontSize: '0.8rem' }}
              onClick={() => window.open('/', '_blank')}
            >
              🌐 View Site
            </button>
          </div>
        </div>

        {/* Page Content */}
        <div className="admin-content">
          {activeSection === 'overview'   && <Overview />}
          {activeSection === 'categories' && <CategoriesManager />}
          {activeSection === 'products'   && <ProductsManager />}
          {activeSection === 'orders'     && <OrdersManager />}
          {activeSection === 'users'      && <UsersManager />}
          {activeSection === 'questions'  && <QuestionsManager />}
          {activeSection === 'messages'   && <ContactManager />}
          { activeSection === 'faqs'       && <FAQManager />}
          { activeSection === 'reviews'    && <ReviewsManager />}
          { activeSection === 'offers'     && <OffersManager />}
        </div>
      </main>
    </div>
  );
};

export default AdminPanel;
