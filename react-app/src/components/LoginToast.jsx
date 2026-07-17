import React, { useContext } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const LoginToast = () => {
  const navigate = useNavigate();
  const { isToastVisible, toastMessage, closeToast } = useContext(AuthContext);

  if (!isToastVisible) return null;

  return createPortal(
    <div className={`login-toast ${isToastVisible ? 'show' : ''}`}>
      <div className="login-toast__icon">🔐</div>
      <div className="login-toast__text">
        <strong>Login Required</strong>
        <span>{toastMessage}</span>
      </div>
      <button
        className="login-toast__btn"
        onClick={() => {
          closeToast();
          navigate('/login', { state: { message: toastMessage } });
        }}
      >
        Login
      </button>
    </div>,
    document.body
  );
};

export default LoginToast;
