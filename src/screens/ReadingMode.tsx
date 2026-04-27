import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Pause, ChevronLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';

type BgKey = 'warm' | 'mint' | 'lavender' | 'peach' | 'white';

const BG_COLORS: Record<BgKey, string> = {
  warm: '#FFF8F0',
  mint: '#F0FBF4',
  lavender: '#F4F2FE',
  peach: '#FFF4EC',
  white: '#FFFFFF',
};

// Story content with word metadata for dynamic coloring / syllable display
const STORY_WORDS = [
  { word: 'The', type: 'normal' },
  { word: 'sun', type: 'normal' },
  { word: 'was', type: 'normal' },
  { word: 'bright', type: 'adjective' },
  { word: 'in', type: 'normal' },
  { word: 'the', type: 'normal' },
  { word: 'garden.', type: 'noun' },
  { word: 'A', type: 'normal' },
  { word: 'tiny', type: 'adjective' },
  { word: 'bird', type: 'normal' },
  { word: 'sang', type: 'normal' },
  { word: 'song.', type: 'noun' },
  { word: 'Flowers', type: 'noun' },
  { word: 'danced', type: 'highlighted' },
  { word: 'in', type: 'normal' },
  { word: 'gentle', type: 'adjective' },
  { word: 'breeze.', type: 'noun' },
];

const WORD_COLORS: Record<string, string> = {
  normal: '#2C3E50',
  adjective: '#6A5AE0',
  noun: '#2ECC71',
  highlighted: '#6A5AE0',
};

const splitSyllables = (word: string): string => {
  const cleaned = word.replace(/[.,!?]$/, '');
  const suffix = word.slice(cleaned.length);
  // Simple syllable split: every vowel group starts a syllable
  const syllabled = cleaned.replace(/([aeiou]+)/gi, '·$1').replace(/^·/, '');
  return syllabled + suffix;
};

