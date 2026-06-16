import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="pt-28 pb-16 sm:pt-32 sm:pb-20 flex flex-col items-center text-center w-full">
      <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 leading-[1.1] mb-4 transition-colors duration-300">
        Hi there.
      </h1>

      <p className="font-serif text-lg sm:text-xl md:text-2xl font-medium italic text-emerald-700 dark:text-emerald-400 mb-6">
        Smart Contract Engineer & Community Builder
      </p>

      <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-light mb-8 max-w-xl">
        Designing secure decentralized applications and creating impact at the intersection of technology, art, and communication.
      </p>

      <a
        href="#contact"
        className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white font-mono text-xs font-bold tracking-widest uppercase rounded-2xl transition-all shadow-sm hover:shadow-md"
      >
        let’s connect <ArrowRight className="w-3.5 h-3.5" />
      </a>
    </section>
  );
}
