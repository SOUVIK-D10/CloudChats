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

export async function refreshAccessToken(): Promise<TokenDTO> {
  // Inside refreshAccessToken() or right after setAuth(...)
  console.log('Access token in memory1:', useAuthStore.getState().token);
  if (!refreshPromise) {
    refreshPromise = axios
      .post<TokenDTO>(
        `${API_BASE_URL}/api/auth/refresh`,
        {},
        {
          withCredentials: true,
          headers: {
            ...(isDev && { 'ngrok-skip-browser-warning': 'true' }),
          },
        }
      )
      .then((res) => res.data)
      .finally(() => {
        refreshPromise = null;
      });
  }
  // Inside refreshAccessToken() or right after setAuth(...)
  console.log('Access token in memory2:', useAuthStore.getState().token);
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
        // Inside refreshAccessToken() or right after setAuth(...)
        console.log('Access token in memory3:', useAuthStore.getState().token);
        const currentUser = useAuthStore.getState().user;
        // if (!currentUser) {
        //   throw new Error('Missing user');
        // }

        useAuthStore.getState().setAuth(newTokens, currentUser);
        // Inside refreshAccessToken() or right after setAuth(...)
        console.log('Access token in memory4:', useAuthStore.getState().token);

        originalRequest.headers = originalRequest.headers ?? {};
        originalRequest.headers.Authorization = `Bearer ${newTokens.accessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        useAuthStore.getState().logout();
        if (window.location.pathname !== '/auth') {
          window.location.href = '/auth';
        }
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);