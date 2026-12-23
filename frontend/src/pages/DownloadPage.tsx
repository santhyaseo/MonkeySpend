import { CheckCircle2, Lock, Smartphone, WifiOff } from 'lucide-react';
import { usePageSeo } from '../lib/seo';
import { StoreBadges } from '../components/StoreBadges';
import { QrCode } from '../components/QrCode';
import { PhoneMockup } from '../components/PhoneMockup';
import { FadeUp } from '../components/MotionPrimitives';

export function DownloadPage() {
  usePageSeo(
    'Download MonkeySpend for Android & iOS | Expense Tracker App',
    'Get MonkeySpend free on Google Play and the Apple App Store. Fast 3-second expense logging, calm monthly budgets, offline mode, and private by default.'
  );

  return (
    <section className="py-16 sm:py-24 hero-grid-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <FadeUp className="lg:col-span-6 text-center lg:text-left">
            <span className="inline-flex px-3 py-1 rounded-full bg-brand-50 text-brand-700 border border-brand-200 text-xs font-bold mb-4">
              Free on Android &amp; iOS
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-ink leading-tight">
              Get MonkeySpend on your phone
            </h1>
            <p className="mt-4 text-base sm:text-lg text-ink-secondary leading-relaxed">
              Log your first expense in under 30 seconds. All plans &amp; Pro upgrades are handled safely inside Google Play and the App Store — never on the web.
            </p>

            <div className="mt-8 flex justify-center lg:justify-start">
              <StoreBadges placement="download_page" />
            </div>

            <div className="mt-8 flex flex-col sm:flex-row items-center gap-5 justify-center lg:justify-start bg-white p-5 rounded-3xl border border-surface-border shadow-card w-fit mx-auto lg:mx-0">
              <QrCode size={96} placement="download_page" />
              <div className="text-center sm:text-left">
                <p className="text-sm font-bold text-ink">Scan with your phone camera</p>
                <p className="text-xs text-ink-muted mt-1 max-w-[200px]">
                  Opens MonkeySpend directly on Google Play or the App Store.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-5 text-xs font-semibold text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-600" />
                Free forever tier
              </span>
              <span className="inline-flex items-center gap-1.5">
                <WifiOff className="w-4 h-4 text-brand-600" />
                Works offline
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Lock className="w-4 h-4 text-brand-600" />
                No bank password
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Smartphone className="w-4 h-4 text-brand-600" />
                Android &amp; iOS
              </span>
            </div>
          </FadeUp>

          <FadeUp delay={0.12} className="lg:col-span-6 flex justify-center">
            <PhoneMockup screen="transactions" />
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
