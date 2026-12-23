import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { TOOLS } from '../data/siteData';
import { FadeUp } from './MotionPrimitives';

export function MiniCalculator() {
  const [monthlyPay, setMonthlyPay] = useState(3200);

  const needs = Math.round(monthlyPay * 0.5);
  const wants = Math.round(monthlyPay * 0.3);
  const savings = Math.round(monthlyPay * 0.2);

  return (
    <section className="py-12 sm:py-20 bg-white border-y border-surface-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <FadeUp className="lg:col-span-5">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-ink leading-tight">
              Start with one
              <br />
              number: your pay
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary mt-3 leading-relaxed">
              Use our free client-side calculators to plan your month in seconds — instant results with zero login or server wait.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {TOOLS.slice(0, 6).map((tool) => (
                <Link
                  key={tool.slug}
                  to={`/tools/${tool.slug}`}
                  className="group flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-surface-border bg-surface hover:border-brand-300 hover:bg-brand-50/70 transition-all text-xs font-semibold text-ink hover:-translate-y-0.5"
                >
                  <span className="truncate">{tool.shortName}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-ink-muted group-hover:text-brand-600 group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                </Link>
              ))}
            </div>

            <Link
              to="/tools"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 hover:text-brand-800"
            >
              Explore all 7 free tools
              <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeUp>

          <FadeUp delay={0.1} className="lg:col-span-7">
            <div className="bg-surface rounded-3xl border border-surface-border p-5 sm:p-8 shadow-card">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <label htmlFor="home-pay-input" className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                  Monthly take-home pay (USD)
                </label>
                <span className="text-xs font-semibold text-brand-700 bg-brand-50 px-2.5 py-1 rounded-full w-fit">
                  50 / 30 / 20 Rule
                </span>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
                <input
                  id="home-pay-input"
                  type="number"
                  min={500}
                  max={50000}
                  step={100}
                  value={monthlyPay}
                  onChange={(e) => setMonthlyPay(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full sm:w-52 px-4 py-3 rounded-xl bg-white border border-surface-border text-xl font-extrabold text-ink focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
                <input
                  type="range"
                  min={500}
                  max={15000}
                  step={100}
                  value={Math.min(15000, monthlyPay)}
                  onChange={(e) => setMonthlyPay(Number(e.target.value))}
                  className="w-full flex-1 brand-slider"
                />
              </div>

              {/* Forest Green Output Panel */}
              <div className="mt-6 bg-brand-950 text-white rounded-2xl p-5 sm:p-6 relative overflow-hidden">
                <div className="absolute -right-10 -top-10 w-36 h-36 rounded-full bg-brand-500/20 blur-2xl animate-breathe-orb pointer-events-none" />
                <div className="relative z-10">
                  <p className="text-xs text-white/65 font-medium">Recommended monthly savings (20%)</p>
                  <motion.p
                    key={savings}
                    initial={{ scale: 0.96, opacity: 0.8 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.2 }}
                    className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-1"
                  >
                    ${savings.toLocaleString()}
                  </motion.p>

                  <div className="mt-5 h-3 w-full rounded-full overflow-hidden flex bg-white/10">
                    <div className="h-full bg-brand-400" style={{ width: '50%' }} />
                    <div className="h-full bg-amber-400" style={{ width: '30%' }} />
                    <div className="h-full bg-emerald-200" style={{ width: '20%' }} />
                  </div>

                  <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3 pt-4 border-t border-white/10">
                    <div>
                      <div className="flex items-center gap-1 text-[10px] sm:text-[11px] text-white/70">
                        <span className="w-2 h-2 rounded-full bg-brand-400 flex-shrink-0" />
                        <span className="truncate">Needs 50%</span>
                      </div>
                      <p className="text-sm sm:text-lg font-extrabold mt-1">${needs.toLocaleString()}</p>
                    </div>
                    <div>
                      <div className="flex items-center gap-1 text-[10px] sm:text-[11px] text-white/70">
                        <span className="w-2 h-2 rounded-full bg-amber-400 flex-shrink-0" />
                        <span className="truncate">Wants 30%</span>
                      </div>
                      <p className="text-sm sm:text-lg font-extrabold mt-1">${wants.toLocaleString()}</p>
                    </div>
                    <div>
                      <div className="flex items-center gap-1 text-[10px] sm:text-[11px] text-white/70">
                        <span className="w-2 h-2 rounded-full bg-emerald-200 flex-shrink-0" />
                        <span className="truncate">Save 20%</span>
                      </div>
                      <p className="text-sm sm:text-lg font-extrabold mt-1">${savings.toLocaleString()}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
