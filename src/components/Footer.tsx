/**
 * Footer - Branding, Social Links, Copyright
 */

import { Link } from 'react-router-dom';
import { Database, MessageCircle, Heart } from 'lucide-react';

// Custom social icons (lucide-react doesn't have branded icons)
const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z"/>
  </svg>
);
const FacebookIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M22 12a10 10 0 10-11.6 9.9v-7H8v-3h2.4V9.8c0-2.4 1.4-3.7 3.6-3.7 1 0 2 .2 2 .2v2.3h-1.2c-1.2 0-1.5.7-1.5 1.5V12h2.6l-.4 3h-2.2v7A10 10 0 0022 12z"/>
  </svg>
);
const TableauIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 8.5a3.5 3.5 0 110 7 3.5 3.5 0 010-7zM7 12a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zm13 0a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zm-8-5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zm0 10a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zm8-10a1 1 0 11-2 0 1 1 0 012 0zm0 10a1 1 0 11-2 0 1 1 0 012 0zM5 7a1 1 0 11-2 0 1 1 0 012 0zm0 10a1 1 0 11-2 0 1 1 0 012 0zm8-13.5a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm0 17a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"/>
  </svg>
);
const TikTokIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.6 6.3a4.9 4.9 0 01-3-1 4.7 4.7 0 01-1.9-3.3h-3.2v12.8a2.6 2.6 0 01-4.8 1.4 2.6 2.6 0 014.1-3V9.9a5.8 5.8 0 00-.5-.1 5.7 5.7 0 00-1.6 11.3 5.7 5.7 0 006.8-5.6V9.4a8 8 0 004.1 1.1V7.4a5 5 0 01-.1-1.1z"/>
  </svg>
);

export default function Footer() {
  const socials = [
    { href: 'https://www.linkedin.com/in/yehia-khalaf-5b98443a2', icon: LinkedinIcon, label: 'LinkedIn', color: 'hover:text-blue-400' },
    { href: 'https://share.google/1xIgSgVUR512y8cIu', icon: TableauIcon, label: 'Tableau', color: 'hover:text-cyan-400' },
    { href: 'https://www.facebook.com/share/1ChXyLywSz/', icon: FacebookIcon, label: 'Facebook', color: 'hover:text-blue-500' },
    { href: 'https://wa.me/201028056862', icon: MessageCircle, label: 'WhatsApp', color: 'hover:text-green-400' },
    { href: 'https://www.tiktok.com/@yehiakhalaf5', icon: TikTokIcon, label: 'TikTok', color: 'hover:text-pink-400' },
  ];

  return (
    <footer className="mt-20 border-t border-white/5 bg-black/40 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center">
                <Database className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="font-bold text-lg text-gradient">Yehia Khalaf SQL Academy</div>
                <div className="text-xs text-gray-400">Learn SQL the fun way</div>
              </div>
            </div>
            <p className="text-sm text-gray-400 max-w-md leading-relaxed">
              An interactive learning platform designed to take you from zero to SQL pro.
              Built with passion by <span className="text-cyan-400 font-semibold">Yehia Khalaf</span>,
              Computer Science student at Beni Suef University.
            </p>
            <div className="flex gap-3 mt-5">
              {socials.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 transition-all hover:scale-110 hover:border-white/30 ${s.color}`}
                  aria-label={s.label}
                >
                  <s.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-sm mb-4 text-white">Learn</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/learn" className="text-gray-400 hover:text-cyan-400 transition-colors">All Levels</Link></li>
              <li><Link to="/playground" className="text-gray-400 hover:text-cyan-400 transition-colors">SQL Playground</Link></li>
              <li><Link to="/interview" className="text-gray-400 hover:text-cyan-400 transition-colors">Interview Questions</Link></li>
              <li><Link to="/dashboard" className="text-gray-400 hover:text-cyan-400 transition-colors">Dashboard</Link></li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="font-semibold text-sm mb-4 text-white">Connect</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="text-gray-400 hover:text-cyan-400 transition-colors">About Me</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-cyan-400 transition-colors">Contact</Link></li>
              <li>
                <a href="https://www.linkedin.com/in/yehia-khalaf-5b98443a2" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="https://wa.me/201028056862" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-400 text-center md:text-left">
            © 2026 <span className="text-cyan-400 font-semibold">Yehia Khalaf</span> — All Rights Reserved.
          </p>
          <p className="text-xs text-gray-500 flex items-center gap-1.5">
            Designed & Developed with <Heart className="w-3 h-3 text-red-500 fill-red-500" /> by Yehia Khalaf
          </p>
        </div>
      </div>
    </footer>
  );
}
