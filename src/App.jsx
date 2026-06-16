import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      return saved || 'light';
    }
    return 'light';
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#0B0F19] text-slate-900 dark:text-slate-100 transition-colors duration-300 relative overflow-x-hidden">
      
      {/* Navigation Header */}
      <Header theme={theme} toggleTheme={toggleTheme} />

      {/* Top Section: Hero with custom mint/emerald gradient background */}
      <div className="w-full border-b border-emerald-500/[0.04] dark:border-emerald-500/[0.02] relative overflow-hidden">
        {/* Light Mode Gradient Base */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#f0faf5] via-[#f7fcf9] to-white opacity-100 dark:opacity-0 transition-opacity duration-350 z-0"></div>
        {/* Dark Mode Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#061b14] via-[#092119]/50 to-[#0B0F19] opacity-0 dark:opacity-100 transition-opacity duration-350 z-0"></div>

        {/* Premium background mesh glow blobs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none overflow-hidden z-0">
          <div className="absolute top-[-10%] left-[25%] w-[45%] h-[60%] rounded-full bg-emerald-400/10 dark:bg-emerald-500/5 blur-[120px] animate-pulse duration-[10s]"></div>
          <div className="absolute top-[10%] right-[20%] w-[35%] h-[50%] rounded-full bg-teal-400/8 dark:bg-emerald-600/5 blur-[100px] animate-pulse duration-[8s]"></div>
        </div>

        {/* Hero inside the colored container */}
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <Hero />
        </div>
      </div>

      {/* Profile / About — neutral white background */}
      <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
        <About />
      </div>

      {/* ── Skills — Solid soft green background ── */}
      <div className="w-full relative overflow-hidden bg-emerald-50/25 dark:bg-emerald-950/10 border-y border-emerald-500/[0.03] dark:border-emerald-500/[0.015]">
        {/* Soft glow blobs for depth */}
        
        
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <Skills />
        </div>
      </div>

      {/* Experience — neutral background */}
      <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
        <Experience />
      </div>

      {/* ── Projects — Solid soft green background ── */}
      <div className="w-full relative overflow-hidden bg-emerald-50/25 dark:bg-emerald-950/10 border-y border-emerald-500/[0.03] dark:border-emerald-500/[0.015]">
        {/* Soft glow blobs for depth */}
      

        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <Projects />
        </div>
      </div>

      {/* Contact & Footer — neutral bottom */}
      <div className="max-w-6xl mx-auto px-6 pb-4 w-full relative z-10">
        <Contact />
        <Footer />
      </div>
    </div>
  );
}
