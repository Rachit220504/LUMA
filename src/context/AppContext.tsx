import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';

interface User {
  id: string;
  email: string;
  name: string;
  role: string;
  age?: number;
  readingLevel?: 'Beginner' | 'Intermediate' | 'Advanced';
  font?: string;
  bg?: string;
  fontSize?: number;
  lineSpacing?: number;
}

interface Progress {
  wordsRead: number;
  dayStreak: number;
  lettersDone: number;
  storiesDone: number;
  skills: {
    letterRecognition: number;
    soundBlending: number;
    syllableAwareness: number;
    readingFluency: number;
  };
  stories: {
    id: string;
    title: string;
    level: number;
    completion: number;
    emoji: string;
  }[];
}

interface AppContextType {
  user: User | null;
  token: string | null;
  progress: Progress;
  login: (token: string, userData: User) => void;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
  updateStoryProgress: (storyId: string, completion: number) => void;
}

const defaultProgress: Progress = {
  wordsRead: 220,
  dayStreak: 2,
  lettersDone: 12,
  storiesDone: 0,
  skills: {
    letterRecognition: 85,
    soundBlending: 60,
    syllableAwareness: 40,
    readingFluency: 55,
  },
  stories: [
    { id: 'story-1', title: 'The Magic Garden', level: 1, completion: 65, emoji: '🌸' },
    { id: 'story-2', title: "Sam's Big Day",    level: 1, completion: 30, emoji: '🎨' },
    { id: 'story-3', title: 'Tiny Wings',       level: 2, completion: 0,  emoji: '🦋' },
  ],
};

const AppContext = createContext<AppContextType | null>(null);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('luma_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('luma_token'));
  const [progress, setProgress] = useState<Progress>(() => {
    const saved = localStorage.getItem('luma_progress');
    return saved ? JSON.parse(saved) : defaultProgress;
  });

  useEffect(() => {
    if (user) localStorage.setItem('luma_user', JSON.stringify(user));
    else localStorage.removeItem('luma_user');
  }, [user]);

  useEffect(() => {
    localStorage.setItem('luma_progress', JSON.stringify(progress));
  }, [progress]);

  const login = (newToken: string, userData: User) => {
    setToken(newToken);
    setUser(userData);
    localStorage.setItem('luma_token', newToken);
    localStorage.setItem('luma_user', JSON.stringify(userData));
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('luma_token');
    localStorage.removeItem('luma_user');
  };

  const updateUser = (updates: Partial<User>) => {
    setUser(prev => {
      if (!prev) return prev;
      const updated = { ...prev, ...updates };
      localStorage.setItem('luma_user', JSON.stringify(updated));
      return updated;
    });
  };

  const updateStoryProgress = (storyId: string, completion: number) => {
    setProgress(prev => {
      const updatedStories = prev.stories.map(s =>
        s.id === storyId ? { ...s, completion: Math.min(100, completion) } : s
      );
      const newStoriesDone = updatedStories.filter(s => s.completion >= 100).length;
      const totalCompletion = updatedStories.reduce((acc, s) => acc + s.completion, 0);
      const avgCompletion = totalCompletion / updatedStories.length;
      return {
        ...prev,
        stories: updatedStories,
        storiesDone: newStoriesDone,
        skills: { ...prev.skills, readingFluency: Math.min(100, Math.round(avgCompletion)) },
        wordsRead: Math.round(totalCompletion * 30),
      };
    });
  };

  return (
    <AppContext.Provider value={{ user, token, progress, login, logout, updateUser, updateStoryProgress }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
