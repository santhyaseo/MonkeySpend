import { Download, FileSpreadsheet } from 'lucide-react';
import { TEMPLATES, TemplateItem } from '../data/siteData';
import { usePageSeo } from '../lib/seo';
import { BottomCta } from '../components/BottomCta';
import { FadeUp, StaggerContainer, StaggerItem } from '../components/MotionPrimitives';

function downloadCsvTemplate(tpl: TemplateItem) {
  const escape = (val: string) => `"${val.replace(/"/g, '""')}"`;
  const csv = [
    tpl.headers.map(escape).join(','),
    ...tpl.sampleRows.map((row) => row.map(escape).join(',')),
  ].join('\n');

  // 100% browser-side file generation — zero backend/DB load!
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = tpl.filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function TemplatesPage() {
  usePageSeo(
    'Free Budget & Expense Tracker Templates (CSV / Excel) | MonkeySpend',
    'Download free monthly expense tracker, 50/30/20 budget planner, trip budget, debt snowball, and 52-week savings templates. Works with Excel and Google Sheets.'
  );

  return (
    <>
      <section className="pt-14 pb-14 hero-grid-bg border-b border-surface-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeUp>
            <span className="inline-flex px-3 py-1 rounded-full bg-brand-50 text-brand-700 border border-brand-200 text-xs font-bold mb-4">
              Free Downloads · No Email Required
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-ink">
              Budget &amp; expense templates
            </h1>
            <p className="mt-4 text-base sm:text-lg text-ink-secondary max-w-2xl mx-auto">
              Start with a clean spreadsheet today — and switch to the MonkeySpend mobile app when you want 3-second logging.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TEMPLATES.map((tpl) => (
              <StaggerItem key={tpl.slug}>
                <div className="h-full bg-white rounded-3xl border border-surface-border p-7 shadow-card flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-11 h-11 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center">
                        <FileSpreadsheet className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-bold text-ink-muted bg-surface-muted px-2.5 py-1 rounded-full">
                        {tpl.category}
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-ink">{tpl.name}</h2>
                    <p className="text-sm text-ink-secondary mt-2 leading-relaxed">{tpl.description}</p>
                    <p className="text-xs font-semibold text-brand-700 mt-4">{tpl.rowsCount} · CSV / Excel / Sheets</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => downloadCsvTemplate(tpl)}
                    className="mt-6 w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-brand-600 text-white text-sm font-bold hover:bg-brand-700 transition-colors shadow-soft"
                  >
                    <Download className="w-4 h-4" />
                    Download Free CSV
                  </button>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <BottomCta />
    </>
  );
}
