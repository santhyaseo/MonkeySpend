import { motion } from 'framer-motion';
import { STORE_URLS } from '../data/siteData';
import { trackStoreClick } from '../lib/api';

interface StoreBadgesProps {
  placement: string;
  variant?: 'dark' | 'light';
  size?: 'md' | 'sm';
  className?: string;
}

export function StoreBadges({ placement, variant = 'dark', size = 'md', className = '' }: StoreBadgesProps) {
  const isLight = variant === 'light';
  const baseClass = isLight
    ? 'bg-white text-ink hover:bg-brand-50 border border-white/20 shadow-md'
    : 'bg-brand-950 text-white hover:bg-brand-900 border border-brand-900 shadow-soft';

  const padClass = size === 'sm' ? 'px-3.5 py-2 gap-2.5' : 'px-4 py-2.5 gap-3';

  return (
    <div className={`flex flex-col xs:flex-row sm:flex-row flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-2.5 sm:gap-3 w-full sm:w-auto ${className}`}>
      <motion.a
        whileHover={{ y: -3, scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 400, damping: 24 }}
        href={STORE_URLS.playstore}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackStoreClick('playstore', placement)}
        className={`animate-shimmer inline-flex items-center justify-center sm:justify-start rounded-xl transition-colors ${baseClass} ${padClass}`}
        aria-label="Get MonkeySpend on Google Play"
      >
        <svg viewBox="0 0 24 24" className={size === 'sm' ? 'w-5 h-5 flex-shrink-0' : 'w-6 h-6 flex-shrink-0'} fill="none">
          <path d="M3.5 2.7c-.3.3-.5.8-.5 1.4v15.8c0 .6.2 1.1.5 1.4l.1.1L12.5 12v-.1L3.6 2.6l-.1.1z" fill="#32BBFF" />
          <path d="M15.5 15l-3-3v-.1l3-3 .1.1 3.5 2c1 .6 1 1.5 0 2.1l-3.5 2-.1-.1z" fill="#FFBC00" />
          <path d="M15.6 15L12.5 12 3.5 21c.3.4.9.4 1.6 0l10.5-6z" fill="#FF4444" />
          <path d="M15.6 9L5.1 3C4.4 2.6 3.8 2.6 3.5 3l9 9 3.1-3z" fill="#00E676" />
        </svg>
        <div className="flex flex-col leading-none text-left">
          <span className={`text-[10px] uppercase tracking-wider ${isLight ? 'text-ink-muted' : 'text-white/75'}`}>
            Get it on
          </span>
          <span className={`${size === 'sm' ? 'text-xs' : 'text-sm'} font-semibold mt-0.5`}>Google Play</span>
        </div>
      </motion.a>

      <motion.a
        whileHover={{ y: -3, scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 400, damping: 24 }}
        href={STORE_URLS.appstore}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackStoreClick('appstore', placement)}
        className={`animate-shimmer inline-flex items-center justify-center sm:justify-start rounded-xl transition-colors ${baseClass} ${padClass}`}
        aria-label="Download MonkeySpend on the App Store"
      >
        <svg viewBox="0 0 24 24" className={`${size === 'sm' ? 'w-5 h-5' : 'w-6 h-6'} fill-current flex-shrink-0`}>
          <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
        </svg>
        <div className="flex flex-col leading-none text-left">
          <span className={`text-[10px] uppercase tracking-wider ${isLight ? 'text-ink-muted' : 'text-white/75'}`}>
            Download on the
          </span>
          <span className={`${size === 'sm' ? 'text-xs' : 'text-sm'} font-semibold mt-0.5`}>App Store</span>
        </div>
      </motion.a>
    </div>
  );
}
