/**
 * Learn Page - All levels, missions, and lessons
 */

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, CheckCircle, Clock, Zap, ChevronRight } from 'lucide-react';
import { lessons, levelInfo, getLessonsByLevel } from '../data/lessons';
import { useUser } from '../context/UserContext';

export default function Learn() {
  const { user } = useUser();

  const isLessonUnlocked = (lessonId: string) => {
    const idx = lessons.findIndex(l => l.id === lessonId);
    if (idx === 0) return true;
    return user.completedLessons.includes(lessons[idx - 1].id);
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-6xl font-black mb-4">
            Your <span className="text-gradient">SQL Journey</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            6 levels · 14 lessons · Infinite possibilities. Complete lessons to unlock new missions.
          </p>
        </motion.div>

        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass rounded-2xl p-6 mb-10"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold">Overall Progress</span>
            <span className="text-sm text-cyan-400 font-bold">
              {user.completedLessons.length} / {lessons.length} lessons
            </span>
          </div>
          <div className="h-3 bg-black/40 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(user.completedLessons.length / lessons.length) * 100}%` }}
              transition={{ duration: 1 }}
              className="h-full bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 shine-effect relative"
            />
          </div>
        </motion.div>

        {/* Levels */}
        <div className="space-y-12">
          {levelInfo.map((lvl) => {
            const lvlLessons = getLessonsByLevel(lvl.level);
            if (lvlLessons.length === 0) return null;

            return (
              <motion.div
                key={lvl.level}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                {/* Level Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${lvl.color} flex items-center justify-center text-3xl shadow-lg`}>
                    {lvl.icon}
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 uppercase tracking-wider">Level {lvl.level}</div>
                    <div className="text-2xl font-bold">{lvl.name}</div>
                  </div>
                </div>

                {/* Lessons */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {lvlLessons.map((lesson, i) => {
                    const completed = user.completedLessons.includes(lesson.id);
                    const unlocked = isLessonUnlocked(lesson.id);
                    const isNext = unlocked && !completed;

                    return (
                      <motion.div
                        key={lesson.id}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05 }}
                      >
                        {unlocked ? (
                          <Link
                            to={`/lesson/${lesson.id}`}
                            className={`block glass rounded-2xl p-5 interactive-card relative overflow-hidden group ${
                              isNext ? 'neon-border pulse-glow' : ''
                            }`}
                          >
                            {isNext && (
                              <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-500/40 text-[10px] text-cyan-300 font-bold">
                                NEXT
                              </div>
                            )}
                            <div className="flex items-start gap-4">
                              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 ${
                                completed ? 'bg-green-500/20' : 'bg-gradient-to-br from-cyan-500/20 to-purple-500/20'
                              }`}>
                                {completed ? <CheckCircle className="w-6 h-6 text-green-400" /> : lesson.icon}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="text-xs text-cyan-400 font-semibold mb-1">{lesson.mission}</div>
                                <h3 className="font-bold text-white mb-1 group-hover:text-cyan-400 transition">{lesson.title}</h3>
                                <p className="text-sm text-gray-400 mb-2">{lesson.subtitle}</p>
                                <div className="flex items-center gap-3 text-xs text-gray-500">
                                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {lesson.duration}</span>
                                  <span className="flex items-center gap-1"><Zap className="w-3 h-3 text-yellow-400" /> {lesson.xpReward} XP</span>
                                  {completed && <span className="text-green-400 font-semibold">✓ Completed</span>}
                                </div>
                              </div>
                              <ChevronRight className="w-5 h-5 text-gray-600 group-hover:text-cyan-400 group-hover:translate-x-1 transition" />
                            </div>
                          </Link>
                        ) : (
                          <div className="glass rounded-2xl p-5 opacity-50 relative">
                            <div className="flex items-start gap-4">
                              <div className="w-12 h-12 rounded-xl bg-gray-800 flex items-center justify-center flex-shrink-0">
                                <Lock className="w-5 h-5 text-gray-500" />
                              </div>
                              <div className="flex-1">
                                <div className="text-xs text-gray-500 font-semibold mb-1">{lesson.mission}</div>
                                <h3 className="font-bold text-gray-400 mb-1">{lesson.title}</h3>
                                <p className="text-sm text-gray-600">Complete previous lesson to unlock</p>
                              </div>
                            </div>
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
