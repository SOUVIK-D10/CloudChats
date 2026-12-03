import axios from 'axios';
import { useAuthStore } from '../state/useAuthStore';
import type { TokenDTO } from '../dtos/auth.dto';
import { API_BASE_URL } from '../config';
import { isDev } from '../config';


export const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
    ...(isDev && { 'ngrok-skip-browser-warning': 'true' }),
  },
});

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

let refreshPromise: Promise<TokenDTO> | null = null;

async function refreshAccessToken(): Promise<TokenDTO> {
  if (!refreshPromise) {
    refreshPromise = axios
      .post<TokenDTO>(
        `${API_BASE_URL}/api/auth/refresh`,
        {},
        { withCredentials: true }
      )
      .then((res) => res.data)
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
}

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (!originalRequest) {
      return Promise.reject(error);
    }
    const requestUrl = originalRequest.url || '';

    if (
      requestUrl.endsWith('/auth/login') ||
      requestUrl.endsWith('/auth/register') ||
      requestUrl.endsWith('/auth/refresh')
    ) {
      return Promise.reject(error);
    }

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const newTokens = await refreshAccessToken();
        const currentUser = useAuthStore.getState().user;
        if (!currentUser) {
          throw new Error('Missing user');
        }

        useAuthStore.getState().setAuth(newTokens, currentUser);

        originalRequest.headers = originalRequest.headers ?? {};
        originalRequest.headers.Authorization = `Bearer ${newTokens.accessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        useAuthStore.getState().logout();
        if (window.location.pathname !== '/login') {
          window.location.href = '/login';
        }
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);