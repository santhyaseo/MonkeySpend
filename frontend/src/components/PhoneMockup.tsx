import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowDownLeft,
  ArrowUpRight,
  BarChart3,
  Check,
  Coffee,
  CreditCard,
  Home,
  PieChart,
  Plus,
  ShoppingBag,
  Train,
  Wallet,
} from 'lucide-react';

export type ScreenType = 'transactions' | 'add' | 'budgets' | 'accounts' | 'insights';

function AddScreen() {
  return (
    <div className="flex flex-col h-full bg-[#F8FBFA] text-ink">
      <div className="px-4 pt-3 pb-2 flex items-center justify-between">
        <span className="text-[11px] font-semibold text-ink-secondary">Add transaction</span>
        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-50 text-rose-600">Expense</span>
      </div>
      <div className="px-4 pb-3">
        <div className="bg-white rounded-2xl border border-surface-border p-3 text-center">
          <p className="text-[10px] uppercase tracking-wider text-ink-muted font-medium">Amount</p>
          <p className="text-[28px] font-extrabold tracking-tight text-ink mt-0.5">$44.20</p>
          <div className="mt-2 flex items-center justify-center gap-1.5 text-[10px] text-brand-700 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
            Today · Cash Wallet
          </div>
        </div>
      </div>

      <div className="px-4 pb-2">
        <p className="text-[10px] font-semibold text-ink-muted mb-1.5">Category</p>
        <div className="grid grid-cols-3 gap-1.5">
          {[
            { label: 'Groceries', icon: ShoppingBag, active: true },
            { label: 'Coffee', icon: Coffee, active: false },
            { label: 'Transport', icon: Train, active: false },
            { label: 'Bills', icon: Home, active: false },
            { label: 'Shopping', icon: CreditCard, active: false },
            { label: 'Other', icon: Wallet, active: false },
          ].map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.label}
                className={`rounded-xl py-2 px-1 flex flex-col items-center gap-1 border text-[10px] font-semibold transition-colors ${
                  cat.active
                    ? 'bg-brand-50 border-brand-500 text-brand-700'
                    : 'bg-white border-surface-border text-ink-secondary'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="px-4 mt-auto pb-3">
        <div className="bg-white rounded-xl border border-surface-border px-3 py-2 mb-2.5 flex items-center justify-between text-[11px]">
          <span className="text-ink-muted">Note</span>
          <span className="font-medium text-ink">Whole Foods market</span>
        </div>
        <div className="w-full py-2.5 rounded-xl bg-brand-600 text-white text-[12px] font-bold text-center shadow-soft flex items-center justify-center gap-1.5">
          <Check className="w-3.5 h-3.5" />
          Save Expense
        </div>
      </div>
    </div>
  );
}

function TransactionsScreen() {
  const tx = [
    { name: 'Morning Coffee', cat: 'Coffee · 8:42 AM', amount: '-$4.80', icon: Coffee, negative: true },
    { name: 'Weekly Groceries', cat: 'Groceries · 1:15 PM', amount: '-$44.20', icon: ShoppingBag, negative: true },
    { name: 'Freelance Design', cat: 'Income · Yesterday', amount: '+$420.00', icon: ArrowDownLeft, negative: false },
    { name: 'Metro Pass', cat: 'Transport · Mon', amount: '-$18.50', icon: Train, negative: true },
  ];

  return (
    <div className="flex flex-col h-full bg-[#F8FBFA] text-ink">
      <div className="bg-brand-950 text-white px-4 pt-3 pb-4 rounded-b-3xl">
        <p className="text-[10px] text-white/65 font-medium">December balance</p>
        <p className="text-[24px] font-extrabold tracking-tight mt-0.5">$3,482.50</p>
        <div className="flex items-center gap-2 mt-2.5">
          <div className="flex-1 bg-white/10 rounded-xl px-2.5 py-1.5 flex items-center gap-1.5">
            <ArrowDownLeft className="w-3 h-3 text-emerald-300" />
            <span className="text-[10px] font-semibold">+$4,200</span>
          </div>
          <div className="flex-1 bg-white/10 rounded-xl px-2.5 py-1.5 flex items-center gap-1.5">
            <ArrowUpRight className="w-3 h-3 text-rose-300" />
            <span className="text-[10px] font-semibold">-$717.50</span>
          </div>
        </div>
      </div>

      <div className="px-3.5 pt-3 flex-1 overflow-hidden">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-bold">Recent activity</span>
          <span className="text-[10px] text-brand-600 font-semibold">See all</span>
        </div>
        <div className="space-y-2">
          {tx.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.name}
                className="bg-white rounded-xl border border-surface-border px-2.5 py-2 flex items-center gap-2.5"
              >
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                    item.negative ? 'bg-surface-muted text-ink-secondary' : 'bg-brand-50 text-brand-600'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] font-semibold truncate">{item.name}</p>
                  <p className="text-[9px] text-ink-muted">{item.cat}</p>
                </div>
                <span className={`text-[11px] font-bold ${item.negative ? 'text-ink' : 'text-brand-600'}`}>
                  {item.amount}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function BudgetsScreen() {
  const budgets = [
    { name: 'Groceries', spent: 290, limit: 400, pct: 72, color: 'bg-brand-500' },
    { name: 'Dining & Coffee', spent: 142, limit: 180, pct: 79, color: 'bg-amber-500' },
    { name: 'Transport', spent: 64, limit: 150, pct: 43, color: 'bg-brand-400' },
  ];

  return (
    <div className="flex flex-col h-full bg-[#F8FBFA] text-ink px-3.5 pt-3">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[12px] font-bold">Monthly budgets</span>
        <span className="text-[10px] font-semibold text-brand-600 bg-brand-50 px-2 py-0.5 rounded-full">Dec 2026</span>
      </div>

      <div className="bg-white rounded-2xl border border-surface-border p-3 flex items-center gap-3 mb-3">
        <div className="relative w-16 h-16 flex-shrink-0">
          <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
            <circle cx="18" cy="18" r="15" fill="none" stroke="#E8EFEA" strokeWidth="3.8" />
            <circle
              cx="18"
              cy="18"
              r="15"
              fill="none"
              stroke="#168A57"
              strokeWidth="3.8"
              strokeDasharray="64 100"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-[12px] font-extrabold">64%</span>
            <span className="text-[8px] text-ink-muted">used</span>
          </div>
        </div>
        <div>
          <p className="text-[10px] text-ink-muted">Remaining safe spend</p>
          <p className="text-[19px] font-extrabold text-brand-700">$48.20 / day</p>
          <p className="text-[9px] text-ink-secondary mt-0.5">11 days left in December</p>
        </div>
      </div>

      <div className="space-y-2.5">
        {budgets.map((b) => (
          <div key={b.name} className="bg-white rounded-xl border border-surface-border p-2.5">
            <div className="flex items-center justify-between text-[11px] mb-1.5">
              <span className="font-semibold">{b.name}</span>
              <span className="text-ink-secondary">
                <strong className="text-ink">${b.spent}</strong> / ${b.limit}
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-surface-muted overflow-hidden">
              <div className={`h-full rounded-full ${b.color}`} style={{ width: `${b.pct}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AccountsScreen() {
  const wallets = [
    { name: 'Primary Bank', currency: 'USD', balance: '$2,840.00', sub: 'Checking · ••4821' },
    { name: 'Cash Wallet', currency: 'USD', balance: '$186.50', sub: 'Offline cash' },
    { name: 'Euro Trip', currency: 'EUR', balance: '€420.00', sub: 'Travel wallet' },
  ];

  return (
    <div className="flex flex-col h-full bg-[#F8FBFA] text-ink px-3.5 pt-3">
      <p className="text-[12px] font-bold mb-2">Accounts & Wallets</p>
      <div className="bg-brand-900 text-white rounded-2xl p-3.5 mb-3">
        <p className="text-[10px] text-white/70">Total Net Balance</p>
        <p className="text-[22px] font-extrabold mt-0.5">$3,482.50</p>
        <div className="mt-2 inline-flex items-center gap-1 text-[10px] bg-white/10 px-2 py-0.5 rounded-full text-brand-200">
          <span>3 active currencies</span>
        </div>
      </div>

      <div className="space-y-2">
        {wallets.map((w) => (
          <div key={w.name} className="bg-white rounded-xl border border-surface-border px-3 py-2.5 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-bold">{w.name}</p>
              <p className="text-[9px] text-ink-muted">{w.sub}</p>
            </div>
            <div className="text-right">
              <p className="text-[11px] font-extrabold">{w.balance}</p>
              <p className="text-[9px] text-brand-600 font-semibold">{w.currency}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function InsightsScreen() {
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const heatmap = [2, 1, 3, 1, 2, 3, 0, 1, 2, 1, 0, 3, 2, 1, 2, 0, 1, 2, 1, 1, 3];
  const shades = ['bg-surface-muted', 'bg-brand-100', 'bg-brand-300', 'bg-brand-600'];

  return (
    <div className="flex flex-col h-full bg-[#F8FBFA] text-ink px-3.5 pt-3">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[12px] font-bold">Spending insights</span>
        <span className="text-[10px] font-semibold text-brand-700">-14% vs Nov</span>
      </div>

      <div className="bg-white rounded-2xl border border-surface-border p-3 mb-3">
        <p className="text-[10px] text-ink-muted font-medium mb-2">Weekly cashflow</p>
        <div className="flex items-end justify-between h-16 gap-1.5 px-1">
          {[45, 78, 52, 92, 60, 38, 66].map((h, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
              <div
                className={`w-full rounded-t-md ${i === 3 ? 'bg-brand-600' : 'bg-brand-200'}`}
                style={{ height: `${h}%` }}
              />
            </div>
          ))}
        </div>
        <div className="flex justify-between px-1 mt-1">
          {days.map((d, i) => (
            <span key={i} className="text-[8px] text-ink-muted font-medium flex-1 text-center">
              {d}
            </span>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-surface-border p-3">
        <div className="flex items-center justify-between mb-2">
          <p className="text-[10px] font-bold">Calm spending calendar</p>
          <span className="text-[9px] text-brand-600 font-semibold">4 zero-spend days</span>
        </div>
        <div className="grid grid-cols-7 gap-1.5">
          {heatmap.map((level, idx) => (
            <div key={idx} className={`aspect-square rounded-md ${shades[level]}`} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function PhoneMockup({
  screen,
  className = '',
  compact = false,
}: {
  screen: ScreenType;
  className?: string;
  compact?: boolean;
}) {
  return (
    <div
      className={`relative mx-auto rounded-[2.2rem] bg-[#0B1E15] p-[9px] shadow-phone ${
        compact ? 'w-[238px] h-[476px]' : 'w-[268px] h-[534px]'
      } ${className}`}
    >
      {/* Dynamic island */}
      <div className="absolute top-[16px] left-1/2 -translate-x-1/2 w-[74px] h-[18px] bg-[#0B1E15] rounded-full z-20" />

      {/* Screen */}
      <div className="w-full h-full bg-[#F8FBFA] rounded-[1.7rem] overflow-hidden flex flex-col relative">
        {/* Status bar */}
        <div className="h-7 px-5 flex items-center justify-between text-[9px] font-bold text-ink/80 bg-transparent z-10 flex-shrink-0">
          <span>9:41</span>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-1.5 rounded-sm bg-ink/70" />
            <span className="w-3.5 h-2 rounded-[2px] border border-ink/70 relative">
              <span className="absolute inset-[1px] right-[2px] bg-ink/70 rounded-[1px]" />
            </span>
          </div>
        </div>

        {/* Active App View */}
        <div className="flex-1 overflow-hidden relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={screen}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full"
            >
              {screen === 'add' && <AddScreen />}
              {screen === 'transactions' && <TransactionsScreen />}
              {screen === 'budgets' && <BudgetsScreen />}
              {screen === 'accounts' && <AccountsScreen />}
              {screen === 'insights' && <InsightsScreen />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom App Tab Bar */}
        <div className="h-12 bg-white border-t border-surface-border px-3 flex items-center justify-between flex-shrink-0">
          {[
            { id: 'transactions', label: 'Feed', icon: Wallet },
            { id: 'budgets', label: 'Budgets', icon: PieChart },
            { id: 'add', label: 'Add', icon: Plus, isFab: true },
            { id: 'accounts', label: 'Wallets', icon: CreditCard },
            { id: 'insights', label: 'Stats', icon: BarChart3 },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = screen === tab.id;
            if (tab.isFab) {
              return (
                <div
                  key={tab.id}
                  className="w-8 h-8 rounded-full bg-brand-600 text-white flex items-center justify-center shadow-soft -mt-3"
                >
                  <Icon className="w-4 h-4" />
                </div>
              );
            }
            return (
              <div
                key={tab.id}
                className={`flex flex-col items-center gap-0.5 ${active ? 'text-brand-600' : 'text-ink-muted'}`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="text-[8px] font-semibold">{tab.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
