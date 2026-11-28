import { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './routes/ProtectedRoutes';

const App:React.FC = () => {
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