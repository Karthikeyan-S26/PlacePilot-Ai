import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000, // 10 seconds request timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

// Auto-inject JWT access token into every outbound request
api.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const isAdminRoute = window.location.pathname.startsWith('/admin');
      const token = isAdminRoute
        ? localStorage.getItem('placepilot_admin_token')
        : localStorage.getItem('placepilot_token');
        
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Intercept 401 errors and handle redirects or token rotations + implement retry logic
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    // 1. Enforce simple retry logic on network/timeout errors (max 2 retries)
    if (!error.response && originalRequest && !originalRequest._retryCount) {
      originalRequest._retryCount = 0;
    }
    
    if (!error.response && originalRequest && originalRequest._retryCount < 2) {
      originalRequest._retryCount += 1;
      console.warn(`[API Client] Network error. Retrying request (${originalRequest._retryCount}/2)...`);
      return new Promise((resolve) => {
        setTimeout(() => resolve(api(originalRequest)), 1000);
      });
    }

    // 2. Check if error is due to expired or unauthorized token (401)
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      if (typeof window !== 'undefined') {
        const isAdminRoute = window.location.pathname.startsWith('/admin');
        console.warn(`[API Client] Unauthorized. Clearing credentials and redirecting to login.`);
        
        if (isAdminRoute) {
          localStorage.removeItem('placepilot_admin_token');
          localStorage.removeItem('placepilot_admin_user');
          if (window.location.pathname !== '/admin/login') {
            window.location.href = `/admin/login?expired=true`;
          }
        } else {
          localStorage.removeItem('placepilot_token');
          localStorage.removeItem('placepilot_user');
          if (window.location.pathname.startsWith('/dashboard') || window.location.pathname.startsWith('/onboarding')) {
            window.location.href = `/login?expired=true`;
          }
        }
      }
    }
    
    return Promise.reject(error);
  }
);

/**
 * Extracts a descriptive message from an Axios error, accounting for standard API formats.
 */
export const extractErrorMessage = (error: any): string => {
  if (error.response?.data?.error) {
    return error.response.data.error;
  }
  if (error.response?.data?.message) {
    return error.response.data.message;
  }
  return error.message || 'An unexpected networking failure occurred.';
};
