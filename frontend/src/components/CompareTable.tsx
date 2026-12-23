import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { COMPETITORS } from '../data/siteData';
import { FadeUp } from './MotionPrimitives';

const MATRIX_ROWS = [
  { label: 'Core expense logging', ms: 'Unlimited Free (3 sec)', spendee: 'Limited Free', ml: 'Ads on Free', monefy: 'Simple pie chart' },
  { label: 'Works 100% offline', ms: 'Yes, free & instant', spendee: 'Partial', ml: 'Yes', monefy: 'Yes' },
  { label: 'No bank login forced', ms: 'Private by default', spendee: 'Bank sync pushed', ml: 'Manual + sync', monefy: 'Manual' },
  { label: 'Multi-currency wallets', ms: '120+ currencies', spendee: 'Paid tier', ml: 'Limited Free', monefy: 'Pro tier' },
  { label: 'Yearly Pro pricing', ms: '$39.99 / year', spendee: 'Higher tiered', ml: 'Varies by tier', monefy: 'Annual / lifetime' },
];

export function CompareTable() {
  return (
    <section className="py-12 sm:py-20 bg-white border-y border-surface-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-8 sm:mb-10">
          <FadeUp>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-ink">
              Coming from another app?
            </h2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="text-sm text-ink-secondary max-w-sm">
              See how MonkeySpend stacks up against Spendee, Money Lover, Monefy, and Money Manager.
            </p>
          </FadeUp>
        </div>

        {/* Mobile-first stacked comparison cards (no tiny horizontal table!) */}
        <div className="md:hidden space-y-3">
          {MATRIX_ROWS.map((row) => (
            <div key={row.label} className="rounded-2xl border border-surface-border bg-surface p-4 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-ink-muted mb-2.5">{row.label}</p>
              <div className="flex items-center justify-between bg-brand-600 text-white rounded-xl px-3.5 py-2.5 mb-2.5">
                <span className="text-xs font-bold">MonkeySpend</span>
                <span className="text-xs font-bold inline-flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" />
                  {row.ms}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-white rounded-lg border border-surface-border p-2">
                  <p className="text-[10px] text-ink-muted font-semibold">Spendee</p>
                  <p className="text-[11px] font-medium text-ink mt-0.5 leading-tight">{row.spendee}</p>
                </div>
                <div className="bg-white rounded-lg border border-surface-border p-2">
                  <p className="text-[10px] text-ink-muted font-semibold">Money Lover</p>
                  <p className="text-[11px] font-medium text-ink mt-0.5 leading-tight">{row.ml}</p>
                </div>
                <div className="bg-white rounded-lg border border-surface-border p-2">
                  <p className="text-[10px] text-ink-muted font-semibold">Monefy</p>
                  <p className="text-[11px] font-medium text-ink mt-0.5 leading-tight">{row.monefy}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop full matrix table */}
        <FadeUp delay={0.1} className="hidden md:block">
          <div className="overflow-x-auto rounded-3xl border border-surface-border bg-white shadow-card">
            <table className="w-full min-w-[680px] text-left border-collapse">
              <thead>
                <tr className="border-b border-surface-border text-xs uppercase tracking-wider text-ink-muted">
                  <th className="py-4 px-6 font-semibold">Feature</th>
                  <th className="py-4 px-6 bg-brand-600 text-white font-bold">MonkeySpend</th>
                  <th className="py-4 px-6 font-semibold">Spendee</th>
                  <th className="py-4 px-6 font-semibold">Money Lover</th>
                  <th className="py-4 px-6 font-semibold">Monefy</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-border text-sm">
                {MATRIX_ROWS.map((row) => (
                  <tr key={row.label} className="hover:bg-surface/60 transition-colors">
                    <td className="py-4 px-6 font-semibold text-ink">{row.label}</td>
                    <td className="py-4 px-6 bg-brand-50/70 font-bold text-brand-800">
                      <span className="inline-flex items-center gap-1.5">
                        <Check className="w-4 h-4 text-brand-600 flex-shrink-0" />
                        {row.ms}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-ink-secondary">{row.spendee}</td>
                    <td className="py-4 px-6 text-ink-secondary">{row.ml}</td>
                    <td className="py-4 px-6 text-ink-secondary">{row.monefy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FadeUp>

        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2.5 text-xs font-semibold">
          {COMPETITORS.map((comp) => (
            <Link
              key={comp.slug}
              to={`/compare/${comp.slug}`}
              className="inline-flex items-center gap-1 text-brand-700 hover:text-brand-800 underline underline-offset-4 decoration-brand-200 hover:decoration-brand-600 transition-colors"
            >
              MonkeySpend vs {comp.shortName}
              <ArrowRight className="w-3 h-3" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
