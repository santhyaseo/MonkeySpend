import { Link } from 'react-router-dom';

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link to="/" className="inline-flex items-center gap-2.5 group focus:outline-none">
      <div className="w-9 h-9 rounded-xl bg-brand-600 flex items-center justify-center shadow-soft transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 10c0-3.3 3.1-6 7-6s7 2.7 7 6v2.5c0 4-3.1 7.5-7 7.5s-7-3.5-7-7.5V10z" />
          <path d="M3 10.5c0-1.1.9-2 2-2M19 8.5c1.1 0 2 .9 2 2" />
          <path d="M9.5 11h.01M14.5 11h.01" strokeWidth="2.6" />
          <path d="M9.5 15c.7.7 1.6 1 2.5 1s1.8-.3 2.5-1" />
        </svg>
      </div>
      <span className={`font-display font-bold text-lg tracking-tight ${dark ? 'text-white' : 'text-ink'}`}>
        Monkey<span className={dark ? 'text-brand-300' : 'text-brand-600'}>Spend</span>
      </span>
    </Link>
  );
}
