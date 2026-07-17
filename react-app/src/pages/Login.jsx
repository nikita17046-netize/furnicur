import React, { useState, useEffect, useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { isAdminEmail } from '../config/admin';
import './Login.css';

const Login = () => {
  const [activeTab, setActiveTab] = useState('login');
  const [curSlide, setCurSlide] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [noticeMsg, setNoticeMsg] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const { login, register } = useContext(AuthContext);

  const completeLoginRedirect = () => {
    const redirectTo = location.state?.from || '/dashboard';
    navigate(redirectTo, {
      replace: true,
      state: {
        pendingCart: location.state?.pendingCart,
        message: location.state?.message,
      },
    });
  };

  useEffect(() => {
    if (location.state?.message) {
      setNoticeMsg(location.state.message);
    }
  }, [location.state]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurSlide((prev) => (prev + 1) % 4);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    
    const email = e.target.loginEmail.value;
    const password = e.target.loginPassword.value;
    
    if(!email || !password) {
      setErrorMsg("Please fill in all fields.");
      return;
    }

    if (isAdminEmail(email)) {
      navigate('/admin/login', {
        state: {
          email,
          message: 'Ye admin account hai. Admin Portal par sign in karein.',
        },
      });
      return;
    }
    
    try {
      await login(email, password);
      completeLoginRedirect();
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    
    const name = e.target.regName.value;
    const email = e.target.regEmail.value;
    const phone = e.target.regPhone.value;
    const password = e.target.regPassword.value;
    
    if(!name || !email || !phone || !password) {
      setErrorMsg("Please fill in all fields.");
      return;
    }

    if (isAdminEmail(email)) {
      navigate('/admin/login', {
        state: {
          email,
          message: 'Admin email sirf Admin Portal par use ho sakti hai.',
        },
      });
      return;
    }
    
    if(password.length < 6) {
      setErrorMsg("Password must be at least 6 characters.");
      return;
    }
    
    try {
      await register(name, email, phone, password);
      setSuccessMsg("Account created successfully! Please login.");
      e.target.reset();
      setTimeout(() => {
        setSuccessMsg('');
        setActiveTab('login');
      }, 2000);
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  return (
    <div className="login-page">
      {/* Left Image Panel */}
      <div className="login-image">
        {[0, 1, 2, 3].map(i => (
          <div key={i} className={`img-slide ${curSlide === i ? 'active' : ''}`}></div>
        ))}
        <div className="img-overlay"></div>
        <div className="img-text">
          <div className="brand">RANNADE BUILDMART</div>
          <h2>Transform Your<br />Living Space</h2>
          <p>Premium building materials for every dream home.</p>
        </div>
        <div className="img-dots" id="imgDots">
          {[0, 1, 2, 3].map(i => (
            <div key={i} className={`img-dot ${curSlide === i ? 'active' : ''}`} onClick={() => setCurSlide(i)}></div>
          ))}
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="login-form-wrap">
        <Link to="/" className="back-link">&#8592; Back to Home</Link>

        <div className="form-header">
          <div className="logo-box">RANNADE</div>
          <h1>{activeTab === 'login' ? 'Welcome Back' : 'Create Account'}</h1>
          <p>{activeTab === 'login' ? 'Sign in to your account to continue' : 'Join us for premium building materials'}</p>
        </div>

        {noticeMsg && (
          <div className="login-alert login-alert--notice" role="status">
            <span className="login-alert__icon">ℹ️</span>
            <span className="login-alert__text">{noticeMsg}</span>
          </div>
        )}

        {/* LOGIN PANEL */}
        {activeTab === 'login' && (
          <div className="form-panel active" id="loginPanel">
            <form id="loginForm" noValidate onSubmit={handleLoginSubmit}>
              <div className="field">
                <label>Email Address</label>
                <input type="email" id="loginEmail" placeholder="you@example.com" autoComplete="email" required />
              </div>
              <div className="field">
                <label>Password</label>
                <input type="password" id="loginPassword" placeholder="Enter your password" autoComplete="current-password" required />
              </div>
              <div className="field-row">
                <label className="check-label">
                  <input type="checkbox" id="rememberMe" /> Remember me
                </label>
                <a href="#" className="forgot-link">Forgot password?</a>
              </div>
              {errorMsg && (
                <div className="login-alert login-alert--error" role="alert">
                  <span className="login-alert__icon">⚠️</span>
                  <span className="login-alert__text">{errorMsg}</span>
                </div>
              )}
              {successMsg && (
                <div className="login-alert login-alert--success" role="status">
                  <span className="login-alert__icon">✓</span>
                  <span className="login-alert__text">{successMsg}</span>
                </div>
              )}
              <button type="submit" className="submit-btn" id="loginBtn">
                SIGN IN &#8594;
              </button>
            </form>

            <div className="divider">or continue with</div>
            <div className="social-btns">
              <button className="social-btn">&#127822; Google</button>
              <button className="social-btn">&#128231; Email OTP</button>
            </div>

            <p className="form-note">Don't have an account? <a href="#" onClick={(e) => { e.preventDefault(); setErrorMsg(''); setSuccessMsg(''); setActiveTab('register'); }}>Register here</a></p>
            <p className="form-note admin-portal-link">
              Admin ho? <Link to="/admin/login">Admin Portal par login karein →</Link>
            </p>
          </div>
        )}

        {/* REGISTER PANEL */}
        {activeTab === 'register' && (
          <div className="form-panel active" id="registerPanel">
            <form id="registerForm" noValidate onSubmit={handleRegisterSubmit}>
              <div className="field">
                <label>Full Name</label>
                <input type="text" id="regName" placeholder="Your full name" autoComplete="name" required />
              </div>
              <div className="field">
                <label>Email Address</label>
                <input type="email" id="regEmail" placeholder="you@example.com" autoComplete="email" required />
              </div>
              <div className="field">
                <label>Phone Number</label>
                <input type="tel" id="regPhone" placeholder="+91 98765 43210" required />
              </div>
              <div className="field">
                <label>Password</label>
                <input type="password" id="regPassword" placeholder="Min. 6 characters" required />
              </div>
              {errorMsg && (
                <div className="login-alert login-alert--error" role="alert">
                  <span className="login-alert__icon">⚠️</span>
                  <span className="login-alert__text">{errorMsg}</span>
                </div>
              )}
              <button type="submit" className="submit-btn" id="registerBtn">
                CREATE ACCOUNT &#8594;
              </button>
            </form>
            <p className="form-note">Already have an account? <a href="#" onClick={(e) => { e.preventDefault(); setErrorMsg(''); setSuccessMsg(''); setActiveTab('login'); }}>Sign in</a></p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;
