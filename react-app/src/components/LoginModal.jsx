import React, { useState, useContext } from 'react';
import { createPortal } from 'react-dom';
import { AuthContext } from '../context/AuthContext';
import './LoginModal.css';

const LoginModal = () => {
  const { isLoginModalOpen, closeLoginModal, login, register, loginModalMessage } = useContext(AuthContext);
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isLoginModalOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isRegister) {
        await register(name, email, phone, password);
        await login(email, password);
      } else {
        await login(email, password);
      }
      setEmail('');
      setPassword('');
      setName('');
      setPhone('');
      closeLoginModal();
    } catch (err) {
      setError(err.message || 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setIsRegister(!isRegister);
    setError('');
  };

  return createPortal(
    <div
      className="login-modal-overlay"
      onClick={(e) => { if (e.target === e.currentTarget) closeLoginModal(); }}
    >
      <div className="login-modal-content">
        <button className="login-modal-close" onClick={closeLoginModal} aria-label="Close">
          &#10005;
        </button>

        <div className="login-modal-header">
          <h2>{isRegister ? 'Create Account' : (loginModalMessage ? 'Login Required' : 'Welcome Back')}</h2>
          <p>{loginModalMessage || (isRegister ? 'Sign up to save your watchlist and manage orders' : 'Log in to access your premium account features')}</p>
        </div>

        {error && <div className="login-modal-error">{error}</div>}

        <form onSubmit={handleSubmit} className="login-modal-form">
          {isRegister && (
            <>
              <div className="login-modal-field">
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="login-modal-field">
                <label>Phone Number</label>
                <input
                  type="tel"
                  placeholder="Enter phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>
            </>
          )}

          <div className="login-modal-field">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="login-modal-field">
            <label>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-modal-submit" disabled={loading}>
            {loading ? 'Processing...' : isRegister ? 'Register & Sign In' : 'Sign In'}
          </button>
        </form>

        <div className="login-modal-switch">
          <span>{isRegister ? 'Already have an account?' : "Don't have an account?"}</span>
          <button onClick={toggleMode} className="switch-link-btn">
            {isRegister ? 'Log In' : 'Register Now'}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default LoginModal;
