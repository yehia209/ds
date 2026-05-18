/**
 * Dashboard Page - User progress, badges, achievements
 */

import { motion } from 'framer-motion';
import { Trophy, Flame, Zap, Target, BookOpen, Award, RotateCcw, Sparkles } from 'lucide-react';
import { useUser, xpForLevel } from '../context/UserContext';
import { badges, rarityColors, rarityBorders } from '../data/badges';
import { lessons } from '../data/lessons';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { user, resetProgress } = useUser();
  const xpNeeded = xpForLevel(user.level);
  const progress = (user.xp / xpNeeded) * 100;
  const lessonProgress = (user.completedLessons.length / lessons.length) * 100;

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h1 className="text-4xl md:text-6xl font-black mb-4">
            Your <span className="text-gradient">Dashboard</span>
          </h1>
          <p className="text-gray-400">Track your progress, earn badges, reach new levels</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatCard icon={Flame} label="Day Streak" value={user.streak} color="from-orange-400 to-red-500" />
          <StatCard icon={Zap} label="Level" value={user.level} color="from-yellow-400 to-orange-500" />
          <StatCard icon={Target} label="Lessons Done" value={`${user.completedLessons.length}/${lessons.length}`} color="from-green-400 to-emerald-500" />
          <StatCard icon={Award} label="Badges" value={`${user.unlockedBadges.length}/${badges.length}`} color="from-purple-400 to-pink-500" />
        </div>

        {/* Progress Bars */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10"
        >
          {/* Level Progress */}
          <div className="glass rounded-2xl p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-400" />
                <span className="font-bold">Level {user.level}</span>
              </div>
              <span className="text-sm text-gray-400">{user.xp}/{xpNeeded} XP</span>
            </div>
            <div className="h-3 bg-black/40 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 1 }}
                className="h-full bg-gradient-to-r from-yellow-400 to-orange-500 shine-effect relative"
              />
            </div>
            <div className="text-xs text-gray-500 mt-2">
              {xpNeeded - user.xp} XP until Level {user.level + 1}
            </div>
          </div>

          {/* Course Progress */}
          <div className="glass rounded-2xl p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-cyan-400" />
                <span className="font-bold">Course Progress</span>
              </div>
              <span className="text-sm text-cyan-400 font-bold">{Math.round(lessonProgress)}%</span>
            </div>
            <div className="h-3 bg-black/40 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${lessonProgress}%` }}
                transition={{ duration: 1 }}
                className="h-full bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 shine-effect relative"
              />
            </div>
            <div className="text-xs text-gray-500 mt-2">
              {lessons.length - user.completedLessons.length} lessons remaining
            </div>
          </div>
        </motion.div>

        {/* Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-10"
        >
          <div className="flex items-center gap-2 mb-4">
            <Trophy className="w-5 h-5 text-yellow-400" />
            <h2 className="text-2xl font-bold">Badges & Achievements</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {badges.map(badge => {
              const unlocked = user.unlockedBadges.includes(badge.id);
              return (
                <motion.div
                  key={badge.id}
                  whileHover={{ scale: 1.03 }}
                  className={`rounded-2xl p-5 border transition ${
                    unlocked
                      ? `bg-gradient-to-br from-white/5 to-white/0 ${rarityBorders[badge.rarity]} glass`
                      : 'bg-black/30 border-white/5 opacity-50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${rarityColors[badge.rarity]} flex items-center justify-center text-2xl ${!unlocked && 'grayscale'}`}>
                      {badge.icon}
                    </div>
                    {unlocked && (
                      <Sparkles className="w-4 h-4 text-yellow-400" />
                    )}
                  </div>
                  <h3 className="font-bold text-sm mb-1">{badge.name}</h3>
                  <p className="text-xs text-gray-400 mb-2">{badge.description}</p>
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-gradient-to-r ${rarityColors[badge.rarity]} text-white`}>
                      {badge.rarity}
                    </span>
                    <span className="text-xs text-yellow-400">+{badge.xpReward} XP</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Next Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-strong rounded-2xl p-6 md:p-8"
        >
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            🎯 Keep Going!
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link to="/learn" className="glass rounded-xl p-5 interactive-card">
              <BookOpen className="w-8 h-8 text-cyan-400 mb-3" />
              <h3 className="font-bold mb-1">Continue Learning</h3>
              <p className="text-sm text-gray-400">Pick up where you left off</p>
            </Link>
            <Link to="/playground" className="glass rounded-xl p-5 interactive-card">
              <Sparkles className="w-8 h-8 text-purple-400 mb-3" />
              <h3 className="font-bold mb-1">Practice More</h3>
              <p className="text-sm text-gray-400">Experiment in the Playground</p>
            </Link>
            <Link to="/interview" className="glass rounded-xl p-5 interactive-card">
              <Trophy className="w-8 h-8 text-yellow-400 mb-3" />
              <h3 className="font-bold mb-1">Prepare for Interviews</h3>
              <p className="text-sm text-gray-400">Master top SQL questions</p>
            </Link>
          </div>

          <button
            onClick={resetProgress}
            className="mt-6 flex items-center gap-2 text-sm text-red-400 hover:text-red-300 transition"
          >
            <RotateCcw className="w-4 h-4" /> Reset all progress
          </button>
        </motion.div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color }: any) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="glass rounded-2xl p-5 text-center interactive-card"
    >
      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mx-auto mb-3`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <div className="text-2xl font-bold text-gradient mb-1">{value}</div>
      <div className="text-xs text-gray-400 uppercase tracking-wider">{label}</div>
    </motion.div>
  );
}
