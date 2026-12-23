import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import { FALLBACK_GUIDES, GuideItem } from '../data/siteData';
import { getGuides } from '../lib/api';
import { usePageSeo } from '../lib/seo';
import { BottomCta } from '../components/BottomCta';
import { FadeUp, StaggerContainer, StaggerItem } from '../components/MotionPrimitives';

export function GuidesPage() {
  const [guides, setGuides] = useState<GuideItem[]>(FALLBACK_GUIDES);

  usePageSeo(
    'Personal Finance & Expense Tracking Guides | MonkeySpend',
    'Practical guides on how to track daily expenses, apply the 50/30/20 budgeting rule, and save more every month.'
  );

  useEffect(() => {
    void getGuides().then(setGuides);
  }, []);

  return (
    <>
      <section className="pt-14 pb-14 hero-grid-bg border-b border-surface-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeUp>
            <span className="inline-flex px-3 py-1 rounded-full bg-brand-50 text-brand-700 border border-brand-200 text-xs font-bold mb-4">
              Money Guides
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-ink">
              Simple guides for calmer money
            </h1>
            <p className="mt-4 text-base sm:text-lg text-ink-secondary max-w-2xl mx-auto">
              Short, actionable reads to help you track expenses, stick to a budget, and save without burnout.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {guides.map((guide) => (
              <StaggerItem key={guide.slug}>
                <Link
                  to={`/guides/${guide.slug}`}
                  className="group h-full bg-white rounded-3xl border border-surface-border p-7 shadow-card hover:border-brand-300 hover:-translate-y-1 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[11px] font-bold text-brand-700 bg-brand-50 px-2.5 py-1 rounded-full">
                        {guide.category}
                      </span>
                      <span className="text-xs text-ink-muted">{guide.read_time}</span>
                    </div>
                    <h2 className="text-xl font-bold text-ink leading-snug">{guide.title}</h2>
                    <p className="text-sm text-ink-secondary mt-3 leading-relaxed">{guide.excerpt}</p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700">
                    <BookOpen className="w-4 h-4" />
                    Read guide
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <BottomCta />
    </>
  );
}
