import React from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import { useApp } from '../context/AppContext';

const SKILL_COLORS: Record<string, string> = {
  letterRecognition: '#6A5AE0',
  soundBlending: '#2ECC71',
  syllableAwareness: '#E74C3C',
  readingFluency: '#F39C12',
};

const SKILL_LABELS: Record<string, string> = {
  letterRecognition: 'Letter Recognition',
  soundBlending: 'Sound Blending',
  syllableAwareness: 'Syllable Awareness',
  readingFluency: 'Reading Fluency',
};

// Dynamic SVG tree that grows with overall completion
const ReadingTree: React.FC<{ completion: number }> = ({ completion }) => {
  // completion: 0-100 overall story average
  // Stages: 0-25 = sapling, 26-50 = small tree, 51-75 = medium, 76-100 = full tree
  const stage = completion <= 25 ? 1 : completion <= 50 ? 2 : completion <= 75 ? 3 : 4;

  const trunkH = 18 + stage * 4;
  const treeScale = 0.6 + stage * 0.1;

  // Ornaments appear only when there's progress
  const showOrnaments = stage >= 2;
  const showStar = stage >= 4;

  return (
    <svg width="160" height="180" viewBox="0 0 160 180" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ transition: 'all 0.5s ease' }}
    >
      {/* Trunk */}
      <rect x="70" y={180 - trunkH} width="20" height={trunkH} rx="4" fill="#A0522D" />

      {/* Tree layers - scale from bottom based on stage */}
      <g transform={`translate(80, ${180 - trunkH}) scale(${treeScale}) translate(-80, -${180 - trunkH})`}>
        {/* Bottom layer */}
        {stage >= 1 && <polygon points="80,60 30,130 130,130" fill="#3CB371" />}
        {/* Middle layer */}
        {stage >= 2 && <polygon points="80,30 40,100 120,100" fill="#2E8B57" />}
        {/* Top layer */}
        {stage >= 3 && <polygon points="80,10 50,75 110,75" fill="#228B22" />}
      </g>

      {/* Ornaments */}
      {showOrnaments && (
        <>
          <circle cx="58" cy="115" r="9" fill="#F1C40F" />
          <circle cx="105" cy="105" r="9" fill="#E91E8C" />
          {stage >= 3 && <circle cx="75" cy="88" r="7" fill="#E74C3C" />}
          {stage >= 3 && <circle cx="96" cy="82" r="7" fill="#3498DB" />}
        </>
      )}

      {/* Star on top for completed */}
      {showStar && (
        <text x="80" y="22" textAnchor="middle" fontSize="22" fill="#F1C40F">⭐</text>
      )}

      {/* Snow cap (grey top) always visible */}
      {stage >= 2 && <ellipse cx="80" cy={stage >= 3 ? 14 : 30} rx="16" ry="8" fill="#D0D0D0" opacity="0.7" />}
    </svg>
  );
};

const StatCard: React.FC<{ value: number | string; label: string; bg: string; color: string }> = ({ value, label, bg, color }) => (
  <div style={{ background: bg, borderRadius: 16, padding: '1.1rem', flex: 1 }}>
    <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.8rem', color, lineHeight: 1, marginBottom: '0.3rem' }}>{value}</p>
    <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>{label}</p>
  </div>
);

interface Badge { id: string; label: string; emoji: string; earned: boolean; }

