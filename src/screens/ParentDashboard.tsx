import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';

type Tab = 'overview' | 'skills' | 'activity' | 'tips';

const TABS: { id: Tab; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'skills',   label: 'Skills' },
  { id: 'activity', label: 'Activity' },
  { id: 'tips',     label: 'Tips' },
];

const SKILL_DATA = [
  { label: 'Letter Recognition', value: 85, color: '#2ECC71',  status: 'Strong',      statusColor: '#2ECC71' },
  { label: 'Sound Blending',     value: 60, color: '#6A5AE0',  status: 'Developing',  statusColor: '#6A5AE0' },
  { label: 'Syllable Awareness', value: 40, color: '#E74C3C',  status: 'Needs focus', statusColor: '#E74C3C' },
  { label: 'Reading Fluency',    value: 55, color: '#F39C12',  status: 'Developing',  statusColor: '#F39C12' },
  { label: 'Phoneme Accuracy',   value: 70, color: '#2ECC71',  status: 'Good',        statusColor: '#2ECC71' },
];

const SESSION_HISTORY = [
  { id: 1, title: 'The Magic Garden — 15 min', when: 'Today',     emoji: '🌸' },
  { id: 2, title: 'B-sound phonics practice',  when: 'Today',     emoji: '🔤' },
  { id: 3, title: "Sam's Big Day — 10 min",    when: 'Yesterday', emoji: '🎨' },
  { id: 4, title: 'Letter D tracing',          when: 'Yesterday', emoji: '✏️' },
  { id: 5, title: 'C-sound phonics — 8 words', when: '3 days ago',emoji: '🔤' },
];

const TIPS = [
  { id: 1, emoji: '💡', tip: 'Try reading in the morning — sessions are 40% longer and more productive.' },
  { id: 2, emoji: '🔊', tip: 'Use the "Hear it slowly" feature for 2-syllable words to build decoding confidence.' },
  { id: 3, emoji: '📅', tip: 'Short daily sessions (10–15 min) are more effective than long weekend sessions for dyslexic learners.' },
  { id: 4, emoji: '⭐', tip: 'Celebrate every badge earned — positive reinforcement strengthens reading motivation.' },
  { id: 5, emoji: '🎯', tip: 'Focus on Syllable Awareness this week — it\'s at 40% and is the highest-impact skill to improve.' },
];

// Simple bar chart component
const WeeklyChart: React.FC = () => {
  const days = ['S','M','T','W','T','F','S'];
  const values = [8, 5, 12, 7, 10, 25, 6]; // minutes
  const max = Math.max(...values);

  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.4rem', height: 100 }}>
      {values.map((v, i) => (
        <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem' }}>
          <div style={{
            width: '100%', height: `${(v / max) * 80}px`,
            background: i === 5 ? 'var(--color-primary)' : 'var(--color-primary-light)',
            borderRadius: '6px 6px 0 0',
            transition: 'height 0.5s ease',
          }} />
          <span style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>{days[i]}</span>
        </div>
      ))}
    </div>
  );
};

