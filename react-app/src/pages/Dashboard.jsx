import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { getOrdersByUser, getQuestions, getContactMessages, saveQuestions, saveContactMessages } from '../utils/dataStore';
import { useStoreSync } from '../hooks/useStoreSync';
import './Dashboard.css';

const Dashboard = () => {
  const { user, logout, updateUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedOrder, setSelectedOrder] = useState(null);
  
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editFormData, setEditFormData] = useState({ name: '', email: '', phone: '' });
  
  // Notifications State
  const [userQuestions, setUserQuestions] = useState([]);
  const [userContactMessages, setUserContactMessages] = useState([]);

  useStoreSync();
  const userOrders = user ? getOrdersByUser(user.id) : [];

  useEffect(() => {
    // If not logged in, redirect to login
    if (!user) {
      navigate('/login');
    } else {
      setEditFormData({ name: user.name, email: user.email, phone: user.phone || '' });
    }
  }, [user, navigate]);

  useEffect(() => {
    if (!user) return;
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

  if (!user) return null; // Avoid rendering if redirect is happening

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateUser(editFormData);
      setIsEditingProfile(false);
    } catch (err) {
      alert("Error updating profile");
    }
  };

  // Real orders from checkout
  const mockOrders = userOrders.map((order) => ({
    id: order.id,
    date: order.date,
    total: `$${order.amount.toLocaleString()}`,
    status: order.status,
    items: order.product,
    image: order.items?.[0]?.image || 'https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg',
    tracking: order.status === 'Delivered' ? 4 : order.status === 'Shipped' ? 3 : order.status === 'Processing' ? 2 : 1,
  }));

  const renderContent = () => {
    switch (activeTab) {
      case 'orders':
        return (
          <div className="dash-section">
            <h2>My Orders</h2>
            {mockOrders.length === 0 ? (
              <p style={{ color: '#666', padding: '2rem 0' }}>No orders yet. Browse products and checkout to place your first order.</p>
            ) : (
            <div className="orders-list">
              {mockOrders.map(order => (
                <div key={order.id} className="order-card">
                  <div className="order-header">
                    <span className="order-id">{order.id}</span>
                    <span className={`order-status ${order.status.toLowerCase()}`}>{order.status}</span>
                  </div>
                  <div className="order-body">
                    <p><strong>Date:</strong> {order.date}</p>
                    <p><strong>Items:</strong> {order.items}</p>
                    <p><strong>Total:</strong> <span className="order-total">{order.total}</span></p>
                  </div>
                  <button className="view-order-btn" onClick={() => setSelectedOrder(order)}>View Details</button>
                </div>
              ))}
            </div>
            )}
          </div>
        );
      case 'details':
        return (
          <div className="dash-section">
            <h2>Account Details</h2>
            {isEditingProfile ? (
              <form onSubmit={handleEditSubmit} className="edit-profile-form">
                <div className="info-grid">
                  <div className="info-box">
                    <span className="info-label">Full Name</span>
                    <input 
                      type="text" 
                      className="edit-input" 
                      value={editFormData.name} 
                      onChange={(e) => setEditFormData({...editFormData, name: e.target.value})} 
                      required 
                      style={{ padding: '8px', width: '100%', marginTop: '5px' }}
                    />
                  </div>
                  <div className="info-box">
                    <span className="info-label">Email Address</span>
                    <input 
                      type="email" 
                      className="edit-input" 
                      value={editFormData.email} 
                      onChange={(e) => setEditFormData({...editFormData, email: e.target.value})} 
                      required 
                      style={{ padding: '8px', width: '100%', marginTop: '5px' }}
                    />
                  </div>
                  <div className="info-box">
                    <span className="info-label">Phone Number</span>
                    <input 
                      type="tel" 
                      className="edit-input" 
                      value={editFormData.phone} 
                      onChange={(e) => setEditFormData({...editFormData, phone: e.target.value})} 
                      style={{ padding: '8px', width: '100%', marginTop: '5px' }}
                    />
                  </div>
                </div>
                <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
                  <button type="submit" className="edit-btn" style={{ background: '#000', color: '#fff' }}>Save Changes</button>
                  <button type="button" className="edit-btn" onClick={() => setIsEditingProfile(false)}>Cancel</button>
                </div>
              </form>
            ) : (
              <>
                <div className="info-grid">
                  <div className="info-box">
                    <span className="info-label">Full Name</span>
                    <span className="info-value">{user.name}</span>
                  </div>
                  <div className="info-box">
                    <span className="info-label">Email Address</span>
                    <span className="info-value">{user.email}</span>
                  </div>
                  <div className="info-box">
                    <span className="info-label">Phone Number</span>
                    <span className="info-value">{user.phone || 'Not provided'}</span>
                  </div>
                </div>
                <button className="edit-btn" onClick={() => setIsEditingProfile(true)}>Edit Profile</button>
              </>
            )}
          </div>
        );
      case 'addresses':
        return (
          <div className="dash-section">
            <h2>Addresses</h2>
            {isEditingProfile && activeTab === 'addresses' ? (
              <form onSubmit={handleEditSubmit} className="edit-profile-form">
                <div className="info-grid">
                  <div className="info-box" style={{ gridColumn: 'span 2' }}>
                    <span className="info-label">Shipping Address</span>
                    <textarea 
                      className="edit-input" 
                      value={editFormData.address || ''} 
                      onChange={(e) => setEditFormData({...editFormData, address: e.target.value})} 
                      required 
                      rows="3"
                      style={{ padding: '8px', width: '100%', marginTop: '5px' }}
                    />
                  </div>
                </div>
                <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
                  <button type="submit" className="edit-btn" style={{ background: '#000', color: '#fff' }}>Save Address</button>
                  <button type="button" className="edit-btn" onClick={() => setIsEditingProfile(false)}>Cancel</button>
                </div>
              </form>
            ) : (
              <>
                <div className="info-grid">
                  <div className="info-box" style={{ gridColumn: 'span 2' }}>
                    <span className="info-label">Default Shipping Address</span>
                    <span className="info-value">{user.address ? user.address : <span>No address provided yet.</span>}</span>
                  </div>
                </div>
                <button className="edit-btn mt-3" onClick={() => setIsEditingProfile(true)}>
                  {user.address ? 'Edit Address' : 'Add New Address'}
                </button>
              </>
            )}
          </div>
        );
      case 'inbox':
        return (
          <div className="dash-section">
            <h2>Inbox & Notifications</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {allNotifications.length === 0 ? (
                <p style={{ color: '#64748b' }}>No messages from admin yet.</p>
              ) : (
                allNotifications.map(n => (
                  <div 
                    key={`${n.notifType}-${n.id}`} 
                    style={{ padding: '1.5rem', border: '1px solid #e2e8f0', borderRadius: '12px', background: n.readByUser ? '#ffffff' : '#f0fdfa', cursor: 'pointer', transition: 'all 0.3s' }}
                    onClick={() => !n.readByUser && handleMarkAsRead(n)}
                  >
                    <div style={{ fontSize: '0.9rem', color: '#64748b', marginBottom: '0.5rem', display: 'flex', justifyContent: 'space-between' }}>
                      <span>{new Date(n.time).toLocaleString()}</span>
                      <span style={{ background: '#e2e8f0', padding: '0.2rem 0.6rem', borderRadius: '4px', fontSize: '0.8rem', fontWeight: '600', color: '#0f172a' }}>
                        {n.notifType === 'question' ? 'FAQ Question' : 'Contact Us'}
                      </span>
                    </div>
                    <div style={{ fontSize: '1.05rem', color: '#0f172a', marginBottom: '1rem', fontWeight: '500' }}>
                      <strong>Your Message:</strong> {n.notifType === 'question' ? n.question : n.message}
                    </div>
                    <div style={{ fontSize: '1rem', color: '#334155', background: n.readByUser ? '#f8fafc' : '#ffffff', padding: '1rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                      <strong>Admin Reply:</strong> {n.reply}
                    </div>
                    {!n.readByUser && (
                      <div style={{ fontSize: '0.85rem', color: '#0d9488', marginTop: '1rem', fontWeight: 'bold' }}>
                        • New Reply
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        );
      case 'dashboard':
      default:
        return (
          <>
            <div className="dash-section">
              <h2>Account Overview</h2>
              <div className="info-grid">
                <div className="info-box">
                  <span className="info-label">Full Name</span>
                  <span className="info-value">{user.name}</span>
                </div>
                <div className="info-box">
                  <span className="info-label">Email Address</span>
                  <span className="info-value">{user.email}</span>
                </div>
              </div>
            </div>

            <div className="dash-section mt-4">
              <h2>Recent Orders</h2>
              <div className="orders-list">
                {mockOrders.slice(0, 1).map(order => (
                  <div key={order.id} className="order-card">
                    <div className="order-header">
                      <span className="order-id">{order.id}</span>
                      <span className={`order-status ${order.status.toLowerCase()}`}>{order.status}</span>
                    </div>
                    <div className="order-body">
                      <p><strong>Date:</strong> {order.date}</p>
                      <p><strong>Total:</strong> <span className="order-total">{order.total}</span></p>
                    </div>
                    <button className="view-order-btn" onClick={() => setActiveTab('orders')}>View All Orders</button>
                  </div>
                ))}
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <main className="dashboard-page">
      <div className="dashboard-header">
        <div className="dashboard-container">
          <button 
            onClick={() => navigate('/')} 
            className="back-to-home-btn"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
            Back to Home
          </button>
          <h1>My Account</h1>
          <p>Welcome back, {user.name}!</p>
        </div>
      </div>

      <div className="dashboard-container dashboard-layout">
        {/* Sidebar */}
        <aside className="dashboard-sidebar">
          <div className="user-profile-card">
            <div className="avatar">{user.name.charAt(0).toUpperCase()}</div>
            <h3>{user.name}</h3>
            <p>{user.email}</p>
          </div>
          <nav className="dashboard-nav">
            <button 
              className={`dash-nav-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActiveTab('dashboard')}
            >
              Dashboard
            </button>
            <button 
              className={`dash-nav-btn ${activeTab === 'orders' ? 'active' : ''}`}
              onClick={() => setActiveTab('orders')}
            >
              My Orders
            </button>
            <button 
              className={`dash-nav-btn ${activeTab === 'details' ? 'active' : ''}`}
              onClick={() => setActiveTab('details')}
            >
              Account Details
            </button>
            <button 
              className={`dash-nav-btn ${activeTab === 'addresses' ? 'active' : ''}`}
              onClick={() => setActiveTab('addresses')}
            >
              Addresses
            </button>
            <button 
              className={`dash-nav-btn ${activeTab === 'inbox' ? 'active' : ''}`}
              onClick={() => setActiveTab('inbox')}
              style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
            >
              Inbox
              {allNotifications.filter(n => !n.readByUser).length > 0 && (
                <span style={{ background: '#ef4444', color: 'white', padding: '2px 8px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                  {allNotifications.filter(n => !n.readByUser).length}
                </span>
              )}
            </button>
            <button className="dash-nav-btn text-danger" onClick={handleLogout}>Logout</button>
          </nav>
        </aside>

        {/* Main Content */}
        <section className="dashboard-content">
          {renderContent()}
        </section>
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="order-modal-overlay" onClick={() => setSelectedOrder(null)}>
          <div className="order-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal-btn" onClick={() => setSelectedOrder(null)}>&times;</button>
            <h2>Order Details: {selectedOrder.id}</h2>

            <div className="tracking-timeline">
              {[
                { 
                  name: 'Order Placed', 
                  icon: <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg> 
                },
                { 
                  name: 'Processing', 
                  icon: <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg> 
                },
                { 
                  name: 'Shipped', 
                  icon: <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg> 
                },
                { 
                  name: 'Delivered', 
                  icon: <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg> 
                }
              ].map((step, idx) => (
                <div key={idx} className={`tracking-step ${selectedOrder.tracking >= idx + 1 ? 'completed' : ''}`}>
                  <div className="step-name">{step.name}</div>
                  <div className="step-circle">{step.icon}</div>
                </div>
              ))}
            </div>

            <div className="order-modal-body">
              {selectedOrder.image && (
                <div className="order-modal-image">
                  <img src={selectedOrder.image} alt={selectedOrder.items} />
                </div>
              )}
              <div className="order-modal-info">
                <p><strong>Items:</strong> {selectedOrder.items}</p>
                <p><strong>Date:</strong> {selectedOrder.date}</p>
                <p><strong>Total Amount:</strong> {selectedOrder.total}</p>
                <p><strong>Status:</strong> <span className={`order-status ${selectedOrder.status.toLowerCase()}`}>{selectedOrder.status}</span></p>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default Dashboard;
