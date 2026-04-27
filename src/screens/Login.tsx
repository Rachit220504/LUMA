import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useApp();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const response = await fetch('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to login');
      // Store user with display name
      login(data.token, { ...data.user, name: name || email.split('@')[0] });
      navigate('/home');
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="main-content-centered">
      <div style={{ width: '100%', maxWidth: 420 }}>
        <h1 style={{ marginBottom: '0.5rem', textAlign: 'center', color: 'var(--color-primary)', fontFamily: 'var(--font-heading)', fontSize: '2rem' }}>
          LUMA
        </h1>
        <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
          Welcome back! Let's keep reading 🌟
        </p>

        {error && (
          <div className="error-message" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <AlertCircle size={20} /> {error}
          </div>
        )}

        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.4rem', fontSize: '0.9rem' }} htmlFor="name">
              Display Name
            </label>
            <input
              id="name"
              type="text"
              className="luma-input"
              placeholder="e.g. Aayushi"
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.4rem', fontSize: '0.9rem' }} htmlFor="email">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              className="luma-input"
              placeholder="you@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>
          <div style={{ marginBottom: '0.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
              <label style={{ fontWeight: 600, fontSize: '0.9rem' }} htmlFor="password">Password</label>
              <Link to="/forgot-password" style={{ fontSize: '0.85rem', color: 'var(--color-primary)' }}>Forgot?</Link>
            </div>
            <input
              id="password"
              type="password"
              className="luma-input"
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="luma-btn luma-btn-primary" style={{ marginTop: '1.5rem' }}>
            <LogIn size={20} /> Log In
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
          No account? <Link to="/signup" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
