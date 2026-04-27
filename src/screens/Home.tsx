import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import BottomNav from '../components/BottomNav';
import { Zap, ArrowRight } from 'lucide-react';

const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

const Home: React.FC = () => {
  const { user, progress } = useApp();
  const navigate = useNavigate();

  const today = new Date();
  const dayOfWeek = today.getDay(); // 0=Sun...6=Sat
  // Map to M-T-W-T-F-S-S (index 0=Monday)
  const todayIndex = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
  const activeDays = Array.from({ length: 7 }, (_, i) => i < todayIndex);

  // Pick the in-progress story or first incomplete one
  const featuredStory =
    progress.stories.find(s => s.completion > 0 && s.completion < 100) ||
    progress.stories.find(s => s.completion === 0) ||
    progress.stories[0];

  const phonicsLetters = [
    { letter: 'B b', sound: '/b/', bg: 'bg-lavender' },
    { letter: 'C c', sound: '/k/', bg: 'bg-mint' },
    { letter: 'D d', sound: '/d/', bg: 'bg-lavender' },
    { letter: 'F f', sound: '/f/', bg: 'bg-peach' },
  ];

  const getGreeting = () => {
    const h = today.getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div style={{ minHeight: '100dvh', background: '#FAFAFA' }}>
      <div className="main-content" style={{ paddingTop: '2rem' }}>
        {/* Header */}
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>{getGreeting()}!</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.6rem', fontWeight: 800, color: 'var(--color-primary)', lineHeight: 1.2 }}>
            {user?.name ? `${user.name}'s Reading Day` : 'Your Reading Day'}
          </h1>
          {/* Streak Badge */}
          <div style={{
            background: 'var(--color-secondary)',
            borderRadius: 99,
            padding: '0.4rem 0.9rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.3rem',
            fontWeight: 700,
            fontSize: '1rem',
            color: '#B8860B',
            whiteSpace: 'nowrap',
          }}>
            <Zap size={18} fill="#F59E0B" color="#F59E0B" />
            {progress.dayStreak}
          </div>
        </div>

        {/* Weekly Streak Dots */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
          {DAYS.map((d, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.3rem' }}>
              <div style={{
                width: 36, height: 36, borderRadius: '50%',
                background: i === todayIndex ? 'var(--color-primary)' :
                  activeDays[i] ? 'var(--color-primary)' : '#E5E7EB',
                opacity: i === todayIndex ? 1 : activeDays[i] ? 0.5 : 0.35,
                transition: 'background 0.3s',
              }} />
              <span style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)', fontWeight: 500 }}>{d}</span>
            </div>
          ))}
        </div>

        {/* Featured Story Banner */}
        <div style={{
          background: 'var(--color-primary-light)',
          borderRadius: 20,
          padding: '1.25rem',
          marginBottom: '2rem',
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
        }}>
          {/* Mini mascot */}
          <div style={{ flexShrink: 0 }}>
            <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
              <ellipse cx="26" cy="28" rx="22" ry="20" fill="#6A5AE0"/>
              <circle cx="19" cy="22" r="6" fill="white"/>
              <circle cx="33" cy="22" r="6" fill="white"/>
              <circle cx="20" cy="23" r="3" fill="#1a1a2e"/>
              <circle cx="34" cy="23" r="3" fill="#1a1a2e"/>
            </svg>
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ fontWeight: 700, color: 'var(--color-primary)', marginBottom: '0.75rem', fontSize: '0.95rem' }}>
              Let's read "{featuredStory.title}" today!
            </p>
            <button
              className="luma-btn luma-btn-primary"
              style={{ width: 'auto', padding: '0.5rem 1.25rem', fontSize: '0.9rem', borderRadius: 99 }}
              onClick={() => navigate('/read')}
            >
              Start Reading <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Story Library */}
        <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.2rem', marginBottom: '1rem' }}>
          Story Library
        </h2>
        <div style={{ background: 'white', borderRadius: 20, overflow: 'hidden', boxShadow: 'var(--shadow-sm)', marginBottom: '2rem' }}>
          {progress.stories.map((story, idx) => (
            <div
              key={story.id}
              onClick={() => navigate('/read')}
              style={{
                padding: '1rem 1.25rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                cursor: 'pointer',
                borderBottom: idx < progress.stories.length - 1 ? '1px solid var(--color-border)' : 'none',
                transition: 'background 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.background = '#F9F9FC')}
              onMouseLeave={e => (e.currentTarget.style.background = 'white')}
            >
              {/* Story emoji thumbnail */}
              <div style={{
                width: 48, height: 48, borderRadius: 12,
                background: 'var(--color-primary-light)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.5rem', flexShrink: 0,
              }}>
                {story.emoji}
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.2rem' }}>{story.title}</p>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginBottom: '0.4rem' }}>Level {story.level}</p>
                <div className="progress-container">
                  <div className="progress-fill" style={{ width: `${story.completion}%`, background: 'var(--color-primary)' }} />
                </div>
              </div>
              <span style={{ color: story.completion > 0 ? 'var(--color-primary)' : 'var(--color-text-muted)', fontWeight: 700, fontSize: '0.9rem', flexShrink: 0 }}>
                {story.completion}%
              </span>
            </div>
          ))}
        </div>

        {/* Phonics Practice */}
        <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.2rem', marginBottom: '1rem' }}>
          Phonics Practice
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
          {phonicsLetters.map((p, i) => (
            <div
              key={i}
              onClick={() => navigate('/phonics')}
              className={p.bg}
              style={{
                borderRadius: 16, padding: '1.25rem 1rem',
                cursor: 'pointer',
                transition: 'transform 0.15s',
              }}
              onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.02)')}
              onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
            >
              <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.4rem', color: 'var(--color-primary)', marginBottom: '0.2rem' }}>
                {p.letter}
              </p>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>{p.sound}</p>
            </div>
          ))}
        </div>
      </div>
      <BottomNav />
    </div>
  );
};

export default Home;
