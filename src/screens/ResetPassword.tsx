import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Lock, AlertCircle, CheckCircle } from 'lucide-react';

const ResetPassword: React.FC = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const navigate = useNavigate();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (password !== confirmPassword) {
      return setError('Passwords do not match');
    }

    try {
      const response = await fetch('http://localhost:3000/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, newPassword: password })
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to reset password');
      }
      
      setSuccess(true);
      setTimeout(() => navigate('/login'), 3000);
    } catch (err: any) {
      setError(err.message);
    }
  };

  if (!token) {
    return (
      <div className="main-content">
        <div className="luma-card" style={{ textAlign: 'center' }}>
          <AlertCircle size={48} color="var(--color-error-text)" style={{ margin: '0 auto 1rem' }} />
          <h3>Invalid Reset Link</h3>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem', marginTop: '1rem' }}>
            This password reset link is invalid or has expired.
          </p>
          <Link to="/forgot-password" className="luma-btn luma-btn-primary" style={{ textDecoration: 'none' }}>
            Request New Link
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="main-content">
      <div className="luma-card">
        <h1 style={{ textAlign: 'center', marginBottom: '0.5rem' }}>Set New Password</h1>
        <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
          Please enter your new password below
        </p>

        {error && (
          <div className="error-message">
            <AlertCircle size={20} />
            {error}
          </div>
        )}

        {success ? (
          <div style={{ textAlign: 'center' }}>
            <CheckCircle size={48} color="var(--color-accent)" style={{ margin: '0 auto 1rem' }} />
            <h3 style={{ marginBottom: '1rem' }}>Password Updated!</h3>
            <p style={{ color: 'var(--color-text-muted)' }}>
              Redirecting you to login...
            </p>
          </div>
        ) : (
          <form onSubmit={handleReset}>
            <div className="input-group">
              <label className="input-label" htmlFor="password">New Password</label>
              <input 
                id="password"
                type="password" 
                className="luma-input" 
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
              />
            </div>
            <div className="input-group">
              <label className="input-label" htmlFor="confirmPassword">Confirm Password</label>
              <input 
                id="confirmPassword"
                type="password" 
                className="luma-input" 
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                minLength={6}
              />
            </div>
            <button type="submit" className="luma-btn luma-btn-primary" style={{ marginTop: '1rem' }}>
              <Lock size={20} />
              Update Password
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ResetPassword;
