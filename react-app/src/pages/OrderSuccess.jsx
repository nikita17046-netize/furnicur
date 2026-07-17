import React, { useState, useContext } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { addReview } from '../utils/dataStore';

const OrderSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewData, setReviewData] = useState({ rating: 5, comment: '' });

  const orderId = location.state?.orderId || 'ORD-' + Math.floor(100000 + Math.random() * 900000);

  // If somehow a user lands here without being logged in
  if (!user) {
    navigate('/');
    return null;
  }

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setShowReviewModal(true);
    }, 7000); // Show popup automatically after 7 seconds
    return () => clearTimeout(timer);
  }, []);

  const handleContinueShoppingClick = (e) => {
    e.preventDefault();
    // Show the rating popup when they try to leave
    setShowReviewModal(true);
  };

  const finishAndLeave = () => {
    setShowReviewModal(false);
    navigate('/'); // Continue Shopping destination
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    addReview({
      userId: user.id,
      customer: user.name,
      rating: Number(reviewData.rating),
      comment: reviewData.comment
    });
    finishAndLeave();
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#f8f9fa',
      backgroundImage: 'radial-gradient(circle at top center, #ffffff 0%, #f1f3f5 100%)',
      fontFamily: "'Inter', sans-serif",
      padding: '2rem'
    }}>
      
      <div style={{
        background: '#ffffff',
        border: '1px solid #eaeaea',
        borderRadius: '30px',
        padding: '5rem 4rem',
        maxWidth: '700px',
        width: '100%',
        textAlign: 'center',
        color: '#111',
        boxShadow: '0 25px 60px rgba(0,0,0,0.05)',
        animation: 'slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1)'
      }}>
        <div style={{
          width: '110px',
          height: '110px',
          margin: '0 auto 2.5rem',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 12px 35px rgba(16, 185, 129, 0.25)',
          animation: 'scaleIn 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
        }}>
          <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ animation: 'drawCheck 0.5s ease 0.6s forwards', strokeDasharray: '50', strokeDashoffset: '50' }}>
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>

        <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '1rem', letterSpacing: '-1px', color: '#111' }}>Payment Successful!</h1>
        <p style={{ fontSize: '1.15rem', color: '#666', marginBottom: '3rem', lineHeight: '1.6' }}>
          Thank you for choosing RANNADE. Your premium order is now being processed and will be shipped soon.
        </p>

        <div style={{
          background: '#f8f9fa',
          borderRadius: '16px',
          padding: '2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '3.5rem',
          border: '1px dashed #ddd'
        }}>
          <div style={{ textAlign: 'left' }}>
            <span style={{ display: 'block', color: '#888', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>Order Number</span>
            <span style={{ display: 'block', fontSize: '1.4rem', fontWeight: 700, color: '#111' }}>{orderId}</span>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span style={{ display: 'block', color: '#888', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>Status</span>
            <span style={{ display: 'inline-block', padding: '0.4rem 1rem', background: '#e6f4ea', color: '#1e7e34', borderRadius: '20px', fontSize: '0.95rem', fontWeight: 700 }}>Confirmed</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
          <Link to="/dashboard" style={{
            flex: 1,
            padding: '1.2rem 2rem',
            borderRadius: '12px',
            background: '#ffffff',
            color: '#111',
            fontWeight: 700,
            textDecoration: 'none',
            fontSize: '1.1rem',
            transition: 'transform 0.2s',
            border: '2px solid #ddd'
          }} onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'} onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
            Track Order
          </Link>
          <button onClick={handleContinueShoppingClick} style={{
            flex: 1,
            padding: '1.2rem 2rem',
            borderRadius: '12px',
            background: '#111',
            color: '#fff',
            fontWeight: 700,
            textDecoration: 'none',
            fontSize: '1.1rem',
            border: 'none',
            transition: 'all 0.2s',
            cursor: 'pointer',
            boxShadow: '0 8px 20px rgba(0,0,0,0.15)'
          }} onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 25px rgba(0,0,0,0.2)'; }} onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.15)'; }}>
            Continue Shopping
          </button>
        </div>
      </div>

      {/* CSS Animations */}
      <style>
        {`
          @keyframes drawCheck {
            to { stroke-dashoffset: 0; }
          }
          @keyframes scaleIn {
            0% { transform: scale(0); opacity: 0; }
            100% { transform: scale(1); opacity: 1; }
          }
          @keyframes slideUp {
            0% { transform: translateY(40px); opacity: 0; }
            100% { transform: translateY(0); opacity: 1; }
          }
          @keyframes fadeInModal {
            0% { opacity: 0; backdrop-filter: blur(0px); }
            100% { opacity: 1; backdrop-filter: blur(8px); }
          }
          @keyframes popIn {
            0% { transform: scale(0.85) translateY(20px); opacity: 0; }
            100% { transform: scale(1) translateY(0); opacity: 1; }
          }
          .star-select {
            appearance: none;
            background-image: url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23111111%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E");
            background-repeat: no-repeat;
            background-position: right 1rem top 50%;
            background-size: 0.65rem auto;
          }
        `}
      </style>

      {/* Review Modal Popup */}
      {showReviewModal && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          animation: 'fadeInModal 0.5s forwards'
        }}>
          <div style={{
            background: '#ffffff',
            width: '90%',
            maxWidth: '450px',
            borderRadius: '24px',
            padding: '3rem 2.5rem',
            position: 'relative',
            boxShadow: '0 30px 80px rgba(0,0,0,0.2)',
            animation: 'popIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
            color: '#111',
            border: '1px solid #eaeaea'
          }}>
            
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <div style={{ fontSize: '3.5rem', marginBottom: '0.5rem' }}>✨</div>
              <h3 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#111', letterSpacing: '-0.5px' }}>How was your experience?</h3>
              <p style={{ color: '#666', fontSize: '1.05rem', marginTop: '0.5rem' }}>Your feedback helps us deliver perfection.</p>
            </div>
            
            <form onSubmit={handleReviewSubmit}>
              <div style={{ marginBottom: '1.8rem' }}>
                <label style={{ display: 'block', marginBottom: '0.8rem', fontWeight: 700, color: '#333', fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Rating</label>
                <select 
                  className="star-select"
                  value={reviewData.rating} 
                  onChange={(e) => setReviewData({...reviewData, rating: e.target.value})} 
                  style={{ width: '100%', padding: '1.2rem 1.5rem', borderRadius: '12px', border: '2px solid #eaeaea', fontSize: '1.1rem', background: '#fafafa', outline: 'none', transition: 'all 0.3s', cursor: 'pointer' }}
                  onFocus={(e) => { e.target.style.borderColor = '#111'; e.target.style.background = '#fff'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#eaeaea'; e.target.style.background = '#fafafa'; }}
                >
                  <option value="5">⭐⭐⭐⭐⭐ (5/5) - Excellent</option>
                  <option value="4">⭐⭐⭐⭐ (4/5) - Very Good</option>
                  <option value="3">⭐⭐⭐ (3/5) - Good</option>
                  <option value="2">⭐⭐ (2/5) - Fair</option>
                  <option value="1">⭐ (1/5) - Poor</option>
                </select>
              </div>
              <div style={{ marginBottom: '2.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.8rem', fontWeight: 700, color: '#333', fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Feedback</label>
                <textarea 
                  required 
                  value={reviewData.comment} 
                  onChange={(e) => setReviewData({...reviewData, comment: e.target.value})}
                  placeholder="Tell us what you loved..." 
                  style={{ width: '100%', padding: '1.2rem 1.5rem', borderRadius: '12px', border: '2px solid #eaeaea', minHeight: '120px', resize: 'vertical', fontSize: '1.05rem', fontFamily: 'inherit', background: '#fafafa', outline: 'none', transition: 'all 0.3s' }}
                  onFocus={(e) => { e.target.style.borderColor = '#111'; e.target.style.background = '#fff'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#eaeaea'; e.target.style.background = '#fafafa'; }}
                ></textarea>
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button type="button" onClick={finishAndLeave} style={{ flex: 1, padding: '1.1rem', borderRadius: '12px', fontSize: '1.05rem', background: '#fff', color: '#111', border: '2px solid #eaeaea', cursor: 'pointer', fontWeight: 700, transition: 'all 0.2s' }} onMouseOver={(e) => { e.target.style.background = '#f8f9fa'; e.target.style.borderColor = '#ddd'; }} onMouseOut={(e) => { e.target.style.background = '#fff'; e.target.style.borderColor = '#eaeaea'; }}>Skip</button>
                <button type="submit" style={{ flex: 2, padding: '1.1rem', borderRadius: '12px', fontSize: '1.05rem', background: '#111', color: '#fff', cursor: 'pointer', border: 'none', fontWeight: 700, transition: 'all 0.2s', boxShadow: '0 8px 15px rgba(0,0,0,0.1)' }} onMouseOver={(e) => { e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = '0 12px 20px rgba(0,0,0,0.15)'; }} onMouseOut={(e) => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = '0 8px 15px rgba(0,0,0,0.1)'; }}>Submit & Continue</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderSuccess;
