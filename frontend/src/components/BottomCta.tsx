import { StoreBadges } from './StoreBadges';
import { QrCode } from './QrCode';
import { PhoneMockup } from './PhoneMockup';
import { FadeUp } from './MotionPrimitives';

export function BottomCta() {
  return (
    <section className="bg-brand-950 text-white pt-14 pb-14 sm:pt-16 sm:pb-16 overflow-hidden relative">
      <div className="absolute -left-24 bottom-0 w-72 h-72 rounded-full bg-brand-600/25 blur-3xl animate-breathe-orb pointer-events-none" />
      <div className="absolute -right-20 top-0 w-64 h-64 rounded-full bg-emerald-400/15 blur-3xl animate-breathe-orb pointer-events-none" style={{ animationDelay: '2.5s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <FadeUp className="lg:col-span-6 text-center lg:text-left">
            <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-tight">
              Your next purchase is
              <br />a good place to start
            </h2>
            <p className="mt-3.5 text-sm sm:text-base text-white/70 max-w-md mx-auto lg:mx-0">
              Install MonkeySpend free on Android or iOS and know where your money went in under 30 seconds.
            </p>
            <div className="mt-6 sm:mt-7 flex justify-center lg:justify-start">
              <StoreBadges placement="bottom_cta" variant="light" />
            </div>
          </FadeUp>

          <FadeUp delay={0.1} className="lg:col-span-6 flex items-center justify-center lg:justify-end gap-8">
            <div className="flex flex-col items-center gap-2 animate-float-reverse">
              <QrCode size={96} placement="bottom_cta" />
              <span className="text-[11px] font-medium text-white/65">Scan to install</span>
            </div>
            <div className="hidden md:block -mb-24 animate-float-slow">
              <PhoneMockup screen="budgets" compact />
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
