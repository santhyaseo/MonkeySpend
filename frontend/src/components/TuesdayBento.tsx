import { Coffee, ShoppingBag, Train, Wallet } from 'lucide-react';
import { FadeUp, StaggerContainer, StaggerItem } from './MotionPrimitives';

export function TuesdayBento() {
  return (
    <section className="py-16 sm:py-24 bg-white border-y border-surface-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <FadeUp>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
              A Tuesday with
              <br />
              MonkeySpend
            </h2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="text-sm sm:text-base text-ink-secondary max-w-sm">
              You don’t need a finance degree or Sunday spreadsheet marathon. Just calm visibility during a normal day.
            </p>
          </FadeUp>
        </div>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Morning Card */}
          <StaggerItem className="md:col-span-7 bg-surface rounded-3xl border border-surface-border p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between">
            <div className="max-w-xs">
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-700 bg-brand-50 px-2.5 py-1 rounded-full">
                8:45 AM
              </span>
              <h3 className="text-xl font-bold text-ink mt-3">
                The tiny taps happen before you reach work
              </h3>
              <p className="text-sm text-ink-secondary mt-2 leading-relaxed">
                Log coffee, lunch, and metro in under 5 seconds each — before you forget what they cost.
              </p>
            </div>
            <div className="w-full sm:w-64 space-y-2.5">
              {[
                { name: 'Morning coffee', sub: 'Cafe · Cash', amt: '-$4.80', icon: Coffee },
                { name: 'Lunch bowl', sub: 'Dining · Card', amt: '-$12.50', icon: ShoppingBag },
                { name: 'Metro top-up', sub: 'Transport · Card', amt: '-$18.00', icon: Train },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.name}
                    className="bg-white rounded-2xl border border-surface-border px-3.5 py-2.5 flex items-center gap-3 shadow-sm hover:border-brand-200 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-ink truncate">{item.name}</p>
                      <p className="text-[10px] text-ink-muted">{item.sub}</p>
                    </div>
                    <span className="text-xs font-bold text-ink">{item.amt}</span>
                  </div>
                );
              })}
            </div>
          </StaggerItem>

          {/* Dark Forest Green Remaining Budget Card */}
          <StaggerItem className="md:col-span-5 bg-brand-950 text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -right-12 -top-12 w-40 h-40 rounded-full bg-brand-600/20 blur-2xl" />
            <div className="relative z-10">
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-200 bg-white/10 px-2.5 py-1 rounded-full">
                1:20 PM
              </span>
              <h3 className="text-2xl font-extrabold mt-4 tracking-tight">Safe to spend: $47</h3>
              <p className="text-sm text-white/70 mt-2 leading-relaxed">
                After rent, bills, and savings goal are protected, MonkeySpend tells you what is left today.
              </p>
            </div>
            <div className="relative z-10 mt-8">
              <div className="flex justify-between text-xs mb-2">
                <span className="text-white/70">Daily pace</span>
                <span className="font-bold text-brand-300">$35.30 / $82.30</span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-white/15 overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-brand-400 to-amber-300 w-[43%]" />
              </div>
            </div>
          </StaggerItem>

          {/* Evening Wallet Card */}
          <StaggerItem className="md:col-span-5 bg-surface rounded-3xl border border-surface-border p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-700 bg-brand-50 px-2.5 py-1 rounded-full">
                6:40 PM
              </span>
              <h3 className="text-xl font-bold text-ink mt-3">Cash, cards, and travel stay tidy</h3>
              <p className="text-sm text-ink-secondary mt-2 leading-relaxed">
                Every account reflects the real balance in your pocket — even when you switch countries offline.
              </p>
            </div>
            <div className="mt-6 bg-white rounded-2xl border border-surface-border p-3.5 flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-brand-600 text-white flex items-center justify-center">
                  <Wallet className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-ink">Primary Wallet</p>
                  <p className="text-[10px] text-ink-muted">Synced · USD</p>
                </div>
              </div>
              <span className="text-sm font-extrabold text-brand-700">$2,840.00</span>
            </div>
          </StaggerItem>

          {/* Category Breakdown Card */}
          <StaggerItem className="md:col-span-7 bg-surface rounded-3xl border border-surface-border p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between">
            <div className="max-w-xs">
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-700 bg-brand-50 px-2.5 py-1 rounded-full">
                9:15 PM
              </span>
              <h3 className="text-xl font-bold text-ink mt-3">See the week in five seconds</h3>
              <p className="text-sm text-ink-secondary mt-2 leading-relaxed">
                Calm category bars show which buckets are on track and which one needs a breather tomorrow.
              </p>
            </div>
            <div className="w-full sm:w-72 space-y-3.5">
              {[
                { name: 'Groceries', spent: '$290', limit: '$400', pct: 72, bar: 'bg-brand-600' },
                { name: 'Transport', spent: '$64', limit: '$150', pct: 43, bar: 'bg-brand-400' },
                { name: 'Dining & Coffee', spent: '$142', limit: '$180', pct: 79, bar: 'bg-amber-500' },
              ].map((cat) => (
                <div key={cat.name}>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-bold text-ink">{cat.name}</span>
                    <span className="text-ink-muted">
                      <strong className="text-ink">{cat.spent}</strong> / {cat.limit}
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-white border border-surface-border overflow-hidden">
                    <div className={`h-full rounded-full ${cat.bar}`} style={{ width: `${cat.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  );
}