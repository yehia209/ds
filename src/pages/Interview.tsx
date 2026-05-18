/**
 * Interview Questions Page
 * Beginner, Intermediate, Advanced
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, ChevronDown, ChevronUp, Code2, Lightbulb, Trophy } from 'lucide-react';
import { interviewQuestions, InterviewQuestion } from '../data/interviewQuestions';

export default function Interview() {
  const [level, setLevel] = useState<'beginner' | 'intermediate' | 'advanced'>('beginner');
  const [openId, setOpenId] = useState<string | null>(null);

  const filtered = interviewQuestions.filter(q => q.level === level);

  const levels = [
    { id: 'beginner', name: 'Beginner', icon: '🌱', color: 'from-green-400 to-emerald-500', count: interviewQuestions.filter(q => q.level === 'beginner').length },
    { id: 'intermediate', name: 'Intermediate', icon: '⚡', color: 'from-blue-400 to-purple-500', count: interviewQuestions.filter(q => q.level === 'intermediate').length },
    { id: 'advanced', name: 'Advanced', icon: '🔥', color: 'from-orange-400 to-red-500', count: interviewQuestions.filter(q => q.level === 'advanced').length },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-purple-500/30 mb-4">
            <Brain className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-purple-300">Interview Preparation</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black mb-4">
            Top SQL <span className="text-gradient">Interview</span> Questions
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            {interviewQuestions.length}+ carefully curated questions that come up in real interviews.
            Each with simple answer, pro answer, example, and tips.
          </p>
        </motion.div>

        {/* Level Tabs */}
        <div className="flex flex-wrap gap-3 justify-center mb-8">
          {levels.map(l => (
            <motion.button
              key={l.id}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => { setLevel(l.id as any); setOpenId(null); }}
              className={`px-5 py-3 rounded-xl font-semibold transition-all ${
                level === l.id
                  ? `bg-gradient-to-r ${l.color} text-white shadow-lg`
                  : 'glass hover:border-white/20 text-gray-300'
              }`}
            >
              <span className="mr-2">{l.icon}</span>
              {l.name}
              <span className="ml-2 px-2 py-0.5 rounded-full bg-black/20 text-xs">{l.count}</span>
            </motion.button>
          ))}
        </div>

        {/* Questions */}
        <div className="space-y-4">
          {filtered.map((q, i) => (
            <QuestionCard
              key={q.id}
              question={q}
              isOpen={openId === q.id}
              onToggle={() => setOpenId(openId === q.id ? null : q.id)}
              delay={i * 0.05}
            />
          ))}
        </div>

        {/* Tips Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 glass-strong rounded-2xl p-8 neon-border"
        >
          <div className="flex items-center gap-2 mb-4">
            <Trophy className="w-6 h-6 text-yellow-400" />
            <h2 className="text-xl font-bold">Pro Interview Tips</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              '🎯 Always explain your thought process, not just the answer',
              '📝 Draw diagrams for JOINs and relationships',
              '💡 Use real examples from your projects',
              '⚡ Mention performance trade-offs when relevant',
              '🔑 Ask clarifying questions before answering',
              '📚 Stay updated on SQL Server new features',
            ].map((tip, i) => (
              <div key={i} className="p-3 rounded-lg bg-black/30 border border-white/5 text-sm text-gray-300">
                {tip}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function QuestionCard({ question, isOpen, onToggle, delay }: {
  question: InterviewQuestion;
  isOpen: boolean;
  onToggle: () => void;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className={`glass rounded-2xl overflow-hidden transition-all ${isOpen ? 'border-cyan-500/40' : 'border-white/5'}`}
    >
      <button
        onClick={onToggle}
        className="w-full text-left p-5 flex items-center gap-4 hover:bg-white/5 transition"
      >
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center flex-shrink-0">
          <Brain className="w-5 h-5 text-cyan-400" />
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-white">{question.question}</h3>
          <div className="flex items-center gap-2 mt-1 text-xs text-gray-400">
            <span>Click to expand</span>
          </div>
        </div>
        {isOpen ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="p-5 pt-0 space-y-4">
              {/* Simple Answer */}
              <div className="p-4 rounded-xl bg-green-500/5 border border-green-500/20">
                <div className="flex items-center gap-2 mb-2">
                  <Lightbulb className="w-4 h-4 text-green-400" />
                  <span className="font-semibold text-green-300 text-sm">Simple Answer</span>
                </div>
                <p className="text-gray-300 text-sm">{question.simpleAnswer}</p>
              </div>

              {/* Professional Answer */}
              <div className="p-4 rounded-xl bg-purple-500/5 border border-purple-500/20">
                <div className="flex items-center gap-2 mb-2">
                  <Trophy className="w-4 h-4 text-purple-400" />
                  <span className="font-semibold text-purple-300 text-sm">Professional Answer</span>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">{question.professionalAnswer}</p>
              </div>

              {/* Example */}
              <div className="p-4 rounded-xl bg-cyan-500/5 border border-cyan-500/20">
                <div className="font-semibold text-cyan-300 text-sm mb-2">💡 Example</div>
                <p className="text-gray-300 text-sm">{question.example}</p>
              </div>

              {/* Code */}
              {question.sqlCode && (
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Code2 className="w-4 h-4 text-cyan-400" />
                    <span className="font-semibold text-sm">Code Example</span>
                  </div>
                  <pre className="code-block p-4 text-xs overflow-x-auto">
                    <code>{question.sqlCode}</code>
                  </pre>
                </div>
              )}

              {/* Tips */}
              <div className="p-4 rounded-xl bg-yellow-500/5 border border-yellow-500/20">
                <div className="font-semibold text-yellow-300 text-sm mb-2">🎯 Interview Tips</div>
                <ul className="space-y-1">
                  {question.tips.map((tip, i) => (
                    <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                      <span className="text-yellow-400">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
