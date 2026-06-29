import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './Login';
import Dashboard from './Dashboard';
import './App.css';

/**
 * App Component
 * Handles the main application shell, routing configuration,
 * and authentication state (persisted using localStorage).
 */
function App() {
  // Store authenticated user email (null if not logged in)
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  // Check if user is already logged in on initial load
  useEffect(() => {
    const savedEmail = localStorage.getItem('portal_user_email');
    if (savedEmail) {
      setIsAuthenticated(true);
      setUserEmail(savedEmail);
    }
    setIsCheckingAuth(false);
  }, []);

  // Handle successful login
  const handleLoginSuccess = (email) => {
    setIsAuthenticated(true);
    setUserEmail(email);
    localStorage.setItem('portal_user_email', email);
  };

  // Handle logout
  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserEmail('');
    localStorage.removeItem('portal_user_email');
  };

  // Prevent routing jump before state is restored from localStorage
  if (isCheckingAuth) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        backgroundColor: '#0a0a0a',
        color: '#f97316',
        fontFamily: 'sans-serif'
      }}>
        <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Loading Portal...</div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* Login Route: Redirects to dashboard if already authenticated */}
        <Route 
          path="/" 
          element={
            isAuthenticated ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Login onLoginSuccess={handleLoginSuccess} />
            )
          } 
        />

        {/* Dashboard Route: Protected by authentication check */}
        <Route 
          path="/dashboard" 
          element={
            isAuthenticated ? (
              <Dashboard userEmail={userEmail} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" replace />
            )
          } 
        />

        {/* Fallback Route: Redirects unrecognized paths back to Login or Dashboard */}
        <Route 
          path="*" 
          element={<Navigate to={isAuthenticated ? "/dashboard" : "/"} replace />} 
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
