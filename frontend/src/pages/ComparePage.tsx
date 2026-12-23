import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { COMPETITORS } from '../data/siteData';
import { usePageSeo } from '../lib/seo';
import { CompareTable } from '../components/CompareTable';
import { BottomCta } from '../components/BottomCta';
import { FadeUp, StaggerContainer, StaggerItem } from '../components/MotionPrimitives';

export function ComparePage() {
  usePageSeo(
    'Compare MonkeySpend vs Spendee, Money Lover, Monefy & Money Manager',
    'Honest side-by-side comparisons showing how MonkeySpend beats Spendee, Money Lover, Monefy, Money Manager, and MoneyMatter on speed, privacy, and pricing.'
  );

  return (
    <>
      <section className="pt-14 pb-14 hero-grid-bg border-b border-surface-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeUp>
            <span className="inline-flex px-3 py-1 rounded-full bg-brand-50 text-brand-700 border border-brand-200 text-xs font-bold mb-4">
              Honest Comparisons
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-ink">
              Compare MonkeySpend with the top apps
            </h1>
            <p className="mt-4 text-base sm:text-lg text-ink-secondary max-w-2xl mx-auto">
              Switching expense trackers is easy. Pick the app you are using today to see a clear breakdown.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMPETITORS.map((comp) => (
              <StaggerItem key={comp.slug}>
                <Link
                  to={`/compare/${comp.slug}`}
                  className="group h-full bg-white rounded-3xl border border-surface-border p-7 shadow-card hover:border-brand-300 hover:-translate-y-1 transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                      vs {comp.website}
                    </span>
                    <h2 className="text-xl font-bold text-ink mt-2">{comp.headline}</h2>
                    <p className="text-sm text-ink-secondary mt-2 leading-relaxed">{comp.summary}</p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700">
                    Read full comparison
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <CompareTable />
      <BottomCta />
    </>
  );
}
