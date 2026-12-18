
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './routes/ProtectedRoutes';
import { refreshAccessToken} from './hooks/api' ;
import {useAuthStore} from './state/useAuthStore';
import { useEffect, useState } from 'react';

const App:React.FC = () => {
  const [authChecked, setAuthChecked] = useState(false);
  const setAuth = useAuthStore((e)=>e.setAuth);
  const logout = useAuthStore((e)=>e.logout);

useEffect(() => {
  let active = true;

  const runRestore = async () => {
    const { user, username } = useAuthStore.getState();

    // No persisted user/username means no prior session to restore—skip /api/auth/refresh
    if (!user && !username) {
      if (active) setAuthChecked(true);
      return;
    }

    try {
      const tokens = await refreshAccessToken();
      if (!active) return;

      const currentUser = useAuthStore.getState().user;
      if (tokens?.accessToken) {
        setAuth(tokens, currentUser);
      } else {
        logout();
      }
    } catch {
      if (!active) return;
      logout();
    } finally {
      if (active) setAuthChecked(true);
    }
  };

  if (useAuthStore.persist.hasHydrated()) {
    runRestore().then();
  } else {
    const unsub = useAuthStore.persist.onFinishHydration(() => {
      if (active) runRestore().then();
    });
    return () => {
      active = false;
      unsub();
    };
  }

  return () => {
    active = false;
  };
}, [setAuth, logout]);
  

  if (!authChecked) {
    return null; 
  }


  return (
    <BrowserRouter>
    <Routes>
      {/* Public Routes */}
      <Route path='/' element={<LandingPage/>}/>
      <Route path='/auth' element={<AuthPage/>}/>
      {/* Protected Routes */}
      <Route 
            path='/dashboard'
            element={
              <ProtectedRoute>
                <Dashboard/>
              </ProtectedRoute>
            }
        />
        {/* Default case */}
        <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    </BrowserRouter>
  )
}

export default App;