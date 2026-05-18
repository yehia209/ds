/**
 * Navbar - Top navigation with branding and user stats
 */

import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Database, Trophy, Flame, Zap, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useUser, xpForLevel } from '../context/UserContext';

export default function Navbar() {
  const location = useLocation();
  const { user } = useUser();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/learn', label: 'Learn' },
    { to: '/playground', label: 'Playground' },
    { to: '/interview', label: 'Interview' },
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/about', label: 'About' },
  ];

  const xpNeeded = xpForLevel(user.level);
  const progress = (user.xp / xpNeeded) * 100;

  return (
    <nav className="sticky top-0 z-50 glass-strong border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center"
            >
              <Database className="w-5 h-5 text-white" />
            </motion.div>
            <div className="hidden sm:block">
              <div className="font-bold text-sm leading-tight text-gradient">Yehia Khalaf</div>
              <div className="text-[10px] text-gray-400 leading-tight">SQL Academy</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => {
              const active = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all relative ${
                    active ? 'text-cyan-400' : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute inset-0 bg-cyan-500/10 rounded-lg border border-cyan-500/30"
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* User Stats */}
          <div className="hidden md:flex items-center gap-3">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-orange-500/10 border border-orange-500/30">
              <Flame className="w-4 h-4 text-orange-400" />
              <span className="text-sm font-bold text-orange-300">{user.streak}</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
              <Zap className="w-4 h-4 text-yellow-400" />
              <span className="text-sm font-bold text-yellow-300">Lvl {user.level}</span>
            </div>
            <div className="flex items-center gap-2 min-w-[140px]">
              <Trophy className="w-4 h-4 text-cyan-400" />
              <div className="flex-1">
                <div className="flex justify-between text-[10px] text-gray-400 mb-0.5">
                  <span>{user.xp} XP</span>
                  <span>{xpNeeded}</span>
                </div>
                <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden relative">
                  <motion.div
                    className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 shine-effect"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-white/5"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden py-4 space-y-2 border-t border-white/5"
          >
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={`block px-4 py-2 rounded-lg text-sm font-medium ${
                  location.pathname === link.to
                    ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30'
                    : 'text-gray-300 hover:bg-white/5'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex gap-2 pt-2 px-2">
              <div className="flex-1 flex items-center gap-1.5 px-3 py-2 rounded-lg bg-orange-500/10 border border-orange-500/30">
                <Flame className="w-4 h-4 text-orange-400" />
                <span className="text-sm font-bold text-orange-300">{user.streak} day streak</span>
              </div>
              <div className="flex-1 flex items-center gap-1.5 px-3 py-2 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
                <Zap className="w-4 h-4 text-yellow-400" />
                <span className="text-sm font-bold text-yellow-300">Level {user.level}</span>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </nav>
  );
}
