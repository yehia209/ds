/**
 * ============================================================
 * Yehia Khalaf SQL Academy - User Context
 * Manages XP, Level, Streak, Badges, Progress
 * All data persisted to localStorage
 * ============================================================
 */

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

export interface UserState {
  xp: number;
  level: number;
  streak: number;
  lastActiveDate: string;
  completedLessons: string[];
  unlockedBadges: string[];
  challengesCompleted: number;
  totalQuizzesPassed: number;
  username: string;
}

interface UserContextType {
  user: UserState;
  addXP: (amount: number, reason?: string) => void;
  completeLesson: (lessonId: string) => void;
  unlockBadge: (badgeId: string) => void;
  incrementChallenge: () => void;
  incrementQuiz: () => void;
  resetProgress: () => void;
  xpNotification: { amount: number; reason: string } | null;
  clearNotification: () => void;
}

const STORAGE_KEY = 'yehia_sql_academy_user_v1';

const defaultUser: UserState = {
  xp: 0,
  level: 1,
  streak: 0,
  lastActiveDate: '',
  completedLessons: [],
  unlockedBadges: [],
  challengesCompleted: 0,
  totalQuizzesPassed: 0,
  username: 'SQL Explorer',
};

// XP thresholds per level
export const xpForLevel = (level: number) => Math.floor(100 * Math.pow(1.4, level - 1));

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return { ...defaultUser, ...JSON.parse(saved) };
    } catch {}
    return defaultUser;
  });

  const [xpNotification, setXpNotification] = useState<{ amount: number; reason: string } | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));

    // Auto-unlock badges
    import('../data/badges').then(({ badges }) => {
      badges.forEach(b => {
        if (!user.unlockedBadges.includes(b.id) && b.requirement(user)) {
          setUser(u => ({ ...u, unlockedBadges: [...u.unlockedBadges, b.id] }));
          setXpNotification({ amount: b.xpReward, reason: `Badge: ${b.name}` });
        }
      });
    });
  }, [user.completedLessons.length, user.streak, user.level, user.challengesCompleted, user.totalQuizzesPassed]);

  // Update streak on mount
  useEffect(() => {
    const today = new Date().toDateString();
    if (user.lastActiveDate !== today) {
      const yesterday = new Date(Date.now() - 86400000).toDateString();
      setUser(u => ({
        ...u,
        streak: u.lastActiveDate === yesterday ? u.streak + 1 : 1,
        lastActiveDate: today,
      }));
    }
  }, []);

  const addXP = (amount: number, reason = 'Activity') => {
    setUser(u => {
      let newXP = u.xp + amount;
      let newLevel = u.level;
      while (newXP >= xpForLevel(newLevel)) {
        newXP -= xpForLevel(newLevel);
        newLevel++;
      }
      return { ...u, xp: newXP, level: newLevel };
    });
    setXpNotification({ amount, reason });
    setTimeout(() => setXpNotification(null), 3000);
  };

  const completeLesson = (lessonId: string) => {
    setUser(u => {
      if (u.completedLessons.includes(lessonId)) return u;
      return { ...u, completedLessons: [...u.completedLessons, lessonId] };
    });
  };

  const unlockBadge = (badgeId: string) => {
    setUser(u => {
      if (u.unlockedBadges.includes(badgeId)) return u;
      return { ...u, unlockedBadges: [...u.unlockedBadges, badgeId] };
    });
  };

  const incrementChallenge = () => {
    setUser(u => ({ ...u, challengesCompleted: u.challengesCompleted + 1 }));
  };

  const incrementQuiz = () => {
    setUser(u => ({ ...u, totalQuizzesPassed: u.totalQuizzesPassed + 1 }));
  };

  const resetProgress = () => {
    if (confirm('Are you sure you want to reset all progress?')) {
      setUser(defaultUser);
    }
  };

  const clearNotification = () => setXpNotification(null);

  return (
    <UserContext.Provider value={{
      user, addXP, completeLesson, unlockBadge,
      incrementChallenge, incrementQuiz, resetProgress,
      xpNotification, clearNotification,
    }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error('useUser must be used within UserProvider');
  return ctx;
}
