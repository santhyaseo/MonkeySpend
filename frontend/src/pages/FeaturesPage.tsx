import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, Globe, PieChart, Receipt, Target, Users } from 'lucide-react';
import { FEATURES } from '../data/siteData';
import { usePageSeo } from '../lib/seo';
import { FadeUp, StaggerContainer, StaggerItem } from '../components/MotionPrimitives';
import { StoreBadges } from '../components/StoreBadges';
import { BottomCta } from '../components/BottomCta';

const ICON_MAP: Record<string, typeof Receipt> = {
  Receipt,
  PieChart,
  Globe,
  Target,
  BarChart3,
  Users,
};

export function FeaturesPage() {
  usePageSeo(
    'Features — Expense Tracker, Budget Planner & Multi-Currency | MonkeySpend',
    'Explore every MonkeySpend feature: 3-second expense logging, smart monthly budgets, multi-currency wallets, savings goals, calendar insights, and shared family budgets.'
  );

  return (
    <>
      <section className="pt-14 pb-16 hero-grid-bg border-b border-surface-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeUp>
            <span className="inline-flex px-3 py-1 rounded-full bg-brand-50 text-brand-700 border border-brand-200 text-xs font-bold mb-4">
              Product Features
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-ink max-w-3xl mx-auto">
              Everything you need to stay calm about money
            </h1>
            <p className="mt-4 text-base sm:text-lg text-ink-secondary max-w-2xl mx-auto">
              Built for speed, privacy, and everyday clarity — without forced bank logins or bloated menus.
            </p>
            <div className="mt-7 flex justify-center">
              <StoreBadges placement="features_hero" />
            </div>
          </FadeUp>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feat) => {
              const Icon = ICON_MAP[feat.icon] || Receipt;
              return (
                <StaggerItem key={feat.slug}>
                  <Link
                    to={`/features/${feat.slug}`}
                    className="group h-full bg-white rounded-3xl border border-surface-border p-7 shadow-card hover:border-brand-300 hover:-translate-y-1 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className="w-11 h-11 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center group-hover:bg-brand-600 group-hover:text-white transition-colors">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-bold text-brand-700 bg-brand-50 px-2.5 py-1 rounded-full">
                          {feat.statValue}
                        </span>
                      </div>
                      <h2 className="text-xl font-bold text-ink">{feat.name}</h2>
                      <p className="text-sm text-ink-secondary mt-2 leading-relaxed">{feat.description}</p>
                    </div>
                    <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700">
                      Explore feature
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      <BottomCta />
    </>
  );
}