const ParentDashboard: React.FC = () => {
  const { user, progress } = useApp();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>('overview');

  const childName = user?.name ?? 'Your child';

  return (
    <div style={{ minHeight: '100dvh', background: '#F4F2FE', display: 'flex', flexDirection: 'column' }}>
      {/* Purple Header */}
      <div style={{ background: 'var(--color-primary)', padding: '3rem 1.5rem 5rem', position: 'relative' }}>
        <button
          onClick={() => navigate(-1)}
          style={{
            width: 36, height: 36, borderRadius: '50%',
            background: 'rgba(255,255,255,0.25)', border: 'none',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', marginBottom: '0.75rem',
          }}
        >
          <ChevronLeft size={20} color="white" />
        </button>
        <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>Parent Dashboard</p>
        <h1 style={{ color: 'white', fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.8rem', marginBottom: 0 }}>
          {childName}'s Report
        </h1>

        {/* Tab Bar */}
        <div style={{
          display: 'flex', background: 'rgba(255,255,255,0.18)',
          borderRadius: 99, padding: '0.25rem', marginTop: '1.25rem',
          gap: '0.1rem',
        }}>
          {TABS.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                flex: 1, padding: '0.5rem 0.25rem', borderRadius: 99,
                border: 'none', cursor: 'pointer',
                background: tab === t.id ? 'white' : 'transparent',
                color: tab === t.id ? 'var(--color-primary)' : 'rgba(255,255,255,0.85)',
                fontWeight: 700, fontSize: '0.82rem',
                transition: 'all 0.2s',
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, marginTop: '-3rem', padding: '0 1.25rem 2rem' }}>

        {/* ── OVERVIEW TAB ── */}
        {tab === 'overview' && (
          <div>
            {/* Weekly Chart */}
            <div style={{ background: 'white', borderRadius: 20, padding: '1.25rem', marginBottom: '1rem', boxShadow: 'var(--shadow-sm)' }}>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1rem', marginBottom: '1rem' }}>
                Weekly Reading (minutes)
              </h3>
              <WeeklyChart />
            </div>

            {/* Mini stat cards */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1rem' }}>
              <div style={{ background: 'var(--color-primary-light)', borderRadius: 16, padding: '1rem' }}>
                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: '0.25rem' }}>Avg. session</p>
                <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.6rem', color: 'var(--color-primary)' }}>18 min</p>
              </div>
              <div style={{ background: 'var(--color-accent-mint)', borderRadius: 16, padding: '1rem' }}>
                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: '0.25rem' }}>Words this week</p>
                <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.6rem', color: '#1a7340' }}>
                  {progress.wordsRead}
                </p>
              </div>
              <div style={{ background: 'var(--color-secondary)', borderRadius: 16, padding: '1rem' }}>
                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: '0.25rem' }}>Accuracy rate</p>
                <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.6rem', color: '#B8860B' }}>78%</p>
              </div>
              <div style={{ background: 'var(--color-accent-pink)', borderRadius: 16, padding: '1rem' }}>
                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: '0.25rem' }}>Confidence</p>
                <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.6rem', color: '#C2185B' }}>+12%</p>
              </div>
            </div>

            {/* Insights */}
            <div style={{ background: 'white', borderRadius: 20, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1rem', marginBottom: '0.75rem' }}>Insights</h3>
              {TIPS.slice(0, 2).map(t => (
                <div key={t.id} style={{ display: 'flex', gap: '0.6rem', padding: '0.6rem 0', borderBottom: '1px solid var(--color-border)' }}>
                  <span style={{ color: 'var(--color-primary)', marginTop: 2, flexShrink: 0 }}>●</span>
                  <p style={{ fontSize: '0.88rem', color: 'var(--color-text-main)', lineHeight: 1.5 }}>{t.tip}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── SKILLS TAB ── */}
        {tab === 'skills' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {SKILL_DATA.map((s, i) => (
              <div key={i} style={{ background: 'white', borderRadius: 20, padding: '1.1rem 1.25rem', boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.5rem' }}>
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1rem', marginBottom: 0 }}>{s.label}</h3>
                  <span style={{ fontWeight: 700, fontSize: '0.85rem', color: s.statusColor }}>{s.status}</span>
                </div>
                <div style={{ background: '#EEE', borderRadius: 99, height: 8, marginBottom: '0.4rem', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${s.value}%`, background: s.color, borderRadius: 99, transition: 'width 0.8s ease' }} />
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{s.value}% mastery</p>
              </div>
            ))}
          </div>
        )}

        {/* ── ACTIVITY TAB ── */}
        {tab === 'activity' && (
          <div style={{ background: 'white', borderRadius: 20, padding: '1.25rem', boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1rem', marginBottom: '1rem' }}>Session History</h3>
            {SESSION_HISTORY.map((s, i) => (
              <div key={s.id} style={{
                display: 'flex', alignItems: 'center', gap: '1rem',
                padding: '0.85rem 0',
                borderBottom: i < SESSION_HISTORY.length - 1 ? '1px solid var(--color-border)' : 'none',
              }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 12,
                  background: 'var(--color-primary-light)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.25rem', flexShrink: 0,
                }}>
                  {s.emoji}
                </div>
                <div>
                  <p style={{ fontWeight: 600, fontSize: '0.92rem', marginBottom: '0.15rem' }}>{s.title}</p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{s.when}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── TIPS TAB ── */}
        {tab === 'tips' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: '0.25rem' }}>
              Personalised advice based on {childName}'s progress
            </p>
            {TIPS.map(t => (
              <div key={t.id} style={{ background: 'white', borderRadius: 20, padding: '1.1rem 1.25rem', boxShadow: 'var(--shadow-sm)', display: 'flex', gap: '1rem' }}>
                <span style={{ fontSize: '1.5rem', flexShrink: 0 }}>{t.emoji}</span>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-text-main)', lineHeight: 1.55 }}>{t.tip}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ParentDashboard;
