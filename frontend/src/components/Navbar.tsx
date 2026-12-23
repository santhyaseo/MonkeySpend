import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  BookOpen,
  Calculator,
  ChevronRight,
  FileSpreadsheet,
  GitCompare,
  Layers,
  Menu,
  Smartphone,
  Tag,
  X,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Logo } from './Logo';
import { StoreBadges } from './StoreBadges';

const navLinks = [
  { label: 'Features', to: '/features', desc: 'Track, budget & insights', icon: Layers },
  { label: 'Compare', to: '/compare', desc: 'vs Spendee, Monefy & more', icon: GitCompare },
  { label: 'Templates', to: '/templates', desc: 'Free CSV budget sheets', icon: FileSpreadsheet },
  { label: 'Tools', to: '/tools', desc: '7 free calculators', icon: Calculator },
  { label: 'Pricing', to: '/pricing', desc: 'Free & Pro in-app plans', icon: Tag },
  { label: 'Guides', to: '/guides', desc: 'Simple money tips', icon: BookOpen },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Lock background scroll & support Escape key when side drawer is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/92 backdrop-blur-md border-b border-surface-border shadow-sm'
            : 'bg-surface/80 backdrop-blur-sm border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Logo />

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((item) => {
              const active =
                location.pathname === item.to || (item.to !== '/' && location.pathname.startsWith(`${item.to}/`));
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                    active ? 'text-brand-700 bg-brand-50' : 'text-ink-secondary hover:text-ink hover:bg-surface-muted'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/download"
              className="animate-shimmer inline-flex items-center justify-center px-4 py-2 rounded-xl bg-brand-600 text-white text-sm font-semibold hover:bg-brand-700 transition-all shadow-soft hover:-translate-y-0.5"
            >
              Get the app
            </Link>
          </div>

          <motion.button
            whileTap={{ scale: 0.92 }}
            type="button"
            onClick={() => setMobileOpen(true)}
            className="md:hidden w-10 h-10 rounded-xl bg-white border border-surface-border flex items-center justify-center text-ink hover:border-brand-300 hover:bg-brand-50 transition-colors shadow-sm"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
          >
            <Menu className="w-5 h-5" />
          </motion.button>
        </div>
      </header>

      {/* Mobile Side Drawer (opens smoothly from the right side) */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-[100] md:hidden" role="dialog" aria-modal="true" aria-label="Mobile menu">
            {/* Dark Blurred Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-brand-950/50 backdrop-blur-[3px]"
            />

            {/* Slide-In Right Side Panel */}
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="absolute top-0 right-0 bottom-0 w-[84%] max-w-[330px] bg-white shadow-2xl border-l border-surface-border flex flex-col"
            >
              {/* Drawer Header */}
              <div className="h-16 px-5 flex items-center justify-between border-b border-surface-border flex-shrink-0">
                <Logo />
                <motion.button
                  whileTap={{ scale: 0.9, rotate: 90 }}
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="w-9 h-9 rounded-xl bg-surface border border-surface-border flex items-center justify-center text-ink hover:bg-brand-50 hover:text-brand-700 hover:border-brand-200 transition-colors"
                  aria-label="Close navigation menu"
                >
                  <X className="w-5 h-5" />
                </motion.button>
              </div>

              {/* Drawer Nav Links */}
              <div className="flex-1 overflow-y-auto px-4 py-5 space-y-1.5">
                <p className="px-2 pb-2 text-[10px] font-bold uppercase tracking-wider text-ink-muted">
                  Explore MonkeySpend
                </p>

                {navLinks.map((item, idx) => {
                  const Icon = item.icon;
                  const active =
                    location.pathname === item.to ||
                    (item.to !== '/' && location.pathname.startsWith(`${item.to}/`));
                  return (
                    <motion.div
                      key={item.to}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.28, delay: 0.04 * idx }}
                    >
                      <Link
                        to={item.to}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center gap-3.5 px-3 py-3 rounded-2xl transition-all ${
                          active
                            ? 'bg-brand-600 text-white shadow-soft'
                            : 'text-ink hover:bg-surface-muted'
                        }`}
                      >
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                            active ? 'bg-white/20 text-white' : 'bg-brand-50 text-brand-600'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-bold leading-none">{item.label}</p>
                          <p
                            className={`text-[11px] mt-1 leading-none truncate ${
                              active ? 'text-white/80' : 'text-ink-muted'
                            }`}
                          >
                            {item.desc}
                          </p>
                        </div>
                        <ChevronRight
                          className={`w-4 h-4 flex-shrink-0 ${active ? 'text-white/80' : 'text-ink-muted'}`}
                        />
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              {/* Drawer Bottom CTA */}
              <div className="p-4 border-t border-surface-border bg-surface flex-shrink-0 space-y-3">
                <Link
                  to="/download"
                  onClick={() => setMobileOpen(false)}
                  className="animate-shimmer w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-brand-600 text-white text-sm font-bold hover:bg-brand-700 transition-colors shadow-soft"
                >
                  <Smartphone className="w-4 h-4" />
                  Get the app
                </Link>
                <StoreBadges placement="mobile_drawer" size="sm" />
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
