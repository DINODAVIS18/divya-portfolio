import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react';

export default function Header({ theme, toggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      setPastHero(window.scrollY > 220); // Triggers at the halfway mark of the Hero section
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out ${
      scrolled 
        ? (pastHero 
            ? 'bg-white/95 dark:bg-[#0B0F19]/95 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/40 shadow-sm py-3' 
            : 'bg-[#f0faf5]/90 dark:bg-[#061b14]/90 backdrop-blur-md border-b border-emerald-500/15 dark:border-emerald-400/15 shadow-sm shadow-emerald-500/[0.02] py-3')
        : (isOpen 
            ? 'bg-[#f0faf5] dark:bg-[#061b14] border-b border-emerald-500/10 dark:border-emerald-400/10 py-3' 
            : 'bg-transparent py-5')
    }`}>
      {/* Neon glowing line at the bottom of the header when scrolled */}
      <div className={`absolute bottom-0 left-0 h-[1.5px] bg-gradient-to-r from-transparent via-emerald-500/30 dark:via-emerald-400/30 to-transparent w-full transition-opacity duration-300 ${
        scrolled ? 'opacity-100' : 'opacity-0'
      }`}></div>

      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Brand */}
        <a href="#" className="text-lg font-serif font-semibold tracking-tight text-slate-950 dark:text-slate-100">
          V. Divya Vara Lakshmi
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100 transition-colors relative group py-1 capitalize"
            >
              {link.name.toLowerCase()}
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-emerald-600 dark:bg-emerald-400 transition-all duration-200 group-hover:w-full"></span>
            </a>
          ))}
          
          <div className="h-4 w-[1px] bg-slate-200 dark:bg-slate-800"></div>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="p-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-xl transition-all"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <a
            href="mailto:vdivyavaralakshmi@gmail.com"
            className="inline-flex items-center gap-1 text-[10px] font-mono font-bold tracking-wider uppercase text-emerald-700 dark:text-emerald-400 hover:text-white dark:hover:text-slate-950 border border-emerald-200 dark:border-emerald-800/80 hover:bg-emerald-700 dark:hover:bg-emerald-400 hover:border-emerald-700 bg-emerald-50/50 dark:bg-emerald-950/20 rounded-lg px-3.5 py-1.5 transition-all"
          >
            email <ArrowUpRight className="w-3 h-3" />
          </a>
        </nav>

        {/* Mobile Nav Toggle */}
        <div className="flex items-center gap-3 md:hidden">
          {/* Mobile Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg transition-all"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="text-slate-900 dark:text-slate-100 hover:text-emerald-600 dark:hover:text-emerald-400 focus:outline-none transition-colors"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="w-5.5 h-5.5" /> : <Menu className="w-5.5 h-5.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      <div className={`md:hidden absolute top-full left-0 w-full z-40 transition-all duration-200 ease-in-out ${
        isOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'
      }`}>
        <div className="mx-4 mt-3 overflow-hidden rounded-[2rem] border border-white/80 bg-white/90 shadow-2xl shadow-slate-900/10 backdrop-blur-3xl backdrop-saturate-150 dark:border-slate-700/80 dark:bg-slate-950/85 dark:backdrop-blur-3xl dark:backdrop-saturate-150">
          <nav className="px-6 py-6 flex flex-col gap-4">
            {navLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`font-serif text-xl text-slate-900 dark:text-slate-100 hover:text-emerald-600 dark:hover:text-emerald-400 transition-all duration-300 ease-out py-0.5 capitalize ${
                  isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
                } ${['delay-75','delay-100','delay-150','delay-200','delay-250'][index]}`}
              >
                {link.name.toLowerCase()}
              </a>
            ))}
            <a
              href="mailto:vdivyavaralakshmi@gmail.com"
              onClick={() => setIsOpen(false)}
              className="inline-flex items-center justify-center gap-2 mt-2 rounded-2xl border border-emerald-200 dark:border-emerald-800/80 bg-emerald-50/80 dark:bg-emerald-950/20 px-4 py-3 text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900 transition-all"
            >
              email
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
