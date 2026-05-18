/**
 * Lesson Page - Individual lesson with theory + challenge
 */

import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle, BookOpen, Target, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { getLessonById, lessons } from '../data/lessons';
import SQLEditor from '../components/SQLEditor';
import { useUser } from '../context/UserContext';

export default function Lesson() {
  const { id } = useParams();
  const navigate = useNavigate();
  const lesson = getLessonById(id || '');
  const { addXP, completeLesson, incrementChallenge, user } = useUser();
  const [completed, setCompleted] = useState(user.completedLessons.includes(id || ''));
  const [showCelebration, setShowCelebration] = useState(false);

  if (!lesson) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Lesson not found</h2>
          <Link to="/learn" className="text-cyan-400 hover:underline">← Back to lessons</Link>
        </div>
      </div>
    );
  }

  const currentIndex = lessons.findIndex(l => l.id === lesson.id);
  const nextLesson = lessons[currentIndex + 1];
  const prevLesson = lessons[currentIndex - 1];

  const handleCorrect = () => {
    if (completed) return;
    setCompleted(true);
    completeLesson(lesson.id);
    addXP(lesson.xpReward, `Completed: ${lesson.title}`);
    incrementChallenge();
    setShowCelebration(true);
    setTimeout(() => setShowCelebration(false), 3000);
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Celebration */}
        {showCelebration && (
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
          >
            <div className="text-center">
              <div className="text-8xl mb-4">🎉</div>
              <div className="text-4xl font-black text-gradient">Level Up!</div>
              <div className="text-xl text-yellow-400 mt-2">+{lesson.xpReward} XP</div>
            </div>
          </motion.div>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigate('/learn')}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Lessons
          </button>
          <div className="text-sm text-gray-400">
            Lesson {currentIndex + 1} of {lessons.length}
          </div>
        </div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong rounded-3xl p-6 md:p-8 mb-6 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-[100px]" />
          <div className="relative">
            <div className="flex items-center gap-2 mb-3">
              <span className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs text-cyan-300 font-semibold">
                {lesson.mission}
              </span>
              <span className="px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-xs text-purple-300">
                Level {lesson.level}
              </span>
            </div>
            <div className="flex items-center gap-4 mb-2">
              <span className="text-5xl">{lesson.icon}</span>
              <div>
                <h1 className="text-3xl md:text-4xl font-black text-gradient">{lesson.title}</h1>
                <p className="text-gray-400">{lesson.subtitle}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Theory */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-6 md:p-8 mb-6"
        >
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="w-5 h-5 text-cyan-400" />
            <h2 className="text-xl font-bold">Theory</h2>
          </div>
          <p className="text-gray-300 leading-relaxed mb-6">{lesson.theory.intro}</p>

          <div className="space-y-4 mb-6">
            {lesson.theory.concepts.map((c, i) => (
              <div key={i} className="p-4 rounded-xl bg-black/30 border border-white/5">
                <h3 className="font-bold text-white mb-2">{c.title}</h3>
                <p className="text-gray-400 text-sm mb-3">{c.body}</p>
                {c.code && (
                  <pre className="code-block p-3 text-xs overflow-x-auto">
                    <code>{c.code}</code>
                  </pre>
                )}
              </div>
            ))}
          </div>

          {/* Key Points */}
          <div className="p-4 rounded-xl bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border border-cyan-500/20">
            <h3 className="font-bold mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-yellow-400" /> Key Takeaways
            </h3>
            <ul className="space-y-2">
              {lesson.theory.keyPoints.map((kp, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                  <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                  <span>{kp}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Challenge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-strong rounded-2xl p-6 md:p-8 mb-6"
        >
          <div className="flex items-center gap-2 mb-4">
            <Target className="w-5 h-5 text-yellow-400" />
            <h2 className="text-xl font-bold">Challenge: {lesson.challenge.title}</h2>
          </div>
          <p className="text-gray-300 mb-4">{lesson.challenge.description}</p>
          <div className="flex items-center gap-2 mb-4 text-sm">
            <span className="px-2 py-1 rounded bg-yellow-500/10 text-yellow-300">
              🏆 +{lesson.challenge.xpReward} XP
            </span>
            {completed && (
              <span className="px-2 py-1 rounded bg-green-500/10 text-green-300 flex items-center gap-1">
                <CheckCircle className="w-3 h-3" /> Completed
              </span>
            )}
          </div>

          <SQLEditor
            initialQuery={lesson.challenge.starterCode}
            expectedSolution={lesson.challenge.solution}
            expectedColumns={lesson.challenge.expectedColumns}
            onCorrect={handleCorrect}
            hint={lesson.challenge.hint}
          />
        </motion.div>

        {/* Practice Questions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass rounded-2xl p-6 md:p-8 mb-6"
        >
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            🧠 Quick Check
          </h2>
          <div className="space-y-3">
            {lesson.practice.map((q, i) => (
              <PracticeQ key={i} question={q.question} answer={q.answer} />
            ))}
          </div>
        </motion.div>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          {prevLesson ? (
            <Link
              to={`/lesson/${prevLesson.id}`}
              className="flex items-center gap-2 px-4 py-2 rounded-lg glass hover:border-cyan-500/40 transition"
            >
              <ArrowLeft className="w-4 h-4" /> Previous
            </Link>
          ) : <div />}
          {nextLesson && (completed || user.completedLessons.includes(lesson.id)) ? (
            <Link
              to={`/lesson/${nextLesson.id}`}
              className="flex items-center gap-2 px-5 py-2 rounded-lg btn-primary text-white font-semibold"
            >
              Next Lesson <ArrowRight className="w-4 h-4" />
            </Link>
          ) : nextLesson ? (
            <div className="text-sm text-gray-500 flex items-center gap-2">
              Complete challenge to unlock next →
            </div>
          ) : (
            <Link to="/dashboard" className="flex items-center gap-2 px-5 py-2 rounded-lg btn-primary text-white font-semibold">
              🏆 Finish Course
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

function PracticeQ({ question, answer }: { question: string; answer: string }) {
  const [show, setShow] = useState(false);
  return (
    <div className="p-4 rounded-xl bg-black/30 border border-white/5">
      <div className="font-semibold text-white mb-2">{question}</div>
      {show ? (
        <div className="text-sm text-green-300 p-2 rounded bg-green-500/10 border border-green-500/20">
          ✓ {answer}
        </div>
      ) : (
        <button
          onClick={() => setShow(true)}
          className="text-sm text-cyan-400 hover:underline"
        >
          Show Answer →
        </button>
      )}
    </div>
  );
}
