/**
 * Home Page - Landing page with hero, features, stats
 */

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Database, Trophy, Flame, Zap, Code2, Brain, Target, Rocket, ArrowRight, Sparkles } from 'lucide-react';
import { useUser } from '../context/UserContext';
import { lessons } from '../data/lessons';

export default function Home() {
  const { user } = useUser();

  const features = [
    { icon: Code2, title: 'Interactive SQL Playground', desc: 'Write and execute real SQL queries in your browser', color: 'from-cyan-400 to-blue-500' },
    { icon: Brain, title: 'Interview Preparation', desc: '50+ top SQL interview questions with pro answers', color: 'from-purple-400 to-pink-500' },
    { icon: Target, title: 'Gamified Learning', desc: 'XP, levels, badges, and streaks keep you motivated', color: 'from-yellow-400 to-orange-500' },
    { icon: Rocket, title: 'From Zero to Pro', desc: '6 levels covering basics to advanced SQL Server topics', color: 'from-green-400 to-emerald-500' },
  ];

  const stats = [
    { label: 'Lessons', value: lessons.length + '+', icon: Database },
    { label: 'Levels', value: '6', icon: Trophy },
    { label: 'Interview Qs', value: '15+', icon: Brain },
    { label: 'Badges', value: '12+', icon: Sparkles },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden pt-12 md:pt-20 pb-16">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-20 left-1/4 w-96 h-96 rounded-full bg-cyan-500/20 blur-[120px]"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, delay: 2 }}
          className="absolute top-40 right-1/4 w-96 h-96 rounded-full bg-purple-500/20 blur-[120px]"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-cyan-500/30 mb-6"
            >
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-sm text-cyan-300">Learn SQL the fun way — from Zero to Pro</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight"
            >
              Master <span className="text-gradient">SQL Server</span>
              <br />
              with <span className="text-gradient-cyan">Yehia Khalaf</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-gray-400 mb-8 max-w-2xl mx-auto"
            >
              An interactive, gamified academy that transforms you from SQL beginner
              to interview-ready professional. Practice, play, and level up!
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
            >
              <Link
                to="/learn"
                className="btn-primary px-8 py-4 rounded-xl font-semibold text-white flex items-center justify-center gap-2 group"
              >
                Start Learning <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
              </Link>
              <Link
                to="/playground"
                className="px-8 py-4 rounded-xl font-semibold glass border border-white/10 hover:border-cyan-500/40 transition flex items-center justify-center gap-2"
              >
                <Code2 className="w-5 h-5" /> Try Playground
              </Link>
            </motion.div>

            {/* Owner Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="inline-block glass-strong rounded-2xl p-1 neon-border"
            >
              <div className="flex items-center gap-4 p-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-400 via-purple-500 to-pink-500 p-0.5">
                  <div className="w-full h-full rounded-full bg-black flex items-center justify-center text-2xl font-bold">
                    YK
                  </div>
                </div>
                <div className="text-left">
                  <div className="font-bold text-white">Yehia Khalaf</div>
                  <div className="text-xs text-gray-400">Computer Science Student</div>
                  <div className="text-xs text-cyan-400">Beni Suef University — FCSAI</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-4xl mx-auto"
          >
            {stats.map((s, i) => (
              <div key={i} className="glass rounded-xl p-6 text-center interactive-card">
                <s.icon className="w-8 h-8 mx-auto mb-3 text-cyan-400" />
                <div className="text-3xl font-bold text-gradient mb-1">{s.value}</div>
                <div className="text-xs text-gray-400 uppercase tracking-wider">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Why <span className="text-gradient">this academy?</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Built for real learners. No boring lectures — just challenges, projects, and fun.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-6 interactive-card group"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4 group-hover:scale-110 transition`}>
                  <f.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">{f.title}</h3>
                <p className="text-gray-400">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Your Progress (if any) */}
      {user.completedLessons.length > 0 && (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="glass-strong rounded-3xl p-8 md:p-12 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px]" />
              <div className="relative">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">Welcome back, <span className="text-gradient">{user.username}</span>! 👋</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="glass rounded-xl p-4 text-center">
                    <Flame className="w-6 h-6 text-orange-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold">{user.streak}</div>
                    <div className="text-xs text-gray-400">Day Streak</div>
                  </div>
                  <div className="glass rounded-xl p-4 text-center">
                    <Zap className="w-6 h-6 text-yellow-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold">Lvl {user.level}</div>
                    <div className="text-xs text-gray-400">Current Level</div>
                  </div>
                  <div className="glass rounded-xl p-4 text-center">
                    <Target className="w-6 h-6 text-green-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold">{user.completedLessons.length}</div>
                    <div className="text-xs text-gray-400">Lessons Done</div>
                  </div>
                  <div className="glass rounded-xl p-4 text-center">
                    <Trophy className="w-6 h-6 text-purple-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold">{user.unlockedBadges.length}</div>
                    <div className="text-xs text-gray-400">Badges</div>
                  </div>
                </div>
                <Link
                  to="/learn"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl btn-primary text-white font-semibold"
                >
                  Continue Learning <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-strong rounded-3xl p-8 md:p-12 relative overflow-hidden neon-border"
          >
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-purple-500/20 rounded-full blur-[80px]" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-cyan-500/20 rounded-full blur-[80px]" />
            <div className="relative">
              <Rocket className="w-16 h-16 mx-auto mb-6 text-cyan-400 float" />
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to start your SQL journey?</h2>
              <p className="text-gray-400 mb-8">Join thousands learning SQL the smart way. Free forever.</p>
              <Link
                to="/learn"
                className="btn-primary inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-white"
              >
                Start First Mission <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
