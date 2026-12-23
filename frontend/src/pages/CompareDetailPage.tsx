import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import { COMPETITORS } from '../data/siteData';
import { usePageSeo } from '../lib/seo';
import { StoreBadges } from '../components/StoreBadges';
import { BottomCta } from '../components/BottomCta';
import { FadeUp } from '../components/MotionPrimitives';

export function CompareDetailPage() {
  const { slug } = useParams();
  const comp = COMPETITORS.find((c) => c.slug === slug) || COMPETITORS[0];

  usePageSeo(
    `${comp.headline} (2026) — Best Alternative | MonkeySpend`,
    comp.summary
  );

  return (
    <>
      <section className="pt-14 pb-16 hero-grid-bg border-b border-surface-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/compare" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:underline mb-6">
            <ArrowLeft className="w-4 h-4" />
            All comparisons
          </Link>
          <FadeUp>
            <span className="inline-flex px-3 py-1 rounded-full bg-brand-50 text-brand-700 border border-brand-200 text-xs font-bold mb-4">
              {comp.name} Alternative
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-ink">{comp.headline}</h1>
            <p className="mt-4 text-base sm:text-lg text-ink-secondary max-w-2xl leading-relaxed">{comp.summary}</p>
            <div className="mt-6 bg-white rounded-2xl border border-brand-200 p-4 inline-flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 shadow-sm">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-700">MonkeySpend Edge</span>
              <span className="text-sm font-medium text-ink">{comp.monkeySpendEdge}</span>
            </div>
            <div className="mt-8">
              <StoreBadges placement={`compare_${comp.slug}`} />
            </div>
          </FadeUp>
        </div>
      </section>

      <section className="py-16 bg-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-ink mb-6">Feature-by-feature breakdown</h2>
          <div className="overflow-x-auto rounded-3xl border border-surface-border bg-white shadow-card">
            <table className="w-full min-w-[540px] text-left border-collapse">
              <thead>
                <tr className="border-b border-surface-border text-xs uppercase tracking-wider text-ink-muted">
                  <th className="py-4 px-6">Criteria</th>
                  <th className="py-4 px-6 bg-brand-600 text-white font-bold">MonkeySpend</th>
                  <th className="py-4 px-6">{comp.name}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-border text-sm">
                {comp.rows.map((row) => (
                  <tr key={row.label}>
                    <td className="py-4 px-6 font-semibold text-ink">{row.label}</td>
                    <td className="py-4 px-6 bg-brand-50/70 font-bold text-brand-800">
                      <span className="inline-flex items-center gap-1.5">
                        {row.winner === 'ms' && <Check className="w-4 h-4 text-brand-600 flex-shrink-0" />}
                        {row.monkeyspend}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-ink-secondary">{row.competitor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-14 grid md:grid-cols-3 gap-5">
            {comp.reasonsToSwitch.map((reason) => (
              <div key={reason.title} className="bg-white rounded-2xl border border-surface-border p-6 shadow-sm">
                <h3 className="text-base font-bold text-ink">{reason.title}</h3>
                <p className="text-sm text-ink-secondary mt-2 leading-relaxed">{reason.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BottomCta />
    </>
  );
}
