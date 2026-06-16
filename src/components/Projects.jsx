import React from 'react';
import { Github, ArrowUpRight } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'Decentra-Law',
      description: 'A decentralized application (dApp) designed to streamline and secure the process of acquiring BAR Council licenses. The platform enables on-chain verification, rectification, and issuance of legal documents, reducing manual intervention and increasing transparency in the legal licensing system.',
      tags: ['Solidity', 'JavaScript', 'HTML', 'CSS'],
      gitLink: 'https://github.com/Adhil523/Decentra-Law',
      demoLink: 'https://www.youtube.com/watch?v=fmSOO1MSxD0&feature=youtu.be',
    },
    {
      title: '.Arike',
      description: '.Arike is a privacy-focused platform that simplifies hackathon participation through secure identity verification and seamless team-building. It uses Anon Aadhaar to verify user eligibility without revealing personal details, ensuring safe and trusted collaboration. Users can connect, form teams, and rate peers anonymously—creating a secure, transparent, and efficient hackathon experience.',
      tags: ['Solidity', 'React', 'Anon Aadhaar', 'BASE', 'Akave', 'Citrea', 'Python'],
      gitLink: 'https://github.com/Ash-394/EthIndia2024',
      demoLink: 'https://www.youtube.com/watch?v=UiKmVq077ak&feature=youtu.be',
    },
    {
      title: 'X-Dev',
      description: 'A blockchain-based evidence management system aimed at preventing tampering and manipulation of legal evidence in Indian courts. This decentralized application allows users to securely upload and store case-related evidence linked to a unique case number, ensuring immutability and transparency throughout the judicial process.',
      tags: ['TypeScript', 'JavaScript', 'Solidity', 'CSS'],
    }
  ];

  return (
    <section id="projects" className="py-14 border-b border-slate-100 dark:border-slate-800/60 scroll-mt-20 w-full">
      <div className="flex items-baseline justify-between mb-8 border-b border-emerald-100/50 dark:border-emerald-950/20 pb-3">
        <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-emerald-700 dark:text-emerald-400 font-semibold">04 / Projects</span>
        <span className="font-mono text-[9px] sm:text-[10px] text-slate-400">Selected Builds</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((proj, idx) => (
          <div 
            key={idx}
            className="flex flex-col justify-between p-5 bg-white dark:bg-slate-900/40 border border-slate-200/60 dark:border-slate-800/80 hover:border-emerald-500/40 dark:hover:border-emerald-400/40 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/[0.02] transform hover:-translate-y-1.5 group"
          >
            <div>
              {/* Badges */}
              <div className="flex flex-wrap gap-1 mb-4">
                {proj.tags.map((tag, tIdx) => (
                  <span 
                    key={tIdx}
                    className="font-mono text-[9px] font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 px-2 py-0.5 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Title */}
              <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-slate-100 mb-2 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                {proj.title}
              </h3>

              {/* Description */}
              <p className="font-sans text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-light mb-5">
                {proj.description}
              </p>
            </div>

            {/* Links */}
            {(proj.gitLink || proj.demoLink) && (
              <div className="flex items-center gap-4 border-t border-slate-100 dark:border-slate-800/80 pt-3 mt-auto">
                {proj.demoLink && (
                  <a
                    href={proj.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-mono font-medium text-emerald-700 dark:text-emerald-400 hover:text-emerald-950 dark:hover:text-emerald-200 transition-colors"
                  >
                    demo <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                  </a>
                )}
                {proj.gitLink && (
                  <a
                    href={proj.gitLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-emerald-700 dark:text-emerald-400 hover:text-emerald-950 dark:hover:text-emerald-200 transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" /> github <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                  </a>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
