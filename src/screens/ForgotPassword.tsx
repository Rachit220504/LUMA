import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, AlertCircle, CheckCircle } from 'lucide-react';

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleResetRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    try {
      const response = await fetch('http://localhost:3000/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to request password reset');
      }
      
      setSuccess(true);
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="main-content">
      <div className="luma-card">
        <h1 style={{ textAlign: 'center', marginBottom: '0.5rem' }}>Reset Password</h1>
        <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
          Enter your email to receive a reset link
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
            <h3 style={{ marginBottom: '1rem' }}>Check Your Email</h3>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
              We've sent password reset instructions to {email}.
            </p>
            <Link to="/login" className="luma-btn luma-btn-primary" style={{ textDecoration: 'none' }}>
              Back to Login
            </Link>
          </div>
        ) : (
          <form onSubmit={handleResetRequest}>
            <div className="input-group">
              <label className="input-label" htmlFor="email">Email Address</label>
              <input 
                id="email"
                type="email" 
                className="luma-input" 
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="luma-btn luma-btn-primary" style={{ marginTop: '1rem' }}>
              <Mail size={20} />
              Send Reset Link
            </button>
          </form>
        )}

        {!success && (
          <div className="form-footer">
            Remembered your password? <Link to="/login" className="luma-link">Log in</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
