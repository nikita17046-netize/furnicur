import React, { createContext, useState } from 'react';
import { isAdminEmail } from '../config/admin';
import { notifyStoreUpdate } from '../utils/dataStore';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // ===== State - ALL at top =====
  const [user, setUser] = useState(() => {
    try {
      if (localStorage.getItem('rannade_user')) localStorage.removeItem('rannade_user');
      const saved = sessionStorage.getItem('rannade_user');
      return saved ? JSON.parse(saved) : null;
    } catch { return null; }
  });
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [loginModalMessage, setLoginModalMessage] = useState('');
  const [isToastVisible, setIsToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // ===== Auth Functions =====
  const register = (name, email, phone, password) => {
    return new Promise((resolve, reject) => {
      if (isAdminEmail(email)) {
        reject(new Error('This email is reserved for admin access only.'));
        return;
      }
      const existingUsers = JSON.parse(localStorage.getItem('rannade_accounts') || '[]');
      if (existingUsers.find(u => u.email === email)) {
        reject(new Error('An account with this email already exists.'));
        return;
      }
      const newUser = { id: Date.now(), name, email, phone, password };
      localStorage.setItem('rannade_accounts', JSON.stringify([...existingUsers, newUser]));
      notifyStoreUpdate();
      resolve(newUser);
    });
  };

  const login = (email, password) => {
    return new Promise((resolve, reject) => {
      if (isAdminEmail(email)) {
        reject(new Error('Admin accounts must sign in through the Admin Portal (/admin/login).'));
        return;
      }
      const existingUsers = JSON.parse(localStorage.getItem('rannade_accounts') || '[]');
      const matchedUser = existingUsers.find(u => u.email === email && u.password === password);
      if (matchedUser) {
        const sessionUser = {
          id: matchedUser.id,
          name: matchedUser.name,
          email: matchedUser.email,
          phone: matchedUser.phone,
          address: matchedUser.address,
        };
        setUser(sessionUser);
        sessionStorage.setItem('rannade_user', JSON.stringify(sessionUser));
        resolve(sessionUser);
      } else {
        reject(new Error('Invalid email or password. Please try again.'));
      }
    });
  };

  const updateUser = (updatedData) => {
    return new Promise((resolve, reject) => {
      const existingUsers = JSON.parse(localStorage.getItem('rannade_accounts') || '[]');
      const userIndex = existingUsers.findIndex(u => u.id === user.id);
      if (userIndex !== -1) {
        existingUsers[userIndex] = { ...existingUsers[userIndex], ...updatedData };
        localStorage.setItem('rannade_accounts', JSON.stringify(existingUsers));
        const sessionUser = {
          id: existingUsers[userIndex].id,
          name: existingUsers[userIndex].name,
          email: existingUsers[userIndex].email,
          phone: existingUsers[userIndex].phone,
          address: existingUsers[userIndex].address,
        };
        setUser(sessionUser);
        sessionStorage.setItem('rannade_user', JSON.stringify(sessionUser));
        resolve(sessionUser);
      } else {
        reject(new Error('User not found'));
      }
    });
  };

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem('rannade_user');
  };

  // ===== Modal Functions =====
  const openLoginModal = (message = '') => {
    setLoginModalMessage(message);
    setIsLoginModalOpen(true);
  };

  const closeLoginModal = () => {
    setIsLoginModalOpen(false);
    setLoginModalMessage('');
  };

  // ===== Toast Functions =====
  const showLoginToast = (message = 'Please log in to continue.') => {
    setToastMessage(message);
    setIsToastVisible(true);
    setTimeout(() => setIsToastVisible(false), 4000);
  };

  const closeToast = () => setIsToastVisible(false);

  return (
    <AuthContext.Provider value={{
      user, register, login, logout, updateUser,
      isLoginModalOpen, openLoginModal, closeLoginModal, loginModalMessage,
      isToastVisible, toastMessage, showLoginToast, closeToast,
    }}>
      {children}
    </AuthContext.Provider>
  );
};
