export const ADMIN_EMAIL = 'admin@123';
export const ADMIN_PASSWORD = '121212';

export const isAdminEmail = (email = '') =>
  email.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase();

export const isValidAdminSession = (adminUser) =>
  adminUser?.role === 'superadmin' &&
  adminUser?.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase();
