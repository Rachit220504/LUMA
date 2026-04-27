import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

const Signup: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('CHILD');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useApp();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const response = await fetch('http://localhost:3000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, role }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to sign up');

      // Auto-login after signup
      const loginRes = await fetch('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const loginData = await loginRes.json();
      if (loginRes.ok) {
        login(loginData.token, { ...loginData.user, name: name || email.split('@')[0] });
        navigate('/home');
      } else {
        navigate('/login');
      }
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="main-content-centered">
      <div style={{ width: '100%', maxWidth: 420 }}>
        <h1 style={{ marginBottom: '0.5rem', textAlign: 'center', color: 'var(--color-primary)', fontFamily: 'var(--font-heading)', fontSize: '2rem' }}>
          Join LUMA
        </h1>
        <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
          Start your reading adventure today 🚀
        </p>

        {error && (
          <div className="error-message" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <AlertCircle size={20} /> {error}
          </div>
        )}

        <form onSubmit={handleSignup}>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.4rem', fontSize: '0.9rem' }} htmlFor="name">
              Your Name <span style={{ color: 'var(--color-primary)' }}>*</span>
            </label>
            <input
              id="name"
              type="text"
              className="luma-input"
              placeholder="e.g. Aayushi"
              value={name}
              onChange={e => setName(e.target.value)}
              required
            />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.4rem', fontSize: '0.9rem' }} htmlFor="signup-email">
              Email Address
            </label>
            <input
              id="signup-email"
              type="email"
              className="luma-input"
              placeholder="you@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.4rem', fontSize: '0.9rem' }} htmlFor="signup-password">
              Password
            </label>
            <input
              id="signup-password"
              type="password"
              className="luma-input"
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              minLength={6}
            />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.4rem', fontSize: '0.9rem' }} htmlFor="role">
              I am a...
            </label>
            <select
              id="role"
              className="luma-input"
              value={role}
              onChange={e => setRole(e.target.value)}
              style={{ cursor: 'pointer', background: 'white' }}
            >
              <option value="CHILD">Child / Student</option>
              <option value="PARENT">Parent</option>
              <option value="EDUCATOR">Educator</option>
            </select>
          </div>
          <button type="submit" className="luma-btn luma-btn-primary" style={{ marginTop: '1.5rem' }}>
            <UserPlus size={20} /> Create Account
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Log in</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
