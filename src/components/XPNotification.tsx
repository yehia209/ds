/**
 * XP Notification Toast - Shows when user earns XP
 */

import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useUser } from '../context/UserContext';

export default function XPNotification() {
  const { xpNotification } = useUser();

  return (
    <AnimatePresence>
      {xpNotification && (
        <motion.div
          initial={{ opacity: 0, y: -50, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -50, scale: 0.8 }}
          className="fixed top-20 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
        >
          <div className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 shadow-2xl shadow-cyan-500/50">
            <Sparkles className="w-5 h-5 text-white" />
            <span className="font-bold text-white">+{xpNotification.amount} XP</span>
            <span className="text-white/80 text-sm">• {xpNotification.reason}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
