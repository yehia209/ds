/**
 * Contact Page - Social links and contact info
 */

import { motion } from 'framer-motion';
import { Mail, MessageCircle, MapPin, Send, Copy, CheckCircle, Download, Heart } from 'lucide-react';
import { useState } from 'react';
import { LinkedinIcon, FacebookIcon, TableauIcon, TikTokIcon } from '../components/SocialIcons';

export default function Contact() {
  const [copied, setCopied] = useState('');

  const copyText = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(''), 2000);
  };

  const contacts = [
    {
      name: 'LinkedIn',
      handle: 'yehia-khalaf',
      href: 'https://www.linkedin.com/in/yehia-khalaf-5b98443a2',
      icon: LinkedinIcon,
      color: 'from-blue-600 to-blue-700',
      description: 'Professional network & career updates',
    },
    {
      name: 'WhatsApp',
      handle: '+20 102 805 6862',
      href: 'https://wa.me/201028056862',
      icon: MessageCircle,
      color: 'from-green-500 to-emerald-600',
      description: 'Quick direct message',
      copy: '+201028056862',
    },
    {
      name: 'Tableau Public',
      handle: 'yehia.khalaf',
      href: 'https://share.google/1xIgSgVUR512y8cIu',
      icon: TableauIcon,
      color: 'from-cyan-500 to-blue-600',
      description: 'Data visualization portfolio',
    },
    {
      name: 'Facebook',
      handle: 'Yehia Khalaf',
      href: 'https://www.facebook.com/share/1ChXyLywSz/',
      icon: FacebookIcon,
      color: 'from-blue-500 to-blue-600',
      description: 'Connect socially',
    },
    {
      name: 'TikTok',
      handle: '@yehiakhalaf5',
      href: 'https://www.tiktok.com/@yehiakhalaf5',
      icon: TikTokIcon,
      color: 'from-pink-500 to-purple-600',
      description: 'Short tech content',
    },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-pink-500/30 mb-4">
            <Send className="w-4 h-4 text-pink-400" />
            <span className="text-sm text-pink-300">Let's Connect</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black mb-4">
            Get in <span className="text-gradient">Touch</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Have questions about the academy? Want to collaborate? Reach out through any of these channels.
          </p>
        </motion.div>

        {/* Main Contact Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-strong rounded-3xl p-6 md:p-10 mb-8 relative overflow-hidden"
        >
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-cyan-500/10 rounded-full blur-[100px]" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-purple-500/10 rounded-full blur-[100px]" />

          <div className="relative flex flex-col md:flex-row items-center gap-8">
            <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-cyan-400 via-purple-500 to-pink-500 p-1 flex-shrink-0">
              <div className="w-full h-full rounded-2xl bg-black flex items-center justify-center">
                <span className="text-4xl font-black text-gradient">YK</span>
              </div>
            </div>
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-3xl font-bold mb-2">Yehia Khalaf</h2>
              <p className="text-gray-400 mb-3">Computer Science Student · Founder of SQL Academy</p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start text-sm text-gray-400">
                <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> Beni Suef, Egypt</span>
                <span className="flex items-center gap-1"><Mail className="w-4 h-4" /> Open to opportunities</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {contacts.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 + 0.2 }}
              whileHover={{ y: -4 }}
              className="glass rounded-2xl p-5 interactive-card group"
            >
              <div className="flex items-start gap-4">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition`}>
                  <c.icon className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-lg">{c.name}</h3>
                  <p className="text-xs text-gray-400 mb-2">{c.description}</p>
                  <div className="text-sm text-cyan-400 font-mono truncate mb-3">{c.handle}</div>
                  <div className="flex gap-2">
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-lg btn-primary text-white text-sm font-semibold"
                    >
                      Visit →
                    </a>
                    {c.copy && (
                      <button
                        onClick={() => copyText(c.copy!, c.name)}
                        className="px-3 py-1.5 rounded-lg glass border border-white/10 hover:border-cyan-500/40 text-sm flex items-center gap-1 transition"
                      >
                        {copied === c.name ? (
                          <><CheckCircle className="w-3 h-3 text-green-400" /> Copied</>
                        ) : (
                          <><Copy className="w-3 h-3" /> Copy</>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Download CV Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-strong rounded-2xl p-6 md:p-8 text-center neon-border"
        >
          <Download className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Download My CV</h2>
          <p className="text-gray-400 mb-5">Get a full overview of my skills, experience, and projects</p>
          <button
            onClick={() => alert('CV download coming soon! Connect via LinkedIn for now.')}
            className="btn-primary px-6 py-3 rounded-xl text-white font-semibold inline-flex items-center gap-2"
          >
            <Download className="w-4 h-4" /> Download CV (PDF)
          </button>
        </motion.div>

        {/* Footer Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center text-sm text-gray-500 mt-10 flex items-center justify-center gap-2"
        >
          Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> by Yehia Khalaf
        </motion.p>
      </div>
    </div>
  );
}
