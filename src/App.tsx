/**
 * ============================================================
 * Yehia Khalaf SQL Academy - Main App
 * Routes, Layout, User Context
 * ============================================================
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { UserProvider } from './context/UserContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import XPNotification from './components/XPNotification';
import Home from './pages/Home';
import Learn from './pages/Learn';
import Lesson from './pages/Lesson';
import Playground from './pages/Playground';
import Interview from './pages/Interview';
import Dashboard from './pages/Dashboard';
import About from './pages/About';
import Contact from './pages/Contact';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Show loading screen for 1.8 seconds
    const timer = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <UserProvider>
      <BrowserRouter>
        <LoadingScreen show={loading} />
        <XPNotification />
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/learn" element={<Learn />} />
              <Route path="/lesson/:id" element={<Lesson />} />
              <Route path="/playground" element={<Playground />} />
              <Route path="/interview" element={<Interview />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </UserProvider>
  );
}
