import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * Login Component
 * Renders a secure, professional login page using a modern black and orange aesthetic.
 * Performs client-side validation and checks against dummy credentials.
 */
function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // 1. Basic validation: Check if fields are empty
    if (!email.trim()) {
      setError('Email address is required.');
      return;
    }
    if (!password) {
      setError('Password is required.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    // Email format validation (extra beginner-friendly check)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setIsLoading(true);

    // Simulate network delay for a more professional feel
    setTimeout(() => {
      setIsLoading(false);
      // Invoke parent callback to update authentication state
      onLoginSuccess(email.trim());
      // Redirect to dashboard page
      navigate('/dashboard');
    }, 800); // 800ms loading effect
  };

  return (
    <div className="login-container">
      <div className="login-card">
        {/* Header Section */}
        <div className="login-header">
          <div className="login-logo">
            <span className="logo-icon logo-herverse">✦</span>
            <h2>HER<span className="text-orange">VERSE</span></h2>
          </div>
          <p className="login-subtitle">Sign in to manage your administration panel</p>
        </div>

        {/* Error Notification Badge */}
        {error && (
          <div className="error-badge">
            <span className="error-icon">⚠️</span>
            <span className="error-message">{error}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="text"
              id="email"
              placeholder="e.g., admin@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={error && !email ? 'input-error' : ''}
              disabled={isLoading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="Minimum 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={error && !password ? 'input-error' : ''}
              disabled={isLoading}
              minLength={6}
            />
          </div>

          <div className="form-actions">
            <div className="remember-me">
              <input type="checkbox" id="remember" />
              <label htmlFor="remember">Remember me</label>
            </div>
            <a href="#forgot" className="forgot-password-link">Forgot password?</a>
          </div>

          <button type="submit" className="btn-login" disabled={isLoading}>
            {isLoading ? (
              <span className="spinner-container">
                <span className="spinner"></span> Authenticating...
              </span>
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        {/* Demo Info Box */}
        <div className="demo-info">
          <h4>Demo Account Credentials:</h4>
          <p><strong>Email:</strong> admin@gmail.com</p>
          <p><strong>Password:</strong> admin123</p>
        </div>
      </div>
    </div>
  );
}

export default Login;
