import axios from 'axios';
import { useAuthStore } from '../state/useAuthStore';
import type { TokenDTO } from '../dtos/auth.dto';

export const api = axios.create({
  // baseURL: 'http://localhost:8080/api',
  baseURL: ' https://zack-submammary-jacquiline.ngrok-free.dev/api',
  headers: {
    'Content-Type': 'application/json',
    'ngrok-skip-browser-warning': 'true',
  },
});

// 1. Request Interceptor: Attach Bearer Token automatically
api.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 2. Response Interceptor: Handle Token Expiration & Refresh
// 2. Response Interceptor: Handle Token Expiration & Refresh safely
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const requestUrl = originalRequest.url || '';

    // GUARD 1: Ignore login, register, and refresh endpoints
    if (
      requestUrl.includes('/auth/login') || 
      requestUrl.includes('/auth/register') || 
      requestUrl.includes('/auth/refresh')
    ) {
      return Promise.reject(error);
    }

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      // Optional bonus: You can inspect error.response.data.message 
      // if your backend passes custom error descriptions here!

      try {
        const refreshToken = useAuthStore.getState().refreshToken;
        if (!refreshToken) {
          throw new Error('No refresh token available');
        }

        const res = await axios.post<TokenDTO>('http://localhost:8080/api/auth/refresh', {
          refreshToken: refreshToken,
        });

        const newTokens = res.data;
        
        useAuthStore.getState().setAuth(
          newTokens, 
          useAuthStore.getState().user!
        );

        originalRequest.headers.Authorization = `Bearer ${newTokens.accessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        useAuthStore.getState().logout();
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);