const ReadingMode: React.FC = () => {
  const navigate = useNavigate();
  const { progress, updateStoryProgress } = useApp();

  const [textSize, setTextSize] = useState(28);
  const [lineSpacing, setLineSpacing] = useState(2.0);
  const [bg, setBg] = useState<BgKey>('peach');
  const [syllablesOn, setSyllablesOn] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [breakdown, setBreakdown] = useState<string | null>(null);

  const story = progress.stories[0];

  const handlePlayPause = () => {
    if (!playing) {
      const text = STORY_WORDS.map(w => w.word).join(' ');
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utt = new SpeechSynthesisUtterance(text);
        utt.rate = 0.75;
        utt.onend = () => setPlaying(false);
        window.speechSynthesis.speak(utt);
      }
      setPlaying(true);
      // Simulate progress increase on play
      updateStoryProgress(story.id, Math.min(100, story.completion + 5));
    } else {
      window.speechSynthesis.cancel();
      setPlaying(false);
    }
  };

  const handleWordTap = (word: string) => {
    const cleaned = word.replace(/[.,!?]/g, '');
    if (cleaned.length > 2) {
      setBreakdown(cleaned);
    } else {
      speakWord(cleaned);
    }
  };

  const speakWord = (word: string, slow = false) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(word);
      utt.rate = slow ? 0.45 : 0.7;
      window.speechSynthesis.speak(utt);
    }
  };

  const getSyllableChips = (word: string): string[] => {
    // Simple CVC syllable split heuristic
    const parts: string[] = [];
    let remaining = word.toLowerCase();
    while (remaining.length > 0) {
      const match = remaining.match(/^[^aeiou]*[aeiou]+[^aeiou]?/);
      if (match) {
        parts.push(match[0]);
        remaining = remaining.slice(match[0].length);
      } else {
        parts.push(remaining);
        break;
      }
    }
    return parts.length > 1 ? parts : [word];
  };

  return (
    <div style={{ minHeight: '100dvh', background: BG_COLORS[bg], display: 'flex', flexDirection: 'column' }}>
      {/* Top bar */}
      <div style={{ padding: '1.25rem 1.5rem 0', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <button onClick={() => navigate('/home')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)', padding: 0 }}>
          <ChevronLeft size={24} />
        </button>
        <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Reading Mode</span>
      </div>

      {/* Story title + Syllables toggle */}
      <div style={{ padding: '0.75rem 1.5rem 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-primary)', flex: 1 }}>
          {story.title}
        </h1>
        <button
          onClick={() => setSyllablesOn(s => !s)}
          style={{
            background: syllablesOn ? 'var(--color-primary)' : 'var(--color-primary-light)',
            color: syllablesOn ? 'white' : 'var(--color-primary)',
            border: 'none', borderRadius: 99,
            padding: '0.45rem 1rem', fontWeight: 700, fontSize: '0.8rem',
            cursor: 'pointer', transition: 'all 0.2s', whiteSpace: 'nowrap',
          }}
        >
          Syl·la·bles
        </button>
      </div>

      {/* Display Settings */}
      <div style={{ margin: '1rem 1.5rem', background: 'white', borderRadius: 20, padding: '1rem 1.25rem', boxShadow: 'var(--shadow-sm)' }}>
        <p style={{ color: 'var(--color-primary)', fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.75rem' }}>Display Settings</p>

        {/* Text Size */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
          <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>Text Size</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button onClick={() => setTextSize(s => Math.max(16, s - 2))} style={stepBtn}>−</button>
            <span style={{ fontWeight: 700, minWidth: 28, textAlign: 'center' }}>{textSize}</span>
            <button onClick={() => setTextSize(s => Math.min(42, s + 2))} style={stepBtn}>+</button>
          </div>
        </div>

        {/* Line Spacing */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
          <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>Line Spacing</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button onClick={() => setLineSpacing(s => Math.max(1.2, parseFloat((s - 0.2).toFixed(1))))} style={stepBtn}>−</button>
            <span style={{ fontWeight: 700, minWidth: 28, textAlign: 'center' }}>{lineSpacing.toFixed(1)}</span>
            <button onClick={() => setLineSpacing(s => Math.min(3.0, parseFloat((s + 0.2).toFixed(1))))} style={stepBtn}>+</button>
          </div>
        </div>

        {/* Background */}
        <div>
          <p style={{ fontSize: '0.9rem', fontWeight: 500, marginBottom: '0.5rem' }}>Background</p>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {(Object.keys(BG_COLORS) as BgKey[]).map(key => (
              <button
                key={key}
                onClick={() => setBg(key)}
                style={{
                  padding: '0.35rem 0.85rem',
                  borderRadius: 99,
                  border: bg === key ? '2px solid var(--color-primary)' : '2px solid var(--color-border)',
                  background: BG_COLORS[key],
                  fontSize: '0.8rem', fontWeight: 500,
                  cursor: 'pointer', transition: 'all 0.2s',
                  textTransform: 'capitalize',
                  color: bg === key ? 'var(--color-primary)' : 'var(--color-text-muted)',
                }}
              >
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Reading area */}
      <div style={{ flex: 1, padding: '0.5rem 1.75rem 1rem', overflowY: 'auto' }}>
        <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: '1rem' }}>
          Tap any word to hear it. Underlined words have syllables.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: `${lineSpacing * 0.4}rem ${lineSpacing * 0.6}rem` }}>
          {STORY_WORDS.map((w, i) => {
            const display = syllablesOn ? splitSyllables(w.word) : w.word;
            const isHighlighted = w.type === 'highlighted';
            const isActive = breakdown === w.word.replace(/[.,!?]/g, '');
            return (
              <span
                key={i}
                onClick={() => handleWordTap(w.word)}
                style={{
                  fontSize: textSize,
                  lineHeight: lineSpacing,
                  color: WORD_COLORS[w.type],
                  fontWeight: w.type === 'normal' ? 400 : 600,
                  cursor: 'pointer',
                  background: isHighlighted || isActive ? 'rgba(106,90,224,0.15)' : 'transparent',
                  borderRadius: 6,
                  padding: '0 4px',
                  textDecoration: syllablesOn && w.type !== 'normal' ? 'underline' : 'none',
                  textDecorationColor: 'var(--color-primary)',
                  transition: 'background 0.2s',
                  transform: isActive ? 'scale(1.1)' : 'scale(1)',
                  display: 'inline-block',
                }}
              >
                {display}
              </span>
            );
          })}
        </div>
      </div>

      {/* Playback bar */}
      <div style={{
        padding: '1rem 1.5rem 2rem',
        background: 'white',
        display: 'flex', alignItems: 'center', gap: '1rem',
        boxShadow: '0 -4px 16px rgba(0,0,0,0.06)',
      }}>
        {/* Mascot mini */}
        <div style={{ flexShrink: 0 }}>
          <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
            <ellipse cx="22" cy="24" rx="18" ry="17" fill="#6A5AE0"/>
            <circle cx="16" cy="19" r="5" fill="white"/>
            <circle cx="28" cy="19" r="5" fill="white"/>
            <circle cx="17" cy="20" r="2.5" fill="#1a1a2e"/>
            <circle cx="29" cy="20" r="2.5" fill="#1a1a2e"/>
          </svg>
        </div>
        <div style={{ flex: 1 }}>
          <p style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--color-primary)', marginBottom: '0.4rem' }}>
            Luma reads with you
          </p>
          {/* Progress track */}
          <div style={{ background: '#EAE6FE', borderRadius: 99, height: 4 }}>
            <div style={{
              width: playing ? '60%' : '30%',
              height: '100%',
              background: 'var(--color-primary)',
              borderRadius: 99,
              transition: 'width 0.5s ease',
            }} />
          </div>
        </div>
        <button
          onClick={handlePlayPause}
          style={{
            width: 42, height: 42, borderRadius: '50%',
            background: 'var(--color-primary)', border: 'none',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', boxShadow: 'var(--shadow-md)',
            transition: 'transform 0.2s',
          }}
          onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.1)')}
          onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
        >
          {playing ? <Pause size={18} color="white" /> : <Play size={18} color="white" fill="white" />}
        </button>
      </div>

      {/* Word Breakdown Bottom Sheet */}
      {breakdown && (
        <div
          style={{
            position: 'fixed', inset: 0, zIndex: 200,
            display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
          }}
          onClick={() => setBreakdown(null)}
        >
          {/* Scrim */}
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.3)' }} />
          {/* Sheet */}
          <div
            onClick={e => e.stopPropagation()}
            style={{
              position: 'relative', background: 'white',
              borderRadius: '24px 24px 0 0',
              padding: '1.5rem 1.5rem 2.5rem',
              boxShadow: '0 -8px 32px rgba(0,0,0,0.12)',
              animation: 'slideUp 0.25s ease',
            }}
          >
            <style>{`@keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }`}</style>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1rem' }}>Word Breakdown</h3>
              <button
                onClick={() => setBreakdown(null)}
                style={{
                  width: 32, height: 32, borderRadius: '50%',
                  background: 'var(--color-border)', border: 'none',
                  cursor: 'pointer', fontWeight: 700, fontSize: '1rem',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}
              >×</button>
            </div>

            {/* The word */}
            <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '2rem', color: 'var(--color-primary)', textAlign: 'center', marginBottom: '1.25rem' }}>
              {breakdown}
            </p>

            {/* Syllable chips */}
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', marginBottom: '1.25rem' }}>
              {getSyllableChips(breakdown).map((chip, i) => (
                <div
                  key={i}
                  style={{
                    padding: '0.75rem 1.5rem',
                    borderRadius: 14,
                    background: i % 2 === 0 ? 'var(--color-primary-light)' : 'var(--color-accent-mint)',
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 700, fontSize: '1.1rem',
                    color: i % 2 === 0 ? 'var(--color-primary)' : '#1a7340',
                    flex: 1, textAlign: 'center',
                  }}
                >
                  {chip}
                </div>
              ))}
            </div>

            {/* Hear it slowly */}
            <button
              onClick={() => { speakWord(breakdown, true); }}
              style={{
                width: '100%', background: 'var(--color-primary-light)',
                border: 'none', borderRadius: 14,
                padding: '0.9rem', fontWeight: 600, fontSize: '0.95rem',
                color: 'var(--color-primary)', cursor: 'pointer',
                fontFamily: 'var(--font-body)',
                transition: 'background 0.2s',
              }}
            >
              🔊 Hear it slowly
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const stepBtn: React.CSSProperties = {
  width: 32, height: 32,
  borderRadius: '50%',
  background: 'var(--color-primary-light)',
  border: 'none', cursor: 'pointer',
  fontWeight: 700, fontSize: '1rem',
  color: 'var(--color-primary)',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  transition: 'background 0.2s',
};

export default ReadingMode;
