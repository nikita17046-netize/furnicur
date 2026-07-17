import React, { createContext, useState, useContext } from 'react';
import { ADMIN_EMAIL, ADMIN_PASSWORD, isValidAdminSession } from '../config/admin';

export const AdminContext = createContext();

export const AdminProvider = ({ children }) => {
  const [adminUser, setAdminUser] = useState(() => {
    try {
      const saved = localStorage.getItem('rannade_admin');
      const parsed = saved ? JSON.parse(saved) : null;
      return isValidAdminSession(parsed) ? parsed : null;
    } catch {
      return null;
    }
  });

  const adminLogin = (email, password) => {
    return new Promise((resolve, reject) => {
      const normalizedEmail = email.trim().toLowerCase();
      const normalizedPassword = password.trim();

      if (
        normalizedEmail === ADMIN_EMAIL.toLowerCase() &&
        normalizedPassword === ADMIN_PASSWORD
      ) {
        const admin = {
          email: ADMIN_EMAIL,
          name: 'Admin',
          role: 'superadmin',
        };
        setAdminUser(admin);
        localStorage.setItem('rannade_admin', JSON.stringify(admin));
        resolve(admin);
      } else {
        reject(new Error('Invalid admin email or password. Access denied.'));
      }
    });
  };

  const adminLogout = () => {
    setAdminUser(null);
    localStorage.removeItem('rannade_admin');
  };

  return (
    <AdminContext.Provider value={{ adminUser, adminLogin, adminLogout, isValidAdminSession }}>
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => useContext(AdminContext);
