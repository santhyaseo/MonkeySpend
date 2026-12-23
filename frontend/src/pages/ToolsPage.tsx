import { Link } from 'react-router-dom';
import { ArrowRight, Flame, Home, PieChart, ShieldCheck, Target, TrendingUp, Wallet } from 'lucide-react';
import { TOOLS } from '../data/siteData';
import { usePageSeo } from '../lib/seo';
import { BottomCta } from '../components/BottomCta';
import { FadeUp, StaggerContainer, StaggerItem } from '../components/MotionPrimitives';

const ICON_MAP: Record<string, typeof PieChart> = {
  PieChart,
  Wallet,
  TrendingUp,
  Flame,
  ShieldCheck,
  Target,
  Home,
};

export function ToolsPage() {
  usePageSeo(
    'Free Finance Calculators — Salary, 50/30/20, Compound Interest & More | MonkeySpend',
    'Free instant calculators for salary take-home pay, 50/30/20 budget split, compound interest, inflation, debt payoff, savings goals, and loan EMI. Zero login, runs in your browser.'
  );

  return (
    <>
      <section className="pt-14 pb-14 hero-grid-bg border-b border-surface-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeUp>
            <span className="inline-flex px-3 py-1 rounded-full bg-brand-50 text-brand-700 border border-brand-200 text-xs font-bold mb-4">
              100% Free · Instant · Zero Load
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-ink">
              Free financial calculators
            </h1>
            <p className="mt-4 text-base sm:text-lg text-ink-secondary max-w-2xl mx-auto">
              Every calculator runs right inside your browser with instant updates — no signup, no waiting, no tracking.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TOOLS.map((tool) => {
              const Icon = ICON_MAP[tool.icon] || PieChart;
              return (
                <StaggerItem key={tool.slug}>
                  <Link
                    to={`/tools/${tool.slug}`}
                    className="group h-full bg-white rounded-3xl border border-surface-border p-7 shadow-card hover:border-brand-300 hover:-translate-y-1 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className="w-11 h-11 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center group-hover:bg-brand-600 group-hover:text-white transition-colors">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-[11px] font-bold text-brand-700 bg-brand-50 px-2.5 py-1 rounded-full">
                          {tool.keywordTag}
                        </span>
                      </div>
                      <h2 className="text-xl font-bold text-ink">{tool.name}</h2>
                      <p className="text-sm text-ink-secondary mt-2 leading-relaxed">{tool.description}</p>
                    </div>
                    <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700">
                      Open calculator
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
