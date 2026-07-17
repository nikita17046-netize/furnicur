import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAdmin } from '../../context/AdminContext';
import { ADMIN_EMAIL } from '../../config/admin';
import '../admin/admin.css';

const AdminLogin = () => {
  const { adminLogin } = useAdmin();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (location.state?.email) {
      setEmail(location.state.email);
    }
    if (location.state?.message) {
      setNotice(location.state.message);
    }
  }, [location.state]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await adminLogin(email, password);
      navigate('/admin');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <div className="admin-login-logo">
          <div className="admin-login-logo-icon">🏛️</div>
          <div className="admin-login-logo-text">
            Rannade Buildmart
            <span>Admin Portal</span>
          </div>
        </div>

        <h1 className="admin-login-title">Welcome back</h1>
        <p className="admin-login-sub">
          Authorized admin access only. Regular user accounts cannot open this panel.
        </p>

        {notice && <div className="admin-login-notice">ℹ️ {notice}</div>}
        {error && <div className="admin-login-error">⚠️ {error}</div>}

        <form onSubmit={handleSubmit} className="admin-form">
          <div className="admin-form-group">
            <label className="admin-form-label">Admin Email ID</label>
            <input
              type="text"
              className="admin-form-input"
              placeholder={ADMIN_EMAIL}
              value={email}
              onChange={e => setEmail(e.target.value)}
              autoComplete="username"
              required
            />
          </div>
          <div className="admin-form-group">
            <label className="admin-form-label">Password</label>
            <input
              type="password"
              className="admin-form-input"
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </div>
          <button
            type="submit"
            className="admin-btn admin-btn--gold"
            disabled={loading}
            style={{ padding: '0.9rem', justifyContent: 'center', marginTop: '0.5rem', fontSize: '0.9rem' }}
          >
            {loading ? '🔄 Signing in...' : '🔐 Sign in to Admin Panel'}
          </button>
        </form>

        <p className="admin-login-back">
          <Link to="/login">← User login par wapas jao</Link>
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;
