import React from 'react';
import { Trophy, Award, Users, Code } from 'lucide-react';

export default function Experience() {
  const majorTimeline = [
    {
      type: 'achievement',
      title: 'EthIndia 2023 - Top 10 Rank',
      org: 'EthIndia / Scroll L2',
      date: '2023',
      details: "Contributed to Decentra-Law's achievement of a Top 10 position at the esteemed EthIndia grand arena for the 'Best Use of Scroll', showcasing expertise in layer-2 blockchain applications.",
      icon: <Trophy className="w-4.5 h-4.5 text-amber-600 dark:text-amber-400" />
    },
    {
      type: 'role',
      title: 'Kerala Chapter Lead',
      org: 'The Phoenix Guild (TPG)',
      date: '2022 - Present',
      details: 'Actively contributing to diversity and inclusion in Web3 by organizing and conducting events such as Women in Web3, Road to EthIndia, and Solidity Bootcamp. Partnered with Shardeum to conduct developer workshops.',
      icon: <Users className="w-4.5 h-4.5 text-emerald-600 dark:text-emerald-400" />
    },
    {
      type: 'role',
      title: 'Operation Lead',
      org: 'Google Developer Student Club (GDSC)',
      date: '2023 - 2024',
      details: 'Directed student operations, managed technical workshop roadmaps, and spearheaded cooperative developer meetups on campus.',
      icon: <Code className="w-4.5 h-4.5 text-blue-600 dark:text-blue-400" />
    },
    {
      type: 'achievement',
      title: 'Bangalore Web3 Hackathon Winner',
      org: 'The Phoenix Guild Bangalore',
      date: '2022',
      details: 'Secured the 1st prize in the StarkWare & IPFS developer track. Developed and deployed decentralized solutions using Cairo and decentralized storage.',
      icon: <Award className="w-4.5 h-4.5 text-rose-600 dark:text-rose-400" />
    }
  ];

  return (
    <section id="experience" className="py-12 border-b border-slate-100 dark:border-slate-800/60 scroll-mt-20 max-w-4xl mx-auto w-full">
      <div className="flex items-baseline justify-between mb-8 border-b border-emerald-100/50 dark:border-emerald-950/20 pb-3">
        <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-emerald-700 dark:text-emerald-400 font-semibold">03 / Experience & Wins</span>
        <span className="font-mono text-[9px] sm:text-[10px] text-slate-400">Timeline</span>
      </div>

      <div className="flex flex-col gap-6 relative before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-[1.5px] before:bg-gradient-to-b before:from-emerald-500/30 before:via-slate-100 dark:before:via-slate-800/60 before:to-emerald-500/20">
        {majorTimeline.map((item, idx) => (
          <div key={idx} className="flex gap-4 relative group">
            {/* Icon Node */}
            <div className="z-10 flex-shrink-0 flex items-center justify-center w-10 h-10 bg-white dark:bg-[#0B0F19] border border-slate-200 dark:border-slate-850 rounded-full group-hover:border-emerald-500 dark:group-hover:border-emerald-400 group-hover:shadow-md group-hover:shadow-emerald-500/10 transition-all duration-300">
              {item.icon}
            </div>

            {/* Content Card */}
            <div className="flex-1 p-5 bg-white dark:bg-slate-900/40 border border-slate-200/60 dark:border-slate-800/80 hover:border-emerald-500/30 dark:hover:border-emerald-400/30 rounded-xl hover:-translate-y-[2px] hover:shadow-md hover:shadow-emerald-500/[0.01] dark:hover:shadow-none transition-all duration-300">
              <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 mb-1">
                <h3 className="font-serif text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">
                  {item.title}
                </h3>
                <span className="font-mono text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 font-semibold">{item.date}</span>
              </div>
              
              <h4 className="font-sans text-xs text-emerald-700 dark:text-emerald-400 font-medium mb-2">
                {item.org}
              </h4>
              
              <p className="font-sans text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-light">
                {item.details}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
