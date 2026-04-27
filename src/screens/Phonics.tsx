import React, { useState } from 'react';
import BottomNav from '../components/BottomNav';

const LETTERS = ['B', 'C', 'D', 'F', 'G', 'H', 'P'];

const PHONICS_DATA: Record<string, { sound: string; words: { word: string; correct: boolean }[] }> = {
  B: { sound: '/b/', words: [{ word: 'ball', correct: true }, { word: 'cat', correct: false }, { word: 'bat', correct: true }, { word: 'fish', correct: false }] },
  C: { sound: '/k/', words: [{ word: 'cup', correct: true }, { word: 'dog', correct: false }, { word: 'cow', correct: true }, { word: 'sun', correct: false }] },
  D: { sound: '/d/', words: [{ word: 'dog', correct: true }, { word: 'pen', correct: false }, { word: 'duck', correct: true }, { word: 'bag', correct: false }] },
  F: { sound: '/f/', words: [{ word: 'fish', correct: true }, { word: 'hat', correct: false }, { word: 'fox', correct: true }, { word: 'log', correct: false }] },
  G: { sound: '/g/', words: [{ word: 'goat', correct: true }, { word: 'tap', correct: false }, { word: 'gift', correct: true }, { word: 'red', correct: false }] },
  H: { sound: '/h/', words: [{ word: 'hat', correct: true }, { word: 'bus', correct: false }, { word: 'hop', correct: true }, { word: 'map', correct: false }] },
  P: { sound: '/p/', words: [{ word: 'pan', correct: true }, { word: 'sun', correct: false }, { word: 'pig', correct: true }, { word: 'net', correct: false }] },
};

const Phonics: React.FC = () => {
  const [selectedLetter, setSelectedLetter] = useState('B');
  const [tapped, setTapped] = useState<Record<string, boolean | null>>({});
  const [heard, setHeard] = useState(false);

  const data = PHONICS_DATA[selectedLetter];

  const handleLetterChange = (l: string) => {
    setSelectedLetter(l);
    setTapped({});
    setHeard(false);
  };

  const handleWordTap = (word: string, correct: boolean) => {
    setTapped(prev => ({ ...prev, [word]: correct }));
  };

  const handleHear = () => {
    setHeard(true);
    // Use browser speech synthesis
    if ('speechSynthesis' in window) {
      const utt = new SpeechSynthesisUtterance(data.sound.replace(/\//g, ''));
      utt.rate = 0.8;
      window.speechSynthesis.speak(utt);
    }
    setTimeout(() => setHeard(false), 1500);
  };

  const wordBg = (word: string) => {
    if (!(word in tapped)) return 'white';
    return tapped[word] ? 'var(--color-accent-mint)' : 'var(--color-error)';
  };

  const wordColor = (word: string) => {
    if (!(word in tapped)) return 'var(--color-primary)';
    return tapped[word] ? '#1a7340' : 'var(--color-error-text)';
  };

  return (
    <div style={{ minHeight: '100dvh', background: '#FAFAFA' }}>
      <div className="main-content" style={{ paddingTop: '2rem' }}>
        {/* Header */}
        <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.6rem', color: 'var(--color-primary)', marginBottom: '0.4rem' }}>
          Phonics Practice
        </h1>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
          Trace the letter, then tap the right words
        </p>

        {/* Letter Selector */}
        <div style={{ display: 'flex', gap: '0.6rem', marginBottom: '1.5rem', overflowX: 'auto', paddingBottom: '0.25rem' }}>
          {LETTERS.map(l => (
            <button
              key={l}
              onClick={() => handleLetterChange(l)}
              style={{
                width: 42, height: 42, borderRadius: '50%',
                border: 'none',
                background: l === selectedLetter ? 'var(--color-primary)' : '#E9E9F0',
                color: l === selectedLetter ? 'white' : 'var(--color-text-muted)',
                fontWeight: 700, fontSize: '1rem',
                cursor: 'pointer',
                flexShrink: 0,
                transition: 'all 0.2s',
              }}
            >
              {l}
            </button>
          ))}
        </div>

        {/* Sound Card */}
        <div style={{
          background: 'white', borderRadius: 20, padding: '1.25rem',
          display: 'flex', alignItems: 'center', gap: '1rem',
          boxShadow: 'var(--shadow-sm)', marginBottom: '1.5rem',
        }}>
          {/* Big letter */}
          <div style={{ textAlign: 'center', minWidth: 60 }}>
            <span style={{ fontFamily: 'var(--font-heading)', fontSize: '3rem', fontWeight: 800, color: 'var(--color-primary)', lineHeight: 1 }}>
              {selectedLetter}
            </span>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginTop: '0.2rem' }}>{selectedLetter.toLowerCase()}</p>
          </div>
          {/* Sound + Hear */}
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: '0.3rem' }}>Sound</p>
            <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.6rem', marginBottom: '0.75rem' }}>
              {data.sound}
            </p>
            <button
              onClick={handleHear}
              style={{
                background: heard ? 'var(--color-primary)' : 'var(--color-accent-mint)',
                border: 'none',
                borderRadius: 10,
                padding: '0.5rem 1.25rem',
                fontWeight: 600, fontSize: '0.9rem',
                color: heard ? 'white' : '#1a7340',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              {heard ? '🔊 Playing…' : 'Hear it'}
            </button>
          </div>
        </div>

        {/* Trace Area */}
        <div style={{
          background: 'white', borderRadius: 20,
          padding: '2rem 1.25rem',
          boxShadow: 'var(--shadow-sm)', marginBottom: '1.5rem',
          textAlign: 'center',
        }}>
          <span style={{
            fontFamily: 'var(--font-heading)', fontWeight: 900,
            fontSize: '7rem', color: 'var(--color-primary-light)',
            lineHeight: 1, userSelect: 'none',
          }}>
            {selectedLetter}
          </span>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
            Trace the letter with your finger
          </p>
        </div>

        {/* Word Tap */}
        <p style={{ fontWeight: 700, color: 'var(--color-primary)', marginBottom: '0.75rem', fontSize: '0.95rem' }}>
          Tap words that start with {data.sound}
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
          {data.words.map(({ word, correct }) => (
            <button
              key={word}
              onClick={() => handleWordTap(word, correct)}
              style={{
                background: wordBg(word),
                border: `2px solid ${word in tapped ? 'transparent' : 'var(--color-border)'}`,
                borderRadius: 16,
                padding: '1.25rem',
                fontFamily: 'var(--font-heading)',
                fontWeight: 700,
                fontSize: '1.1rem',
                color: wordColor(word),
                cursor: 'pointer',
                transition: 'all 0.25s',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              {word}
            </button>
          ))}
        </div>
      </div>
      <BottomNav />
    </div>
  );
};

export default Phonics;
