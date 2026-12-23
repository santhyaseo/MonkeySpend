import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  CheckCircle2,
  CreditCard,
  Lock,
  PieChart,
  PlusCircle,
  Receipt,
  Sparkles,
  WifiOff,
} from 'lucide-react';
import { StoreBadges } from './StoreBadges';
import { PhoneMockup, ScreenType } from './PhoneMockup';
import { easeOutSmooth } from './MotionPrimitives';

const HERO_TABS: { id: ScreenType; label: string; sub: string; icon: typeof PlusCircle }[] = [
  { id: 'add', label: 'Add', sub: 'Log in 3 sec', icon: PlusCircle },
  { id: 'transactions', label: 'Track', sub: 'Clean timeline', icon: Receipt },
  { id: 'budgets', label: 'Budgets', sub: 'Daily safe spend', icon: PieChart },
  { id: 'accounts', label: 'Wallets', sub: '120+ currencies', icon: CreditCard },
  { id: 'insights', label: 'Insights', sub: 'Spending streaks', icon: BarChart3 },
];

const MARQUEE_ITEMS = [
  'Works 100% offline',
  '120+ currencies',
  'Zero ads forever',
  'No bank login needed',
  '3-second expense logging',
  'Private by default',
  'Free on Android & iOS',
  'Shared couple budgets',
];

export function HeroSection() {
  const [activeTab, setActiveTab] = useState<ScreenType>('add');
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveTab((prev) => {
        const idx = HERO_TABS.findIndex((t) => t.id === prev);
        return HERO_TABS[(idx + 1) % HERO_TABS.length].id;
      });
    }, 3400);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <section className="relative overflow-hidden hero-grid-bg pt-6 pb-12 sm:pt-10 sm:pb-16 lg:pt-14 lg:pb-18">
      {/* Infinite Breathing Ambient Background Orbs */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-brand-200/40 blur-3xl animate-breathe-orb" />
      <div
        className="pointer-events-none absolute top-16 -right-24 w-64 h-64 sm:w-96 sm:h-96 rounded-full bg-emerald-200/40 blur-3xl animate-breathe-orb"
        style={{ animationDelay: '3s' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Copy & Store Conversion CTAs */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: easeOutSmooth }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-200/80 text-brand-700 text-[11px] sm:text-xs font-semibold mb-4 sm:mb-5 animate-pulse-border"
            >
              <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
              Expense tracker &amp; budget app
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05, ease: easeOutSmooth }}
              className="text-[34px] sm:text-5xl lg:text-[58px] font-extrabold tracking-[-0.03em] leading-[1.06] text-ink"
            >
              Know where
              <br />
              your money went
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: easeOutSmooth }}
              className="mt-4 sm:mt-5 text-[15px] sm:text-lg text-ink-secondary leading-relaxed max-w-xl mx-auto lg:mx-0 px-1 sm:px-0"
            >
              Track daily expenses in seconds, set calm monthly budgets, and see your safe-to-spend balance
              instantly — without bank logins or clutter.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2, ease: easeOutSmooth }}
              className="mt-6 sm:mt-8 flex justify-center lg:justify-start"
            >
              <StoreBadges placement="hero" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="mt-5 sm:mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 text-xs font-medium text-ink-muted"
            >
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-brand-600" />
                Free to start
              </span>
              <span className="inline-flex items-center gap-1.5">
                <WifiOff className="w-3.5 h-3.5 text-brand-600" />
                Works offline
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-brand-600" />
                Private by default
              </span>
            </motion.div>
          </div>

          {/* Right Animated Navigation Rail + Interactive Floating Phone */}
          <div
            className="lg:col-span-6 flex flex-col sm:flex-row items-center justify-center lg:justify-end gap-5 sm:gap-7 w-full"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Mobile: clean 5-column grid rail (no awkward cut-off!) | Desktop: vertical rail */}
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: easeOutSmooth }}
              className="w-full max-w-[360px] sm:w-auto sm:max-w-none grid grid-cols-5 sm:flex sm:flex-col gap-1 sm:gap-1.5 bg-white/85 backdrop-blur-md border border-surface-border rounded-2xl p-1.5 sm:p-2 shadow-card order-2 sm:order-1"
              role="tablist"
              aria-label="Preview MonkeySpend screens"
            >
              {HERO_TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-1 sm:gap-3 px-1.5 py-2 sm:px-3.5 sm:py-2.5 rounded-xl text-center sm:text-left transition-colors sm:min-w-[162px] ${
                      active ? 'text-white' : 'text-ink-secondary hover:text-ink'
                    }`}
                  >
                    {active && (
                      <motion.div
                        layoutId="hero-rail-active"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 bg-brand-600 rounded-xl shadow-soft"
                      />
                    )}
                    <Icon className={`w-4 h-4 relative z-10 flex-shrink-0 ${active ? 'text-white' : 'text-brand-600'}`} />
                    <div className="relative z-10 min-w-0">
                      <p className="text-[10px] sm:text-xs font-bold leading-none truncate">{tab.label}</p>
                      <p className={`text-[10px] mt-1 leading-none hidden sm:block ${active ? 'text-white/80' : 'text-ink-muted'}`}>
                        {tab.sub}
                      </p>
                    </div>
                  </button>
                );
              })}
            </motion.div>

            {/* Continuously Floating Phone + 2 Ambient Floating Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.14, ease: easeOutSmooth }}
              className="relative order-1 sm:order-2 flex justify-center w-full sm:w-auto"
            >
              <div className="animate-float-slow">
                <PhoneMockup screen={activeTab} className="w-[244px] h-[488px] sm:w-[268px] sm:h-[534px]" />
              </div>

              {/* Infinite Floating Badge 1 */}
              <div className="hidden md:flex items-center gap-2 bg-white rounded-2xl border border-surface-border shadow-card px-3.5 py-2 absolute -bottom-3 -left-8 z-30 animate-float-reverse">
                <div className="w-7 h-7 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] text-ink-muted leading-none">Saved this week</p>
                  <p className="text-xs font-extrabold text-ink mt-0.5">$142.80</p>
                </div>
              </div>

              {/* Infinite Floating Badge 2 */}
              <div
                className="hidden md:flex items-center gap-2 bg-brand-950 text-white rounded-2xl border border-white/10 shadow-card px-3 py-1.5 absolute top-14 -right-6 z-30 animate-float-slow"
                style={{ animationDelay: '1.2s' }}
              >
                <Sparkles className="w-3.5 h-3.5 text-brand-300" />
                <span className="text-[11px] font-bold">3-sec log</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.32, ease: easeOutSmooth }}
          className="mt-12 sm:mt-16 pt-7 border-t border-surface-border grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6"
        >
          {[
            { value: '24 languages', label: 'Built for global money habits' },
            { value: '120+ currencies', label: 'Track trips & cards seamlessly' },
            { value: '3-sec logging', label: 'Tap amount, category, done' },
            { value: '100% private', label: 'No bank password required' },
          ].map((stat) => (
            <motion.div
              key={stat.value}
              whileHover={{ y: -3 }}
              className="text-center md:text-left p-2 rounded-xl hover:bg-white/60 transition-colors"
            >
              <p className="text-lg sm:text-2xl font-extrabold tracking-tight text-ink">{stat.value}</p>
              <p className="text-[11px] sm:text-xs text-ink-muted mt-0.5">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Infinite Smooth Marquee Ribbon */}
      <div className="mt-10 sm:mt-12 border-y border-brand-200/60 bg-brand-50/70 py-3 overflow-hidden">
        <div className="animate-marquee flex items-center gap-8">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-brand-800 whitespace-nowrap"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
