import React from 'react';

export default function Skills() {
  const coreSkills = [
    'Solidity', 'TypeScript', 'JavaScript', 'Python', 'C', 'Java', 'MySQL', 
    'Blockchain', 'Object Oriented Programming', 'GitHub', 'VS Code', 'Figma'
  ];

  return (
    <section id="skills" className="py-14 border-b border-slate-100 dark:border-slate-800/60 scroll-mt-20 w-full">
      <div className="flex items-baseline justify-between mb-8 border-b border-emerald-100/50 dark:border-emerald-950/20 pb-3">
        <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-emerald-700 dark:text-emerald-400 font-semibold">02 / Skills</span>
        <span className="font-mono text-[9px] sm:text-[10px] text-slate-400">Toolkit</span>
      </div>

      <div className="flex flex-wrap justify-center gap-2">
        {coreSkills.map((skill, idx) => (
          <span 
            key={idx}
            className="font-mono text-xs text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900/40 border border-slate-200/60 dark:border-slate-800/80 px-3.5 py-1.5 rounded-lg hover:border-emerald-500/40 dark:hover:border-emerald-400/40 hover:text-emerald-700 dark:hover:text-emerald-400 hover:bg-emerald-50/30 dark:hover:bg-emerald-950/25 transition-all duration-250 transform hover:-translate-y-[1px] hover:scale-105 cursor-default shadow-sm hover:shadow-emerald-500/[0.05]"
          >
            {skill.toLowerCase()}
          </span>
        ))}
      </div>
    </section>
  );
}
