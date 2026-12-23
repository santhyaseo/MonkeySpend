import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Smartphone } from 'lucide-react';
import { Plan } from '../data/siteData';
import { FadeUp, StaggerContainer, StaggerItem } from './MotionPrimitives';

export function PricingSection({ plans }: { plans: Plan[] }) {
  return (
    <section id="pricing" className="py-12 sm:py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeUp className="max-w-2xl">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-ink">
            Free to track. Pro if you want more.
          </h2>
          <p className="text-sm sm:text-base text-ink-secondary mt-2.5">
            No web checkout and no card needed here — all upgrades are handled safely inside the MonkeySpend app on Google Play or the App Store.
          </p>
        </FadeUp>

        <StaggerContainer className="mt-8 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {plans.map((plan) => (
            <StaggerItem key={plan.slug} className="flex">
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                className={`w-full rounded-3xl p-5 sm:p-7 flex flex-col justify-between transition-shadow duration-300 ${
                  plan.is_featured
                    ? 'bg-white border-2 border-brand-600 shadow-soft animate-pulse-border relative'
                    : 'bg-white border border-surface-border shadow-card hover:border-brand-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-ink">{plan.name}</h3>
                    {plan.badge && (
                      <motion.span
                        animate={{ scale: [1, 1.06, 1] }}
                        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                        className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-brand-600 text-white"
                      >
                        {plan.badge}
                      </motion.span>
                    )}
                  </div>

                  <div className="mt-4 flex items-baseline gap-1.5">
                    <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">{plan.price_label}</span>
                    <span className="text-sm font-medium text-ink-muted">{plan.billing_period}</span>
                  </div>

                  <p className="text-sm text-ink-secondary mt-3 leading-relaxed">{plan.description}</p>

                  <ul className="mt-5 sm:mt-6 space-y-2.5 sm:space-y-3">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                        <span className="w-5 h-5 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-3 h-3 stroke-[2.8]" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/download"
                  className={`mt-7 w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold transition-all ${
                    plan.is_featured
                      ? 'animate-shimmer bg-brand-600 text-white hover:bg-brand-700 shadow-soft'
                      : 'bg-surface border border-surface-border text-ink hover:bg-brand-50 hover:border-brand-300'
                  }`}
                >
                  <Smartphone className="w-4 h-4" />
                  {plan.cta_label}
                </Link>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <p className="mt-6 text-xs text-ink-muted flex items-start sm:items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-500 mt-1.5 sm:mt-0 flex-shrink-0" />
          <span>
            Pricing shown in USD. Local store pricing applies automatically inside Google Play &amp; Apple App Store. Cancel anytime in store settings.
          </span>
        </p>
      </div>
    </section>
  );
}
