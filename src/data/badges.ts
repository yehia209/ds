/**
 * ============================================================
 * Badges & Achievements
 * ============================================================
 */

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  requirement: (stats: any) => boolean;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  xpReward: number;
}

export const badges: Badge[] = [
  {
    id: 'first-query',
    name: 'First Query',
    description: 'Run your first SQL query',
    icon: '🎯',
    requirement: (s) => s.completedLessons.length >= 1,
    rarity: 'common',
    xpReward: 25,
  },
  {
    id: 'fast-learner',
    name: 'Fast Learner',
    description: 'Complete 5 lessons',
    icon: '⚡',
    requirement: (s) => s.completedLessons.length >= 5,
    rarity: 'common',
    xpReward: 50,
  },
  {
    id: 'sql-addict',
    name: 'SQL Addict',
    description: 'Complete 10 lessons',
    icon: '🔥',
    requirement: (s) => s.completedLessons.length >= 10,
    rarity: 'rare',
    xpReward: 100,
  },
  {
    id: 'streak-3',
    name: 'On Fire',
    description: '3-day learning streak',
    icon: '🔥',
    requirement: (s) => s.streak >= 3,
    rarity: 'common',
    xpReward: 50,
  },
  {
    id: 'streak-7',
    name: 'Week Warrior',
    description: '7-day learning streak',
    icon: '⭐',
    requirement: (s) => s.streak >= 7,
    rarity: 'rare',
    xpReward: 150,
  },
  {
    id: 'streak-30',
    name: 'Monthly Master',
    description: '30-day learning streak',
    icon: '👑',
    requirement: (s) => s.streak >= 30,
    rarity: 'legendary',
    xpReward: 500,
  },
  {
    id: 'level-5',
    name: 'Rising Star',
    description: 'Reach level 5',
    icon: '🌟',
    requirement: (s) => s.level >= 5,
    rarity: 'rare',
    xpReward: 100,
  },
  {
    id: 'level-10',
    name: 'SQL Pro',
    description: 'Reach level 10',
    icon: '💎',
    requirement: (s) => s.level >= 10,
    rarity: 'epic',
    xpReward: 250,
  },
  {
    id: 'level-20',
    name: 'SQL Legend',
    description: 'Reach level 20',
    icon: '🏆',
    requirement: (s) => s.level >= 20,
    rarity: 'legendary',
    xpReward: 500,
  },
  {
    id: 'challenge-5',
    name: 'Challenger',
    description: 'Complete 5 challenges',
    icon: '🎮',
    requirement: (s) => s.challengesCompleted >= 5,
    rarity: 'common',
    xpReward: 75,
  },
  {
    id: 'quiz-master',
    name: 'Quiz Master',
    description: 'Pass 10 quizzes',
    icon: '🧠',
    requirement: (s) => s.totalQuizzesPassed >= 10,
    rarity: 'rare',
    xpReward: 125,
  },
  {
    id: 'completionist',
    name: 'Completionist',
    description: 'Complete all lessons',
    icon: '🎓',
    requirement: (s) => s.completedLessons.length >= 14,
    rarity: 'legendary',
    xpReward: 1000,
  },
];

export const rarityColors = {
  common: 'from-gray-400 to-gray-600',
  rare: 'from-blue-400 to-cyan-500',
  epic: 'from-purple-400 to-pink-500',
  legendary: 'from-yellow-400 via-orange-500 to-red-500',
};

export const rarityBorders = {
  common: 'border-gray-500/40',
  rare: 'border-blue-500/50',
  epic: 'border-purple-500/50',
  legendary: 'border-yellow-500/60',
};
