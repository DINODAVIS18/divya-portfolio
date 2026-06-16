import { Mail, Phone, Linkedin, Github } from 'lucide-react';

const XIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export default function Contact() {
  return (
    <section id="contact" className="pt-14 pb-4 scroll-mt-20 w-full">
      <div className="flex flex-col gap-4 mb-8 border-b border-slate-200/60 dark:border-slate-700/60 pb-4">
        <div>
          <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-emerald-700 dark:text-emerald-400 font-semibold">05 / Contact</span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-serif font-semibold text-slate-900 dark:text-slate-100 leading-tight">Let's work together.</h2>
        </div>
        <p className="max-w-2xl text-slate-600 dark:text-slate-300 text-base leading-8">
          I'm always open to conversations about Web3 projects, community initiatives, hackathons, or just geeking out about blockchain. Drop a message — I'd love to connect.
        </p>
      </div>

      {/* Email + Phone cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <a href="mailto:vdivyavaralakshmi@gmail.com"
          className="flex items-center gap-4 p-5 bg-white dark:bg-slate-900/85 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl shadow-sm hover:shadow-md hover:bg-emerald-50/20 dark:hover:bg-slate-800/50 hover:border-emerald-500/30 dark:hover:border-emerald-500/30 transition-all">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-300">
            <Mail className="w-5 h-5" />
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-slate-400 dark:text-slate-500">Email</p>
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Mail me</p>
            <p className="text-xs text-slate-500 mt-0.5">vdivyavaralakshmi@gmail.com</p>
          </div>
        </a>

        <a href="tel:+917695022991"
          className="flex items-center gap-4 p-5 bg-white dark:bg-slate-900/85 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl shadow-sm hover:shadow-md hover:bg-emerald-50/20 dark:hover:bg-slate-800/50 hover:border-emerald-500/30 dark:hover:bg-emerald-500/30 transition-all">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-300">
            <Phone className="w-5 h-5" />
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-slate-400 dark:text-slate-500">Phone</p>
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Call me</p>
            <p className="text-xs text-slate-500 mt-0.5">(+91) 76950 22991</p>
          </div>
        </a>
      </div>

      {/* Social buttons - full width always in a row */}
      <div className="flex gap-3 w-full">
        {[
          { label: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com/in/v-divya-vara-lakshmi-67611624b/' },
          { label: 'GitHub',   icon: Github,   href: 'https://github.com/Vdivya15' },
          { label: 'Twitter',  icon: XIcon,    href: 'https://x.com/divyavaralaxmi' },
        ].map(({ label, icon: Icon, href }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer"
            className="flex-1 flex flex-col items-center justify-center gap-2 py-4 px-3 border border-slate-200 dark:border-slate-700 rounded-2xl bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-emerald-500 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/20 transition-all shadow-sm">
            <Icon className="w-5 h-5" />
            <span className="text-xs font-medium">{label}</span>
          </a>
        ))}
      </div>
    </section>
  );
}