const Progress: React.FC = () => {
  const { progress, user } = useApp();
  const navigate = useNavigate();

  // Calculate overall story completion avg
  const avgCompletion = Math.round(
    progress.stories.reduce((acc, s) => acc + s.completion, 0) / progress.stories.length
  );

  const streakMsg =
    progress.dayStreak === 0 ? 'Start your streak today!' :
    progress.dayStreak === 1 ? '1 day streak — great start!' :
    `${progress.dayStreak} day streak — keep it up!`;

  // Dynamic badge unlock logic based on progress
  const badges: Badge[] = [
    { id: 'first-word',     label: 'First Word',     emoji: '📖', earned: progress.wordsRead >= 1 },
    { id: '7-day-streak',   label: '7-Day Streak',   emoji: '🔥', earned: progress.dayStreak >= 7 },
    { id: 'phonics-star',   label: 'Phonics Star',   emoji: '⭐', earned: progress.lettersDone >= 7 },
    { id: 'brave-reader',   label: 'Brave Reader',   emoji: '🦁', earned: progress.wordsRead >= 500 },
    { id: 'story-finisher', label: 'Story Finisher', emoji: '🏆', earned: progress.storiesDone >= 1 },
    { id: 'super-speller',  label: 'Super Speller',  emoji: '🌟', earned: progress.skills.letterRecognition >= 90 },
  ];

  return (
    <div style={{ minHeight: '100dvh', background: '#FAFAFA' }}>
      <div className="main-content" style={{ paddingTop: '2rem' }}>
        {/* Header */}
        <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.8rem', color: 'var(--color-primary)', marginBottom: '0.25rem' }}>
          My Progress
        </h1>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
          Your Reading Tree is growing!
        </p>

        {/* Tree Card */}
        <div style={{
          background: 'white', borderRadius: 24,
          padding: '1.5rem 1.5rem 1rem',
          boxShadow: 'var(--shadow-sm)',
          textAlign: 'center', marginBottom: '1.5rem',
        }}>
          <ReadingTree completion={avgCompletion} />
          <p style={{ color: 'var(--color-primary)', fontWeight: 700, fontSize: '0.95rem', marginTop: '0.75rem' }}>
            {streakMsg}
          </p>
          {avgCompletion > 0 && (
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginTop: '0.3rem' }}>
              {avgCompletion}% overall story completion
            </p>
          )}
        </div>

        {/* Stats Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1.75rem' }}>
          <StatCard value={progress.wordsRead} label="Words Read" bg="var(--color-primary-light)" color="var(--color-primary)" />
          <StatCard value={progress.dayStreak} label="Day Streak" bg="var(--color-secondary)" color="#B8860B" />
          <StatCard value={progress.lettersDone} label="Letters Done" bg="var(--color-accent-mint)" color="#1a7340" />
          <StatCard value={progress.storiesDone} label="Stories Done" bg="var(--color-accent-pink)" color="#C2185B" />
        </div>

        {/* Skill Progress */}
        <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.1rem', marginBottom: '1rem' }}>
          Skill Progress
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '2rem' }}>
          {(Object.keys(progress.skills) as (keyof typeof progress.skills)[]).map(key => (
            <div key={key}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{SKILL_LABELS[key]}</span>
                <span style={{ fontSize: '0.9rem', fontWeight: 700, color: SKILL_COLORS[key] }}>
                  {progress.skills[key]}%
                </span>
              </div>
              <div className="progress-container" style={{ height: 8 }}>
                <div
                  className="progress-fill"
                  style={{
                    width: `${progress.skills[key]}%`,
                    background: SKILL_COLORS[key],
                    transition: 'width 1s ease',
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Badges */}
        <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.1rem', marginBottom: '1rem' }}>Badges</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', marginBottom: '2rem' }}>
          {badges.map(badge => (
            <div key={badge.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{
                width: 64, height: 64, borderRadius: '50%',
                background: badge.earned ? 'var(--color-secondary)' : '#E9E9F0',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.6rem',
                filter: badge.earned ? 'none' : 'grayscale(1) opacity(0.35)',
                boxShadow: badge.earned ? '0 4px 12px rgba(106,90,224,0.15)' : 'none',
                transition: 'all 0.3s',
              }}>
                {badge.emoji}
              </div>
              <span style={{ fontSize: '0.75rem', textAlign: 'center', color: badge.earned ? 'var(--color-text-main)' : 'var(--color-text-muted)', fontWeight: badge.earned ? 600 : 400 }}>
                {badge.label}
              </span>
            </div>
          ))}
        </div>

        {/* Parent Dashboard CTA */}
        <button
          onClick={() => navigate('/parent-dashboard')}
          style={{
            width: '100%', background: 'var(--color-primary)', color: 'white',
            borderRadius: 99, padding: '1rem', border: 'none', cursor: 'pointer',
            fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.95rem',
            boxShadow: 'var(--shadow-md)', marginBottom: '1rem', transition: 'transform 0.2s',
          }}
          onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-2px)')}
          onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}
        >
          👨‍👩‍👧 View {user?.name ? `${user.name}'s` : "Child's"} Full Report
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

export default Progress;
