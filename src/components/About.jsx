import React from 'react';
import { Sparkles, Terminal, Code } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-12 border-b border-slate-100 dark:border-slate-800/60 scroll-mt-20 w-full">
      <div className="flex items-baseline justify-between mb-8 border-b border-emerald-100/50 dark:border-emerald-950/20 pb-3">
        <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-emerald-700 dark:text-emerald-400 font-semibold">01 / Profile</span>
        <span className="font-mono text-[9px] sm:text-[10px] text-slate-400">Biography</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        <div className="md:col-span-1">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-slate-900 dark:text-slate-100 leading-tight">
            Engineering products at the intersection of tech & human connection.
          </h2>
        </div>
        
        <div className="md:col-span-2 flex flex-col gap-6 text-slate-700 dark:text-slate-300 md:border-l md:border-emerald-500/10 md:pl-8">
          <p className="font-sans text-xs sm:text-sm md:text-base leading-relaxed font-light">
            Hi! I'm an engineer by profession and an artist and creative thinker by passion. With over 3 years of experience in Web3 and community building, I am passionate about fostering communities, embracing new technologies, and always up for intriguing conversations. 
          </p>

          <p className="font-sans text-xs sm:text-sm md:text-base leading-relaxed font-light">
            Currently pursuing my Bachelor of Technology in Electrical and Electronics Engineering (2021-2025) at **Government Engineering College, Thrissur**, I specialize in writing smart contracts and organizing Web3 developer programs. For me, the most fascinating space is the intersection of technology and communication.
          </p>
        </div>
      </div>
    </section>
  );
}
