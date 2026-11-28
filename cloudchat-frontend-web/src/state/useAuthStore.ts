import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { TokenDTO } from '../dtos/auth.dto';

interface AuthState {
    token: string | null;
    refreshToken: string | null;
    username: string | null;
    isAuthenticated: boolean
    user: { email: string; username?: string } | null;
    setAuth: (tokens: TokenDTO, user: { email: string; username?: string }) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            token: null,
            refreshToken: null,
            username: null,
            user: null,
            isAuthenticated: false,
            setAuth: (tokens, user) => set({
                token: tokens.accessToken,
                refreshToken: tokens.refreshToken,
                username: tokens.username,
                isAuthenticated: true,
                user
            }),
            logout: () => set({ token: null, refreshToken: null, username: null, user: null, isAuthenticated: false }),
        }),
        {
            name: 'cloudchat-auth-storage',
        }
    )
);