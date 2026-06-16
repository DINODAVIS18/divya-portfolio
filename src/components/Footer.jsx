import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full py-8 border-t border-slate-100 dark:border-slate-800/60 mt-4">
      <div className="flex flex-col items-center gap-3 text-center font-mono text-[9px] sm:text-[10px] text-slate-400">
        <p>© {new Date().getFullYear()} V. Divya Vara Lakshmi. All rights reserved.</p>
      </div>
    </footer>
  );
}
