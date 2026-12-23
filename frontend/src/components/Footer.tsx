import { Link } from 'react-router-dom';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="bg-brand-950 text-white/80 pt-14 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-12 border-b border-white/10">
          <div className="col-span-2 md:col-span-1">
            <Logo dark />
            <p className="text-xs text-white/60 mt-3 leading-relaxed max-w-[200px]">
              Calm daily expense tracking & budgeting built for iOS and Android.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-3">Product</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/features" className="hover:text-white transition-colors">All Features</Link></li>
              <li><Link to="/features/expense-tracker" className="hover:text-white transition-colors">Expense Tracker</Link></li>
              <li><Link to="/features/budget-planner" className="hover:text-white transition-colors">Budget Planner</Link></li>
              <li><Link to="/features/multi-currency" className="hover:text-white transition-colors">Multi-Currency</Link></li>
              <li><Link to="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
              <li><Link to="/download" className="hover:text-white transition-colors">Download App</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-3">Free Tools</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/tools/50-30-20-budget-calculator" className="hover:text-white transition-colors">50/30/20 Calculator</Link></li>
              <li><Link to="/tools/salary-calculator" className="hover:text-white transition-colors">Salary Calculator</Link></li>
              <li><Link to="/tools/compound-interest-calculator" className="hover:text-white transition-colors">Compound Interest</Link></li>
              <li><Link to="/tools/inflation-calculator" className="hover:text-white transition-colors">Inflation Calculator</Link></li>
              <li><Link to="/tools/debt-payoff-calculator" className="hover:text-white transition-colors">Debt Payoff</Link></li>
              <li><Link to="/templates" className="hover:text-white transition-colors">CSV Templates</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-3">Compare</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/compare/spendee" className="hover:text-white transition-colors">vs Spendee</Link></li>
              <li><Link to="/compare/money-lover" className="hover:text-white transition-colors">vs Money Lover</Link></li>
              <li><Link to="/compare/monefy" className="hover:text-white transition-colors">vs Monefy</Link></li>
              <li><Link to="/compare/money-manager" className="hover:text-white transition-colors">vs Money Manager</Link></li>
              <li><Link to="/compare/moneymatter" className="hover:text-white transition-colors">vs MoneyMatter</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-3">Learn</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/guides" className="hover:text-white transition-colors">All Guides</Link></li>
              <li><Link to="/guides/how-to-track-daily-expenses" className="hover:text-white transition-colors">Track Daily Expenses</Link></li>
              <li><Link to="/guides/3-budgeting-rules-that-work" className="hover:text-white transition-colors">3 Budgeting Rules</Link></li>
              <li><Link to="/guides/20-tips-to-save-on-groceries-and-shopping" className="hover:text-white transition-colors">Save on Groceries</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50">
          <p>© {new Date().getFullYear()} MonkeySpend. All rights reserved.</p>
          <p>Subscriptions managed inside Google Play &amp; Apple App Store — no web checkout.</p>
        </div>
      </div>
    </footer>
  );
}
