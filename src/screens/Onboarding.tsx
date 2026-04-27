import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

const AGES = [7, 8, 9, 10];

const SOUND_CHECK = {
  sound: '/b/',
  prompt: 'Tap the word that starts with /b/',
  options: [
    { word: 'bat',  correct: true },
    { word: 'cat',  correct: false },
    { word: 'ball', correct: true },
  ],
};

// Mascot SVG reused across steps
const Mascot: React.FC<{ expression?: 'neutral' | 'happy' }> = ({ expression = 'neutral' }) => (
  <svg width="110" height="110" viewBox="0 0 110 110" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="55" cy="62" rx="46" ry="42" fill="#6A5AE0" />
    <circle cx="40" cy="49" r="10" fill="white" />
    <circle cx="70" cy="49" r="10" fill="white" />
    <circle cx="42" cy="51" r="5" fill="#1a1a2e" />
    <circle cx="72" cy="51" r="5" fill="#1a1a2e" />
    {/* Cheeks */}
    <ellipse cx="27" cy="60" rx="7" ry="5" fill="rgba(255,182,193,0.55)" />
    <ellipse cx="83" cy="60" rx="7" ry="5" fill="rgba(255,182,193,0.55)" />
    {/* Mouth */}
    {expression === 'happy'
      ? <path d="M43 72 Q55 82 67 72" stroke="white" strokeWidth="3" strokeLinecap="round" fill="none" />
      : <rect x="44" y="72" width="22" height="4" rx="2" fill="white" opacity="0.7" />}
    {/* Feet */}
    <rect x="34" y="98" width="18" height="10" rx="5" fill="#4A3E9E" />
    <rect x="58" y="98" width="18" height="10" rx="5" fill="#4A3E9E" />
  </svg>
);

