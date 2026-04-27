import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';

const FONTS = [
  { id: 'Lexend',       label: 'Lexend (Recommended)', sample: 'The sun was bright' },
  { id: 'OpenDyslexic', label: 'OpenDyslexic',          sample: 'The sun was bright' },
  { id: 'System Sans',  label: 'System Sans',            sample: 'The sun was bright', bold: true },
];

const BG_OPTIONS = [
  { id: 'warm',     label: 'Warm Cream', bg: '#FFF8F0', color: '#7A5700' },
  { id: 'mint',     label: 'Soft Mint',  bg: '#E0F8E6', color: '#1a7340' },
  { id: 'lavender', label: 'Lavender',   bg: '#EAE6FE', color: '#4A3E9E' },
  { id: 'peach',    label: 'Peach',      bg: '#FFF0D4', color: '#B8860B' },
];

const ProfileSettings: React.FC = () => {
  const { user, logout, updateUser } = useApp();
  const navigate = useNavigate();

  const [font, setFont]           = useState(user?.font        ?? 'System Sans');
  const [bg, setBg]               = useState(user?.bg          ?? 'lavender');
  const [fontSize, setFontSize]   = useState(user?.fontSize    ?? 26);
  const [lineSpacing, setLS]      = useState(user?.lineSpacing ?? 2.0);
  const [saved, setSaved]         = useState(false);

  const handleSave = () => {
    updateUser({ font, bg, fontSize, lineSpacing });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleLogout = () => {
    logout();
    navigate('/welcome');
  };

  const stepBtn: React.CSSProperties = {
    width: 34, height: 34, borderRadius: '50%',
    background: 'var(--color-primary-light)', border: 'none',
    cursor: 'pointer', fontWeight: 700, fontSize: '1rem',
    color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center',
    flexShrink: 0,
  };

  return (
    <div style={{ minHeight: '100dvh', background: '#FAFAFA' }}>
      <div style={{ padding: '2rem 1.5rem', maxWidth: 600, margin: '0 auto' }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.75rem' }}>
          <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: 'var(--color-primary)' }}>
            <ArrowLeft size={24} />
          </button>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.5rem', color: 'var(--color-primary)', margin: 0 }}>
            Settings
          </h1>
        </div>

        {/* Profile card */}
        <div style={{ background: 'white', borderRadius: 20, padding: '1rem 1.25rem', boxShadow: 'var(--shadow-sm)', display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
          {/* Avatar */}
          <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <span style={{ color: 'white', fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.2rem' }}>
              {(user?.name ?? 'U')[0].toUpperCase()}
            </span>
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.05rem', marginBottom: '0.15rem' }}>
              {user?.name ?? 'Reader'}
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.82rem' }}>
              Age {user?.age ?? '—'} · {user?.readingLevel ?? 'Beginner'}
            </p>
          </div>
          <button
            onClick={() => navigate('/onboarding')}
            style={{
              background: '#F0F0F7', border: 'none', borderRadius: 99,
              padding: '0.4rem 0.9rem', fontWeight: 600, fontSize: '0.8rem',
              color: 'var(--color-text-muted)', cursor: 'pointer', whiteSpace: 'nowrap',
            }}
          >
            ⇢ Switch
          </button>
        </div>

        {/* Reading Font */}
        <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.3rem' }}>Reading Font</h2>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.82rem', marginBottom: '0.9rem' }}>Choose the font that feels most comfortable</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '2rem' }}>
          {FONTS.map(f => {
            const isSelected = font === f.id;
            return (
              <div
                key={f.id}
                onClick={() => setFont(f.id)}
                style={{
                  background: 'white', borderRadius: 14,
                  border: isSelected ? '2px solid var(--color-primary)' : '2px solid var(--color-border)',
                  padding: '0.9rem 1.1rem', cursor: 'pointer',
                  transition: 'all 0.2s',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                }}
              >
                <div>
                  <p style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--color-primary)', marginBottom: '0.2rem' }}>{f.label}</p>
                  <p style={{
                    fontSize: '0.95rem',
                    fontFamily: f.id === 'OpenDyslexic' ? 'Georgia, serif' : f.id === 'Lexend' ? 'var(--font-heading)' : 'system-ui, sans-serif',
                    fontWeight: f.bold ? 700 : 400,
                    color: 'var(--color-text-main)',
                  }}>{f.sample}</p>
                </div>
                {isSelected && <Check size={18} color="var(--color-primary)" strokeWidth={3} />}
              </div>
            );
          })}
        </div>

        {/* Reading Background */}
        <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.3rem' }}>Reading Background</h2>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.82rem', marginBottom: '0.9rem' }}>Soft colors reduce eye strain for dyslexic readers</p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem', marginBottom: '2rem' }}>
          {BG_OPTIONS.map(opt => (
            <button
              key={opt.id}
              onClick={() => setBg(opt.id)}
              style={{
                background: opt.bg, borderRadius: 14, padding: '0.9rem',
                border: bg === opt.id ? `2px solid ${opt.color}` : '2px solid transparent',
                fontWeight: 600, fontSize: '0.88rem', color: opt.color,
                cursor: 'pointer', transition: 'all 0.2s', textAlign: 'center',
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Text Size & Spacing */}
        <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.1rem', marginBottom: '1rem' }}>Text Size &amp; Spacing</h2>
        <div style={{ background: 'white', borderRadius: 16, padding: '1rem 1.25rem', boxShadow: 'var(--shadow-sm)', marginBottom: '2rem' }}>
          {/* Font Size */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <span style={{ fontWeight: 600, color: 'var(--color-primary)', fontSize: '0.95rem' }}>Font Size</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <button style={stepBtn} onClick={() => setFontSize(s => Math.max(16, s - 2))}>−</button>
              <span style={{ fontWeight: 700, fontSize: '1rem', minWidth: 28, textAlign: 'center' }}>{fontSize}</span>
              <button style={stepBtn} onClick={() => setFontSize(s => Math.min(42, s + 2))}>+</button>
            </div>
          </div>
          {/* Line Spacing */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontWeight: 600, color: 'var(--color-primary)', fontSize: '0.95rem' }}>Line Spacing</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <button style={stepBtn} onClick={() => setLS(s => Math.max(1.2, parseFloat((s - 0.2).toFixed(1))))}>−</button>
              <span style={{ fontWeight: 700, fontSize: '1rem', minWidth: 28, textAlign: 'center' }}>{lineSpacing.toFixed(1)}</span>
              <button style={stepBtn} onClick={() => setLS(s => Math.min(3.0, parseFloat((s + 0.2).toFixed(1))))}>+</button>
            </div>
          </div>
        </div>

        {/* Save */}
        <button
          onClick={handleSave}
          style={{
            width: '100%', background: saved ? '#2ECC71' : 'var(--color-primary)',
            color: 'white', border: 'none', borderRadius: 99,
            padding: '1rem', fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1rem',
            cursor: 'pointer', transition: 'background 0.3s', marginBottom: '0.75rem',
          }}
        >
          {saved ? '✓ Saved!' : 'Save Settings'}
        </button>

        {/* Parent dashboard shortcut */}
        <button
          onClick={() => navigate('/parent-dashboard')}
          style={{
            width: '100%', background: 'var(--color-primary-light)',
            color: 'var(--color-primary)', border: 'none', borderRadius: 99,
            padding: '0.9rem', fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.95rem',
            cursor: 'pointer', marginBottom: '0.75rem',
          }}
        >
          👨‍👩‍👧 Parent Dashboard
        </button>

        {/* Logout */}
        <button
          onClick={handleLogout}
          style={{
            width: '100%', background: 'none', color: 'var(--color-text-muted)',
            border: '2px solid var(--color-border)', borderRadius: 99,
            padding: '0.9rem', fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '0.9rem',
            cursor: 'pointer',
          }}
        >
          Log out
        </button>
      </div>
    </div>
  );
};

export default ProfileSettings;
