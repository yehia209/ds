/**
 * About Page - Yehia Khalaf Portfolio + Info
 */

import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Code2, Award, Sparkles, Heart } from 'lucide-react';
import { MessageCircle } from 'lucide-react';
import { LinkedinIcon, FacebookIcon, TableauIcon, TikTokIcon } from '../components/SocialIcons';

const socials = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/yehia-khalaf-5b98443a2', icon: LinkedinIcon, color: 'from-blue-600 to-blue-700', handle: 'yehia-khalaf' },
  { name: 'Tableau Public', href: 'https://share.google/1xIgSgVUR512y8cIu', icon: TableauIcon, color: 'from-cyan-500 to-blue-600', handle: 'yehia.khalaf' },
  { name: 'Facebook', href: 'https://www.facebook.com/share/1ChXyLywSz/', icon: FacebookIcon, color: 'from-blue-500 to-blue-600', handle: 'Yehia Khalaf' },
  { name: 'WhatsApp', href: 'https://wa.me/201028056862', icon: MessageCircle, color: 'from-green-500 to-emerald-600', handle: '+20 102 805 6862' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@yehiakhalaf5', icon: TikTokIcon, color: 'from-pink-500 to-purple-600', handle: '@yehiakhalaf5' },
];

export default function About() {
  const skills = [
    'SQL Server', 'T-SQL', 'Database Design', 'Data Analysis',
    'Python', 'Tableau', 'Power BI', 'Excel',
    'HTML/CSS', 'JavaScript', 'React', 'Git',
  ];

  const journey = [
    { year: 'Present', title: 'FCSAI Student', desc: 'Faculty of Computer Science and AI — Beni Suef University' },
    { year: '2024', title: 'Data & SQL Focus', desc: 'Deep dive into SQL Server, data analysis, and database engineering' },
    { year: '2023', title: 'Started CS Journey', desc: 'Began university education with passion for problem-solving' },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong rounded-3xl p-8 md:p-12 relative overflow-hidden mb-8"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px]" />

          <div className="relative flex flex-col md:flex-row items-center gap-8">
            {/* Avatar */}
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring' }}
              className="relative"
            >
              <div className="w-40 h-40 md:w-48 md:h-48 rounded-3xl bg-gradient-to-br from-cyan-400 via-purple-500 to-pink-500 p-1 pulse-glow">
                <div className="w-full h-full rounded-3xl bg-black flex items-center justify-center">
                  <span className="text-7xl font-black text-gradient">YK</span>
                </div>
              </div>
              <div className="absolute -bottom-3 -right-3 glass-strong rounded-xl px-3 py-2 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-yellow-400" />
                <span className="text-xs font-bold">Founder</span>
              </div>
            </motion.div>

            {/* Info */}
            <div className="flex-1 text-center md:text-left">
              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-4xl md:text-5xl font-black mb-2 text-gradient"
              >
                Yehia Khalaf
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-lg text-gray-300 mb-2"
              >
                Computer Science Student · SQL Enthusiast
              </motion.p>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="flex flex-wrap justify-center md:justify-start gap-3 text-sm text-gray-400 mb-4"
              >
                <span className="flex items-center gap-1"><GraduationCap className="w-4 h-4" /> FCSAI Beni Suef University</span>
                <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> Egypt</span>
              </motion.div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-gray-400 leading-relaxed"
              >
                I'm passionate about databases, data analysis, and making learning fun.
                This platform is my way of sharing SQL knowledge in an interactive, gamified
                experience that helps students and professionals master SQL Server — from
                the basics to advanced topics.
              </motion.p>
            </div>
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Skills */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <Code2 className="w-5 h-5 text-cyan-400" />
              <h2 className="text-xl font-bold">Skills</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, i) => (
                <span
                  key={i}
                  className="px-3 py-1.5 rounded-lg bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border border-cyan-500/20 text-sm text-cyan-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Journey */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <Award className="w-5 h-5 text-purple-400" />
              <h2 className="text-xl font-bold">Journey</h2>
            </div>
            <div className="space-y-4">
              {journey.map((j, i) => (
                <div key={i} className="relative pl-4 border-l-2 border-cyan-500/30">
                  <div className="absolute -left-1.5 top-1 w-2.5 h-2.5 rounded-full bg-cyan-400" />
                  <div className="text-xs text-cyan-400 font-semibold">{j.year}</div>
                  <div className="font-semibold text-white">{j.title}</div>
                  <div className="text-sm text-gray-400">{j.desc}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <Heart className="w-5 h-5 text-pink-400" />
              <h2 className="text-xl font-bold">Mission</h2>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              To make SQL learning <span className="text-cyan-400">fun, interactive, and practical</span>.
              No boring textbooks — just real challenges, real queries, and real growth.
            </p>
            <p className="text-gray-400 text-sm leading-relaxed">
              Built this academy with love for students, career changers, and anyone
              who wants to master <span className="text-purple-400">SQL Server</span>.
            </p>
          </motion.div>
        </div>

        {/* Connect */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 glass-strong rounded-3xl p-8 md:p-12"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-2">Let's <span className="text-gradient">Connect</span></h2>
            <p className="text-gray-400">Find me on these platforms</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {socials.map((s, i) => (
              <motion.a
                key={i}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.03, y: -4 }}
                className="glass rounded-xl p-5 flex items-center gap-4 interactive-card group"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center group-hover:scale-110 transition`}>
                  <s.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-white">{s.name}</div>
                  <div className="text-xs text-gray-400">{s.handle}</div>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Signature */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 text-center py-8 glass rounded-2xl"
        >
          <p className="text-gray-400 flex items-center justify-center gap-2 text-sm">
            Designed & Developed with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> by <span className="text-cyan-400 font-bold">Yehia Khalaf</span>
          </p>
          <p className="text-xs text-gray-500 mt-2">© 2026 Yehia Khalaf — All Rights Reserved</p>
        </motion.div>
      </div>
    </div>
  );
}
