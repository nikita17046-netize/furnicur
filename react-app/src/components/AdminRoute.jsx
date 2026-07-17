import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAdmin } from '../context/AdminContext';

const AdminRoute = ({ children }) => {
  const { adminUser, isValidAdminSession } = useAdmin();

  if (!isValidAdminSession(adminUser)) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
};

export default AdminRoute;
