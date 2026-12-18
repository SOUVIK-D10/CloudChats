import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { TokenDTO } from '../dtos/auth.dto';

export interface AuthUser {
    email: string;
    username?: string;
}

interface AuthState {
    token: string | null;
    username: string | null;
    isAuthenticated: boolean;
    user: AuthUser | null;
    setAuth: (tokens: TokenDTO, user?: AuthUser | null) => void;
    setAccessToken: (accessToken: string, username?: string) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set, get) => ({
            token: null,
            username: null,
            isAuthenticated: false,
            user: null,

            setAuth: (tokens, user) => {
                const resolvedUsername = tokens.username ?? user?.username ?? get().username ?? null;
                const resolvedUser = user ?? (get().user ? { ...get().user!, username: resolvedUsername ?? get().user!.username } : null);

                set({
                    token: tokens.accessToken,
                    username: resolvedUsername,
                    isAuthenticated: Boolean(tokens.accessToken),
                    user: resolvedUser,
                });
            },

            setAccessToken: (accessToken, username) => {
                const currentUser = get().user;
                const resolvedUsername = username ?? currentUser?.username ?? get().username ?? null;

                set({
                    token: accessToken,
                    username: resolvedUsername,
                    isAuthenticated: Boolean(accessToken),
                    user: currentUser
                        ? { ...currentUser, username: resolvedUsername ?? currentUser.username }
                        : currentUser,
                });
            },

            logout: () =>
                set({
                    token: null,
                    username: null,
                    user: null,
                    isAuthenticated: false,
                }),
                
        }),
        {
            name: 'cloudchat-auth-storage',
            partialize: (state) => ({
                user: state.user,
                username: state.username,
            }),
        }
    )
);