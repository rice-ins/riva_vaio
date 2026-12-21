export const ENV = process.env.REACT_APP_ENV;
// Địa chỉ backend: REACT_APP_API_URL, hoặc BACKEND_URL trên Vercel (xem
// config-overrides.js). Bỏ dấu / cuối để không thành "...//api/v1".
export const API_URL = (process.env.REACT_APP_API_URL || '').replace(
  /\/+$/,
  '',
);
export const VERSION = '1.0.0';
