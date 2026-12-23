import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import { FEATURES } from '../data/siteData';
import { usePageSeo } from '../lib/seo';
import { PhoneMockup } from '../components/PhoneMockup';
import { StoreBadges } from '../components/StoreBadges';
import { BottomCta } from '../components/BottomCta';
import { FadeUp } from '../components/MotionPrimitives';

export function FeatureDetailPage() {
  const { slug } = useParams();
  const feature = FEATURES.find((f) => f.slug === slug) || FEATURES[0];

  usePageSeo(
    `${feature.name} — MonkeySpend`,
    `${feature.tagline} ${feature.description}`
  );

  return (
    <>
      <section className="py-14 sm:py-20 hero-grid-bg border-b border-surface-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/features" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:underline mb-8">
            <ArrowLeft className="w-4 h-4" />
            All features
          </Link>

          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <FadeUp className="lg:col-span-6">
              <span className="inline-flex px-3 py-1 rounded-full bg-brand-50 text-brand-700 border border-brand-200 text-xs font-bold mb-4">
                {feature.statLabel}: {feature.statValue}
              </span>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-ink">{feature.name}</h1>
              <p className="text-lg font-semibold text-brand-700 mt-3">{feature.tagline}</p>
              <p className="text-base text-ink-secondary mt-4 leading-relaxed">{feature.description}</p>

              <ul className="mt-7 space-y-3">
                {feature.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                    <span className="w-5 h-5 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center mt-0.5 flex-shrink-0">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <StoreBadges placement={`feature_${feature.slug}`} />
              </div>
            </FadeUp>

            <FadeUp delay={0.1} className="lg:col-span-6 flex justify-center">
              <PhoneMockup screen={feature.screenType} />
            </FadeUp>
          </div>
        </div>
      </section>

      <BottomCta />
    </>
  );
}
