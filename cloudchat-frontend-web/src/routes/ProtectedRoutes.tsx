import React, { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../state/useAuthStore';
import { refreshAccessToken } from '../hooks/api';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const token = useAuthStore((s) => s.token);
  const user = useAuthStore((s) => s.user);
  const username = useAuthStore((s) => s.username);
  const setAuth = useAuthStore((s) => s.setAuth);
  const logout = useAuthStore((s) => s.logout);

  const location = useLocation();
  const [hydrated, setHydrated] = useState(() => useAuthStore.persist.hasHydrated());
  const [checkingSession, setCheckingSession] = useState(false);

  useEffect(() => {
    if (useAuthStore.persist.hasHydrated()) {
      setHydrated(true);
      return;
    }
    const unsub = useAuthStore.persist.onFinishHydration(() => {
      setHydrated(true);
    });
    return unsub;
  }, []);

  useEffect(() => {
    if (!hydrated) return;

    const hasAccess = isAuthenticated || Boolean(token);
    if (hasAccess) return;

    // If we have a persisted user/username but no in-memory token yet, try silent refresh once
    if (!user && !username) return;

    let active = true;
    setCheckingSession(true);

    refreshAccessToken()
      .then((tokens) => {
        if (!active) return;
        if (tokens?.accessToken) {
          setAuth(tokens, useAuthStore.getState().user);
        } else {
          logout();
        }
      })
      .catch(() => {
        if (!active) return;
        logout();
      })
      .finally(() => {
        if (active) setCheckingSession(false);
      });

    return () => {
      active = false;
    };
  }, [hydrated, isAuthenticated, token, user, username, setAuth, logout]);

  if (!hydrated || checkingSession) {
    return null; // or a lightweight loading indicator
  }

  const hasAccess = isAuthenticated || Boolean(token);
  if (!hasAccess) {
    return <Navigate to="/auth" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;