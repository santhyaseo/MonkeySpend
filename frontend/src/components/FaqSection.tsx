import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { FaqItem } from '../data/siteData';
import { FadeUp } from './MotionPrimitives';

export function FaqSection({ faqs }: { faqs: FaqItem[] }) {
  const [openSlug, setOpenSlug] = useState<string | null>(faqs[0]?.slug ?? null);

  return (
    <section className="py-16 sm:py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <FadeUp className="lg:col-span-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
              Questions
              <br />
              people ask
            </h2>
            <p className="text-sm text-ink-secondary mt-3 leading-relaxed">
              Clear answers about pricing, offline tracking, privacy, and moving from another app.
            </p>
          </FadeUp>

          <div className="lg:col-span-8 divide-y divide-surface-border border-y border-surface-border bg-white/60 rounded-2xl px-4 sm:px-6">
            {faqs.map((faq) => {
              const isOpen = openSlug === faq.slug;
              return (
                <div key={faq.slug} className="py-1">
                  <button
                    type="button"
                    onClick={() => setOpenSlug(isOpen ? null : faq.slug)}
                    className="w-full py-4 flex items-center justify-between gap-4 text-left focus:outline-none group"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm sm:text-base font-bold text-ink group-hover:text-brand-700 transition-colors">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-ink-muted flex-shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-brand-600' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 pr-6 text-sm text-ink-secondary leading-relaxed">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