const Onboarding: React.FC = () => {
  const navigate = useNavigate();
  const { updateUser, user } = useApp();

  const [step, setStep] = useState(1); // 1=profile, 2=sound check, 3=done
  const [name, setName] = useState(user?.name ?? '');
  const [age, setAge] = useState<number>(8);
  const [selected, setSelected] = useState<string | null>(null);
  const [nameError, setNameError] = useState('');

  // ── Step 1: Profile ──────────────────────────────────────────────
  const handleStep1 = () => {
    if (!name.trim()) { setNameError('Please enter your name!'); return; }
    setNameError('');
    updateUser({ name: name.trim(), age });
    setStep(2);
  };

  // ── Step 2: Sound check ──────────────────────────────────────────
  const handleWordTap = (word: string, correct: boolean) => {
    setSelected(word);
    // Determine level based on whether first answer is correct
    const level = correct ? 'Intermediate' : 'Beginner';
    setTimeout(() => {
      updateUser({ readingLevel: level });
      setStep(3);
    }, 700);
  };

  // ── Step 3: Complete ─────────────────────────────────────────────
  const handleStart = () => navigate('/home');

  const progressPct = step === 1 ? 33 : step === 2 ? 66 : 100;

  return (
    <div style={{ minHeight: '100dvh', background: 'white', display: 'flex', flexDirection: 'column' }}>
      {/* Progress bar */}
      <div style={{ height: 5, background: '#E9E9F0' }}>
        <div style={{ height: '100%', width: `${progressPct}%`, background: 'var(--color-primary)', borderRadius: 99, transition: 'width 0.4s ease' }} />
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '2.5rem 2rem', textAlign: 'center' }}>

        {/* ── STEP 1: Tell me about you ── */}
        {step === 1 && (
          <>
            <div style={{ marginBottom: '1.75rem' }}><Mascot /></div>
            <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.7rem', color: 'var(--color-primary)', marginBottom: '0.4rem' }}>
              Tell me about you!
            </h1>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem' }}>Let's set up your profile</p>

            {/* Name input */}
            <div style={{ width: '100%', textAlign: 'left', marginBottom: '1.75rem' }}>
              <label style={{ fontWeight: 700, color: 'var(--color-primary)', fontSize: '0.95rem', display: 'block', marginBottom: '0.6rem' }}>Your Name</label>
              <input
                className="luma-input"
                placeholder="Enter your name"
                value={name}
                onChange={e => setName(e.target.value)}
                style={{ background: 'var(--color-primary-light)', border: '2px solid var(--color-primary)', fontSize: '1.05rem' }}
              />
              {nameError && (
                <p style={{ color: 'var(--color-error-text)', fontSize: '0.85rem', marginTop: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <AlertCircle size={14} /> {nameError}
                </p>
              )}
            </div>

            {/* Age selector */}
            <div style={{ width: '100%', textAlign: 'left', marginBottom: '1.75rem' }}>
              <label style={{ fontWeight: 700, color: 'var(--color-primary)', fontSize: '0.95rem', display: 'block', marginBottom: '0.75rem' }}>Your Age</label>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                {AGES.map(a => (
                  <button
                    key={a}
                    onClick={() => setAge(a)}
                    style={{
                      flex: 1, padding: '1rem 0',
                      borderRadius: 14, border: 'none',
                      background: age === a ? 'var(--color-primary)' : '#F0F0F7',
                      color: age === a ? 'white' : 'var(--color-text-muted)',
                      fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.1rem',
                      cursor: 'pointer', transition: 'all 0.2s',
                    }}
                  >{a}</button>
                ))}
              </div>
            </div>

            {/* Info note */}
            <div style={{ width: '100%', background: '#FFF8E1', borderRadius: 12, padding: '0.75rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2.5rem' }}>
              <AlertCircle size={16} color="#B8860B" style={{ flexShrink: 0 }} />
              <span style={{ fontSize: '0.82rem', color: '#7A5700' }}>Parents can access the Dashboard from Settings</span>
            </div>

            {/* Next button */}
            <button
              onClick={handleStep1}
              className="luma-btn"
              style={{
                width: '100%', background: name.trim() ? 'var(--color-primary)' : '#C8C2F0',
                color: 'white', borderRadius: 99, padding: '1rem', fontSize: '1rem',
                border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                fontFamily: 'var(--font-heading)', fontWeight: 700, transition: 'all 0.2s',
              }}
            >
              Next <ArrowRight size={18} />
            </button>
          </>
        )}

        {/* ── STEP 2: Quick Sound Check ── */}
        {step === 2 && (
          <>
            <div style={{ marginBottom: '1.75rem' }}><Mascot /></div>
            <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.7rem', color: 'var(--color-primary)', marginBottom: '0.4rem' }}>
              Quick Sound Check
            </h1>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.75rem' }}>{SOUND_CHECK.prompt}</p>

            {/* Sound display */}
            <div style={{ width: '100%', background: 'var(--color-primary-light)', borderRadius: 20, padding: '2rem', marginBottom: '1.5rem', textAlign: 'center' }}>
              <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 900, fontSize: '2.5rem', color: 'var(--color-primary)', marginBottom: '0.5rem' }}>
                {SOUND_CHECK.sound}
              </p>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>Which word starts with this sound?</p>
            </div>

            {/* Options */}
            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {SOUND_CHECK.options.map(({ word, correct }) => {
                const isSelected = selected === word;
                return (
                  <button
                    key={word}
                    onClick={() => !selected && handleWordTap(word, correct)}
                    style={{
                      width: '100%', padding: '1.1rem 1.5rem', textAlign: 'left',
                      borderRadius: 14,
                      border: isSelected
                        ? `2px solid ${correct ? '#2ECC71' : '#E74C3C'}`
                        : '2px solid var(--color-border)',
                      background: isSelected
                        ? correct ? 'var(--color-accent-mint)' : '#FDECEA'
                        : 'white',
                      fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.1rem',
                      color: 'var(--color-primary)', cursor: selected ? 'default' : 'pointer',
                      transition: 'all 0.25s',
                    }}
                  >
                    {word}
                  </button>
                );
              })}
            </div>
          </>
        )}

        {/* ── STEP 3: All set! ── */}
        {step === 3 && (
          <>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1.5rem' }}>
              {/* Mascot in mint card */}
              <div style={{ width: 180, height: 180, background: 'var(--color-accent-mint)', borderRadius: 36, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Mascot expression="happy" />
              </div>

              <div>
                <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.7rem', color: '#1a7340', marginBottom: '0.5rem' }}>
                  You're all set, {name || user?.name}!
                </h1>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
                  Luma is ready to read with you every day.
                </p>
              </div>

              {/* Profile summary pill */}
              <div style={{
                width: '100%', background: 'var(--color-primary-light)',
                borderRadius: 99, padding: '1rem 1.5rem',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              }}>
                <span style={{ fontWeight: 700, color: 'var(--color-primary)' }}>
                  {name || user?.name} , Age {age}
                </span>
                <span style={{ fontWeight: 600, color: 'var(--color-text-muted)' }}>
                  {user?.readingLevel ?? 'Beginner'} level
                </span>
              </div>
            </div>

            {/* CTA */}
            <button
              onClick={handleStart}
              className="luma-btn luma-btn-primary"
              style={{ width: '100%', marginTop: '1.5rem' }}
            >
              📖 Start Reading!
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default Onboarding;
