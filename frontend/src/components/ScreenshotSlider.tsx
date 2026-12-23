import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { ScreenshotItem } from '../data/siteData';
import { PhoneMockup } from './PhoneMockup';
import { FadeUp } from './MotionPrimitives';

export function ScreenshotSlider({ screenshots }: { screenshots: ScreenshotItem[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: dir === 'left' ? -276 : 276,
      behavior: 'smooth',
    });
  };

  return (
    <section className="py-12 sm:py-20 bg-surface overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <FadeUp>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-ink">
              See it before you install it
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary mt-2">
              Swipe through the MonkeySpend flow — ready for your custom app screenshots anytime.
            </p>
          </FadeUp>
          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              type="button"
              onClick={() => scroll('left')}
              className="w-10 h-10 rounded-full bg-white border border-surface-border flex items-center justify-center text-ink hover:border-brand-400 hover:text-brand-700 transition-colors shadow-sm"
              aria-label="Scroll screenshots left"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              type="button"
              onClick={() => scroll('right')}
              className="w-10 h-10 rounded-full bg-white border border-surface-border flex items-center justify-center text-ink hover:border-brand-400 hover:text-brand-700 transition-colors shadow-sm"
              aria-label="Scroll screenshots right"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-5 sm:gap-6 overflow-x-auto pb-6 snap-x snap-mandatory no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          {screenshots.map((shot, idx) => (
            <div
              key={shot.slug}
              className="snap-center sm:snap-start flex-shrink-0 w-[244px] sm:w-[262px] flex flex-col items-center group"
            >
              <motion.div
                animate={{ y: idx % 2 === 0 ? [0, -6, 0] : [0, 6, 0] }}
                transition={{ duration: 5 + (idx % 3) * 0.6, repeat: Infinity, ease: 'easeInOut' }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="transition-shadow duration-300"
              >
                {shot.image_url ? (
                  <div className="w-[228px] h-[456px] sm:w-[238px] sm:h-[476px] rounded-[2.2rem] bg-[#0B1E15] p-[9px] shadow-phone overflow-hidden">
                    <img
                      src={shot.image_url}
                      alt={shot.title}
                      loading="lazy"
                      className="w-full h-full object-cover rounded-[1.7rem]"
                    />
                  </div>
                ) : (
                  <PhoneMockup screen={shot.screen_type} compact />
                )}
              </motion.div>
              <div className="mt-5 text-center px-2">
                <h3 className="text-sm font-bold text-ink">{shot.title}</h3>
                <p className="text-xs text-ink-muted mt-1 leading-relaxed">{shot.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
