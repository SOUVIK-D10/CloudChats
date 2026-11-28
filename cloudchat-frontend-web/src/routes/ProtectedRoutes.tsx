import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../state/useAuthStore';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated, token } = useAuthStore();
  const location = useLocation();

  // Check if user has a valid authentication state or token
  const hasAccess = isAuthenticated || Boolean(token);

  if (!hasAccess) {
    // Redirect to /auth, keeping track of the page they were trying to access
    return <Navigate to="/auth" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;