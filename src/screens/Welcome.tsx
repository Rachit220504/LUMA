import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Welcome: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      alignItems: 'center',
      minHeight: '100dvh',
      padding: '4rem 2rem 3rem',
      background: 'white',
      textAlign: 'center',
    }}>
      {/* Mascot */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '2.5rem' }}>
        <div style={{
          width: 200, height: 200,
          background: 'var(--color-primary-light)',
          borderRadius: 40,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          {/* Mascot SVG - purple hippo/monster character */}
          <svg width="130" height="130" viewBox="0 0 130 130" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Body */}
            <ellipse cx="65" cy="72" rx="52" ry="48" fill="#6A5AE0" />
            {/* Eyes */}
            <circle cx="50" cy="56" r="12" fill="white"/>
            <circle cx="80" cy="56" r="12" fill="white"/>
            <circle cx="52" cy="58" r="5" fill="#1a1a2e"/>
            <circle cx="82" cy="58" r="5" fill="#1a1a2e"/>
            {/* Cheeks */}
            <ellipse cx="36" cy="70" rx="8" ry="6" fill="rgba(255,182,193,0.5)"/>
            <ellipse cx="94" cy="70" rx="8" ry="6" fill="rgba(255,182,193,0.5)"/>
            {/* Feet */}
            <rect x="42" y="112" width="20" height="12" rx="6" fill="#4A3E9E"/>
            <rect x="68" y="112" width="20" height="12" rx="6" fill="#4A3E9E"/>
          </svg>
        </div>

        <div>
          <h1 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '3rem',
            fontWeight: 800,
            color: 'var(--color-primary)',
            marginBottom: '0.25rem',
          }}>LUMA</h1>
          <p style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.15rem',
            fontWeight: 600,
            color: 'var(--color-primary)',
            marginBottom: '1.25rem',
          }}>A Brighter Way to Read</p>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '1rem', lineHeight: 1.7, maxWidth: 260, margin: '0 auto' }}>
            Your friendly reading companion for dyslexic children aged 7–10
          </p>
        </div>
      </div>

      {/* CTA */}
      <div style={{ width: '100%', maxWidth: 380 }}>
        <button
          className="luma-btn luma-btn-primary"
          onClick={() => navigate('/signup')}
          style={{ marginBottom: '1rem' }}
        >
          Let's Begin! <ArrowRight size={20} />
        </button>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
          Already have an account?{' '}
          <span
            style={{ color: 'var(--color-primary)', fontWeight: 600, cursor: 'pointer' }}
            onClick={() => navigate('/login')}
          >
            Log in
          </span>
        </p>
      </div>

      <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginTop: '1.5rem' }}>
        Made with love for every unique learner
      </p>
    </div>
  );
};

export default Welcome;
