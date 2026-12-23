export interface Plan {
  slug: string;
  name: string;
  price_label: string;
  billing_period: string;
  description: string;
  badge: string | null;
  is_featured: boolean;
  cta_label: string;
  features: string[];
}

export interface FaqItem {
  slug: string;
  question: string;
  answer: string;
  category: string;
}

export interface ScreenshotItem {
  slug: string;
  title: string;
  caption: string;
  screen_type: 'transactions' | 'add' | 'budgets' | 'accounts' | 'insights';
  image_url: string | null;
}

export interface GuideItem {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  read_time: string;
  published_date: string;
  content: string[];
}

export interface FeatureItem {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  icon: string;
  highlights: string[];
  statLabel: string;
  statValue: string;
  screenType: 'transactions' | 'add' | 'budgets' | 'accounts' | 'insights';
}

export interface CompetitorItem {
  slug: string;
  name: string;
  shortName: string;
  website: string;
  headline: string;
  summary: string;
  bestFor: string;
  monkeySpendEdge: string;
  rows: {
    label: string;
    monkeyspend: string;
    competitor: string;
    winner: 'ms' | 'tie' | 'them';
  }[];
  reasonsToSwitch: {
    title: string;
    detail: string;
  }[];
}

export interface ToolItem {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  keywordTag: string;
  icon: string;
}

export interface TemplateItem {
  slug: string;
  name: string;
  description: string;
  category: string;
  rowsCount: string;
  filename: string;
  headers: string[];
  sampleRows: string[][];
}

export const STORE_URLS = {
  playstore: 'https://play.google.com/store/apps/details?id=com.monkeyspend.app',
  appstore: 'https://apps.apple.com/app/monkeyspend-expense-tracker/id0000000000',
};

export const FALLBACK_PLANS: Plan[] = [
  {
    slug: 'free',
    name: 'Free',
    price_label: '$0',
    billing_period: 'forever',
    description: 'Everything you need to track daily spending and build a calm money habit.',
    badge: null,
    is_featured: false,
    cta_label: 'Get the app',
    features: [
      'Unlimited manual expense & income tracking',
      'Up to 3 wallets (Cash, Bank, Card)',
      'Monthly budgets & category limits',
      'Works 100% offline with local storage',
      'Basic monthly spending overview',
    ],
  },
  {
    slug: 'pro-monthly',
    name: 'Pro Monthly',
    price_label: '$4.99',
    billing_period: '/ month',
    description: 'Flexible monthly unlock billed directly inside Google Play or the App Store.',
    badge: null,
    is_featured: false,
    cta_label: 'Get the app',
    features: [
      'Everything in Free',
      'Unlimited wallets & accounts',
      'Cloud sync & encrypted auto-backup',
      'Receipt photo attachments',
      'Multi-currency conversion (120+ currencies)',
    ],
  },
  {
    slug: 'pro-yearly',
    name: 'Pro Yearly',
    price_label: '$39.99',
    billing_period: '/ year',
    description: 'Save 33% every year. Manage or cancel anytime in your phone store settings.',
    badge: 'Save 33%',
    is_featured: true,
    cta_label: 'Get Pro in the app',
    features: [
      'Everything in Pro Monthly',
      'Shared family & couple budgets',
      'Advanced reports, trends & CSV/PDF export',
      'Custom categories, tags & icons',
      'Priority support & early feature access',
    ],
  },
];

export const FALLBACK_FAQS: FaqItem[] = [
  {
    slug: 'why-does-it-cost-usd-4',
    question: 'Do I pay on the website or inside the app?',
    answer:
      'All subscriptions are handled strictly inside the MonkeySpend mobile app through Google Play or the Apple App Store. There is no payment gateway or checkout on monkeyspend.com — making upgrades safer, one-tap, and easy to cancel anytime from your store settings.',
    category: 'pricing',
  },
  {
    slug: 'do-i-need-to-connect-bank',
    question: 'Do I need to connect my bank account?',
    answer:
      'No. MonkeySpend is designed to work effortlessly without risky bank credentials or OTP prompts. Logging a coffee or grocery trip takes under 5 seconds, and your financial data stays completely private.',
    category: 'privacy',
  },
  {
    slug: 'does-it-work-offline',
    question: 'Does MonkeySpend work offline?',
    answer:
      'Yes. You can log expenses, check your remaining daily budget, and browse past transactions on flights, subways, or low-signal trips. Changes sync automatically when you come back online (Pro).',
    category: 'features',
  },
  {
    slug: 'multi-currency-support',
    question: 'Can I track expenses in different currencies?',
    answer:
      'Yes! MonkeySpend supports 120+ global currencies including INR, USD, EUR, GBP, AED, SGD, CAD, and JPY — ideal for travelers, expats, and freelancers working across borders.',
    category: 'features',
  },
  {
    slug: 'switch-from-other-apps',
    question: 'Can I switch from Spendee, Money Lover, Monefy, or Money Manager?',
    answer:
      'Yes. You can export your past history as CSV from your existing tracker and recreate your categories and opening balances in under two minutes. Pro also lets you export clean CSV/PDF backups anytime.',
    category: 'general',
  },
  {
    slug: 'cancel-or-restore-pro',
    question: 'Can I keep my data if I stop paying for Pro?',
    answer:
      'Absolutely. If you cancel Pro, your account gently moves back to the Free plan and you keep full read access to all your historical transactions and reports. Your data is never locked or deleted.',
    category: 'pricing',
  },
];

export const FALLBACK_SCREENSHOTS: ScreenshotItem[] = [
  {
    slug: 'transactions',
    title: 'Transactions',
    caption: 'A clean timeline of everything coming in and going out — zero clutter.',
    screen_type: 'transactions',
    image_url: null,
  },
  {
    slug: 'add-expense',
    title: 'Add in 3 seconds',
    caption: 'Big keypad, smart category chips, and instant wallet selection.',
    screen_type: 'add',
    image_url: null,
  },
  {
    slug: 'budgets',
    title: 'Budgets',
    caption: 'Visual monthly limits with calm progress rings so you never overspend.',
    screen_type: 'budgets',
    image_url: null,
  },
  {
    slug: 'accounts',
    title: 'Accounts & Wallets',
    caption: 'Track cash, bank accounts, cards, and travel wallets in one view.',
    screen_type: 'accounts',
    image_url: null,
  },
  {
    slug: 'insights',
    title: 'Calendar & Insights',
    caption: 'Spot spending streaks, top categories, and saving days at a glance.',
    screen_type: 'insights',
    image_url: null,
  },
];

export const FEATURES: FeatureItem[] = [
  {
    slug: 'expense-tracker',
    name: 'Daily Expense Tracker',
    tagline: 'Log every coffee, bill, and transfer in under 3 seconds.',
    description:
      'Built for speed so you actually stick with it. Big thumb-friendly keypad, smart recent categories, and instant wallet switching — even without internet.',
    icon: 'Receipt',
    highlights: [
      'One-tap income, expense, and transfer entry',
      'Receipt photo attachments & searchable notes',
      'Works 100% offline with instant local save',
      'Zero bank login required',
    ],
    statLabel: 'Average log time',
    statValue: '3.2 sec',
    screenType: 'add',
  },
  {
    slug: 'budget-planner',
    name: 'Smart Budget Planner',
    tagline: 'Know how much you can safely spend today.',
    description:
      'Set monthly or weekly limits per category. MonkeySpend automatically calculates your safe daily allowance so you course-correct before month-end.',
    icon: 'PieChart',
    highlights: [
      'Category limits with soft progress bars',
      'Daily safe-to-spend balance card',
      'Rollover budgets for irregular bills',
      'Gentle alerts at 80% and 100%',
    ],
    statLabel: 'Overspending drop',
    statValue: '-28%',
    screenType: 'budgets',
  },
  {
    slug: 'multi-currency',
    name: 'Multi-Currency Wallets',
    tagline: 'Built for travelers, expats, and global freelancers.',
    description:
      'Track cash in USD, cards in EUR, savings in INR, and freelance income in GBP inside one clean home dashboard with live base-currency totals.',
    icon: 'Globe',
    highlights: [
      '120+ world currencies supported',
      'Dedicated trip & vacation wallets',
      'Custom exchange rates when traveling offline',
      'Instant consolidated net balance',
    ],
    statLabel: 'Supported currencies',
    statValue: '120+',
    screenType: 'accounts',
  },
  {
    slug: 'savings-goals',
    name: 'Savings Goals',
    tagline: 'Turn vague wishes into dated milestones.',
    description:
      'Whether it is an emergency fund, a Japan trip, or a new laptop, watch every small deposit fill your progress ring and celebrate each milestone.',
    icon: 'Target',
    highlights: [
      'Target dates & suggested monthly saves',
      'Dedicated goal progress trackers',
      'Flexible contributions anytime',
      'Visual milestones without spreadsheet math',
    ],
    statLabel: 'Avg. goal hit rate',
    statValue: '2.4x',
    screenType: 'insights',
  },
  {
    slug: 'reports-and-insights',
    name: 'Calendar & Insights',
    tagline: 'Spot spending streaks and quiet money leaks.',
    description:
      'Switch between a monthly spending calendar, category breakdown, and cashflow trends to see where your money actually went.',
    icon: 'BarChart3',
    highlights: [
      'Day-by-day spending calendar heatmap',
      'Category share vs. previous month',
      'Clean CSV & PDF export (Pro)',
      'Instant search & tag filters',
    ],
    statLabel: 'Clarity score',
    statValue: '4.9/5',
    screenType: 'transactions',
  },
  {
    slug: 'shared-budgets',
    name: 'Shared Family & Couple Budgets',
    tagline: 'Split household groceries, rent, and trips calmly.',
    description:
      'Keep shared wallets synced across partners or roommates without mixing up your personal spending accounts.',
    icon: 'Users',
    highlights: [
      'Shared wallets for couples & families',
      'Separate personal & household views',
      'Real-time encrypted cloud sync (Pro)',
      'Clear monthly settlement totals',
    ],
    statLabel: 'Setup time',
    statValue: '< 60s',
    screenType: 'accounts',
  },
];

export const COMPETITORS: CompetitorItem[] = [
  {
    slug: 'spendee',
    name: 'Spendee',
    shortName: 'Spendee',
    website: 'spendee.com',
    headline: 'MonkeySpend vs Spendee',
    summary:
      'Looking for a calmer, faster, and more affordable Spendee alternative without forced bank-sync paywalls? See how MonkeySpend compares.',
    bestFor: 'Users who want fast offline tracking & fair yearly pricing',
    monkeySpendEdge: 'Zero forced bank linking, cleaner 3-second entry, and lower annual Pro price.',
    rows: [
      { label: 'Core expense & income tracking', monkeyspend: 'Unlimited Free', competitor: 'Limited wallets Free', winner: 'ms' },
      { label: 'Works 100% offline', monkeyspend: 'Yes (Free)', competitor: 'Partial', winner: 'ms' },
      { label: 'Multi-currency support', monkeyspend: '120+ currencies', competitor: 'Paid tier', winner: 'tie' },
      { label: 'No bank login required', monkeyspend: 'Private by default', competitor: 'Bank sync pushed', winner: 'ms' },
      { label: 'Yearly Pro pricing', monkeyspend: '$39.99 / yr', competitor: 'Higher tiered plans', winner: 'ms' },
      { label: 'Free web calculators & CSV templates', monkeyspend: '7 tools + 5 templates', competitor: 'Regional calculators', winner: 'ms' },
    ],
    reasonsToSwitch: [
      { title: 'Faster daily logging', detail: 'Add an expense in 3 seconds with thumb-first keypad and recent category chips.' },
      { title: 'Predictable single Pro tier', detail: 'No confusing split between Plus and Premium plans — one simple Pro unlock in the app.' },
      { title: 'Privacy-first architecture', detail: 'You never have to share bank credentials or deal with broken open-banking connections.' },
    ],
  },
  {
    slug: 'money-lover',
    name: 'Money Lover',
    shortName: 'Money Lover',
    website: 'moneylover.me',
    headline: 'MonkeySpend vs Money Lover',
    summary:
      'Love Money Lover’s wallet concept but want a cleaner modern UI with fewer upsell popups? MonkeySpend keeps tracking calm and ad-free.',
    bestFor: 'People tired of cluttered ads and dated wallet screens',
    monkeySpendEdge: 'Zero banner ads, modern interface, and effortless calendar insights.',
    rows: [
      { label: 'Ad-free free experience', monkeyspend: '100% ad-free', competitor: 'Contains ads on Free', winner: 'ms' },
      { label: 'Multiple wallets & budgets', monkeyspend: '3 Free / Unlimited Pro', competitor: '1 Free wallet', winner: 'ms' },
      { label: 'Modern calm UI', monkeyspend: 'Fresh emerald design', competitor: 'Dense legacy screens', winner: 'ms' },
      { label: 'Offline logging', monkeyspend: 'Full offline support', competitor: 'Supported', winner: 'tie' },
      { label: 'CSV / PDF export', monkeyspend: 'Included in Pro', competitor: 'Included in Premium', winner: 'tie' },
      { label: 'In-app billing safety', monkeyspend: 'Play / App Store only', competitor: 'Store & web billing', winner: 'ms' },
    ],
    reasonsToSwitch: [
      { title: '3 free wallets instead of 1', detail: 'Separate Cash, Bank, and Card right away on the Free plan without upgrading.' },
      { title: 'Zero distracting ads', detail: 'Open the app, log your coffee, and close it in 3 seconds without closing banners.' },
      { title: 'Built-in safe daily spend', detail: 'See exactly what is left to spend today instead of staring at raw monthly totals.' },
    ],
  },
  {
    slug: 'monefy',
    name: 'Monefy',
    shortName: 'Monefy',
    website: 'monefy.com',
    headline: 'MonkeySpend vs Monefy',
    summary:
      'Monefy made one-tap pie tracking popular, but MonkeySpend pairs that same speed with real monthly budgets, savings goals, and clean timelines.',
    bestFor: 'Monefy fans who outgrew a single pie chart',
    monkeySpendEdge: 'Same 3-second speed plus proper budgets, accounts, and spending calendar.',
    rows: [
      { label: 'Quick-add speed', monkeyspend: '3-second keypad', competitor: 'Fast pie-tap', winner: 'tie' },
      { label: 'Per-category monthly budgets', monkeyspend: 'Yes (Free)', competitor: 'Limited', winner: 'ms' },
      { label: 'Transaction timeline & search', monkeyspend: 'Clean chronological feed', competitor: 'Basic list', winner: 'ms' },
      { label: 'Savings goals tracker', monkeyspend: 'Built-in milestones', competitor: 'No dedicated goals', winner: 'ms' },
      { label: 'Multi-currency conversion', monkeyspend: '120+ currencies', competitor: 'Pro required', winner: 'tie' },
      { label: 'Calendar heatmap view', monkeyspend: 'Included', competitor: 'Not available', winner: 'ms' },
    ],
    reasonsToSwitch: [
      { title: 'More than a pie chart', detail: 'Track balances, transfer between wallets, and review spending day by day.' },
      { title: 'Better budget guardrails', detail: 'Set realistic caps per category so you stop guessing mid-month.' },
      { title: 'Calm visual hierarchy', detail: 'Clean typography and forest-emerald accents that feel great every time you open it.' },
    ],
  },
  {
    slug: 'money-manager',
    name: 'Money Manager (Realbyte)',
    shortName: 'Money Mgr',
    website: 'realbyteapps.com',
    headline: 'MonkeySpend vs Money Manager',
    summary:
      'Realbyte’s Money Manager is powerful for double-entry accounting fans, but feels intimidating. MonkeySpend gives you the clarity without spreadsheet complexity.',
    bestFor: 'Anyone who finds accounting-style apps too complex',
    monkeySpendEdge: 'Modern UX, effortless onboarding, and instant daily safe-to-spend clarity.',
    rows: [
      { label: 'Learning curve', monkeyspend: 'Zero — ready in 30s', competitor: 'Steep accounting UI', winner: 'ms' },
      { label: 'Modern design & animations', monkeyspend: 'Clean contemporary UI', competitor: 'Utility spreadsheet look', winner: 'ms' },
      { label: 'Offline reliability', monkeyspend: 'Yes (100% offline)', competitor: 'Yes', winner: 'tie' },
      { label: 'Account & transfer tracking', monkeyspend: 'Cash, Bank, Card', competitor: 'Double-entry accounts', winner: 'tie' },
      { label: 'Shared family budgets', monkeyspend: 'Pro cloud sync', competitor: 'Manual backup focus', winner: 'ms' },
      { label: 'Free financial calculators', monkeyspend: '7 built-in web tools', competitor: 'App-only', winner: 'ms' },
    ],
    reasonsToSwitch: [
      { title: 'Effortless daily habit', detail: 'You do not need to learn debit/credit bookkeeping just to track groceries and rent.' },
      { title: 'Automatic safe-to-spend view', detail: 'Know instantly whether you are ahead or behind your monthly pace.' },
      { title: 'Seamless cloud backup', detail: 'Upgrade in the app for automatic encrypted sync across your devices.' },
    ],
  },
  {
    slug: 'moneymatter',
    name: 'MoneyMatter',
    shortName: 'MoneyMatter',
    website: 'moneymatter.app',
    headline: 'MonkeySpend vs MoneyMatter',
    summary:
      'MoneyMatter focuses on desktop power users and APIs. MonkeySpend is built mobile-first for effortless everyday tracking on iOS and Android.',
    bestFor: 'Mobile-first trackers who want instant setup on their phone',
    monkeySpendEdge: 'No desktop server or API setup — install from Play Store / App Store and start.',
    rows: [
      { label: 'Mobile-first experience', monkeyspend: 'Native iOS & Android', competitor: 'Web/Desktop focused', winner: 'ms' },
      { label: 'Setup time', monkeyspend: 'Under 30 seconds', competitor: 'Longer configuration', winner: 'ms' },
      { label: 'Offline expense logging', monkeyspend: 'Built-in', competitor: 'Limited offline', winner: 'ms' },
      { label: 'Categories & tags', monkeyspend: 'Custom icons & tags', competitor: 'Supported', winner: 'tie' },
      { label: 'Savings goals', monkeyspend: 'Visual progress rings', competitor: 'Supported', winner: 'tie' },
      { label: 'Ad-free clean interface', monkeyspend: 'Yes', competitor: 'Yes', winner: 'tie' },
    ],
    reasonsToSwitch: [
      { title: 'Always in your pocket', detail: 'Log expenses at the checkout counter in 3 seconds, not at your desk on Sunday night.' },
      { title: 'Zero maintenance', detail: 'No self-hosting, no API keys, no sync scripts — just open MonkeySpend and track.' },
      { title: 'Designed for calm focus', detail: 'Clear charts and daily allowances that reduce money anxiety.' },
    ],
  },
];

export const TOOLS: ToolItem[] = [
  {
    slug: '50-30-20-budget-calculator',
    name: '50/30/20 Budget Calculator',
    shortName: '50/30/20 Split',
    description: 'Split your monthly take-home pay into Needs, Wants, and Savings instantly.',
    keywordTag: 'High Demand',
    icon: 'PieChart',
  },
  {
    slug: 'salary-calculator',
    name: 'Salary & Take-Home Pay Calculator',
    shortName: 'Salary Calculator',
    description: 'Convert annual or monthly gross salary into net take-home pay after tax and deductions.',
    keywordTag: 'Most Popular',
    icon: 'Wallet',
  },
  {
    slug: 'compound-interest-calculator',
    name: 'Compound Interest Calculator',
    shortName: 'Compound Interest',
    description: 'See how monthly savings compound over 5, 10, 20, or 30 years with realistic returns.',
    keywordTag: 'Wealth',
    icon: 'TrendingUp',
  },
  {
    slug: 'inflation-calculator',
    name: 'Inflation Calculator',
    shortName: 'Inflation',
    description: 'Check how much future prices rise and what today’s money will be worth later.',
    keywordTag: 'Planning',
    icon: 'Flame',
  },
  {
    slug: 'debt-payoff-calculator',
    name: 'Debt Payoff Calculator',
    shortName: 'Debt Payoff',
    description: 'Find out how many months and how much interest you save with extra monthly payments.',
    keywordTag: 'Debt Free',
    icon: 'ShieldCheck',
  },
  {
    slug: 'savings-goal-calculator',
    name: 'Savings Goal Calculator',
    shortName: 'Savings Goal',
    description: 'Calculate the exact monthly deposit needed to hit your emergency fund or trip target.',
    keywordTag: 'Goals',
    icon: 'Target',
  },
  {
    slug: 'loan-emi-calculator',
    name: 'Loan & Mortgage EMI Calculator',
    shortName: 'Mortgage / EMI',
    description: 'Estimate your monthly payment, total interest, and payoff breakdown in seconds.',
    keywordTag: 'Loans',
    icon: 'Home',
  },
];

export const TEMPLATES: TemplateItem[] = [
  {
    slug: 'monthly-expense-tracker',
    name: 'Monthly Expense Tracker (CSV)',
    description: 'Clean day-by-day expense log with categories, payment method, and notes — opens in Excel & Google Sheets.',
    category: 'Daily Tracking',
    rowsCount: '12 sample rows',
    filename: 'monkeyspend-monthly-expense-tracker.csv',
    headers: ['Date', 'Type', 'Category', 'Account', 'Amount', 'Currency', 'Note'],
    sampleRows: [
      ['2026-12-01', 'Expense', 'Groceries', 'Card', '64.20', 'USD', 'Weekly market run'],
      ['2026-12-02', 'Expense', 'Coffee', 'Cash', '4.80', 'USD', 'Morning espresso'],
      ['2026-12-02', 'Expense', 'Transport', 'Card', '18.50', 'USD', 'Metro pass top-up'],
      ['2026-12-03', 'Income', 'Salary', 'Bank', '3200.00', 'USD', 'Monthly paycheck'],
      ['2026-12-04', 'Expense', 'Rent', 'Bank', '1150.00', 'USD', 'December rent'],
    ],
  },
  {
    slug: '50-30-20-budget-sheet',
    name: '50/30/20 Budget Planner (CSV)',
    description: 'Organize your take-home pay into Needs (50%), Wants (30%), and Savings/Debt (20%).',
    category: 'Budgeting',
    rowsCount: '9 budget lines',
    filename: 'monkeyspend-50-30-20-budget.csv',
    headers: ['Bucket', 'Category', 'Target %', 'Planned ($)', 'Actual ($)', 'Difference ($)'],
    sampleRows: [
      ['Needs', 'Rent & Utilities', '30%', '960', '960', '0'],
      ['Needs', 'Groceries', '12%', '384', '340', '+44'],
      ['Needs', 'Transport', '8%', '256', '220', '+36'],
      ['Wants', 'Dining & Coffee', '15%', '480', '410', '+70'],
      ['Savings', 'Emergency Fund', '20%', '640', '640', '0'],
    ],
  },
  {
    slug: 'travel-trip-budget',
    name: 'Multi-Currency Trip Budget (CSV)',
    description: 'Track flights, hotels, meals, and souvenirs across local and home currencies.',
    category: 'Travel',
    rowsCount: '8 trip items',
    filename: 'monkeyspend-trip-budget.csv',
    headers: ['Day', 'Category', 'Item', 'Local Currency', 'Local Amount', 'Home Amount ($)', 'Paid By'],
    sampleRows: [
      ['Day 1', 'Flights', 'Round-trip ticket', 'USD', '540', '540', 'Card'],
      ['Day 1', 'Stay', 'Boutique hotel (3 nights)', 'EUR', '360', '392', 'Card'],
      ['Day 2', 'Food', 'Cafe lunch', 'EUR', '28', '30', 'Cash'],
      ['Day 2', 'Transport', 'Airport train', 'EUR', '14', '15', 'Cash'],
    ],
  },
  {
    slug: 'debt-snowball-tracker',
    name: 'Debt Payoff Snowball Tracker (CSV)',
    description: 'List every loan or credit card, track minimum payments, and watch balances shrink.',
    category: 'Debt Free',
    rowsCount: '6 debt rows',
    filename: 'monkeyspend-debt-snowball.csv',
    headers: ['Debt Name', 'Balance ($)', 'APR %', 'Min Payment ($)', 'Extra Payment ($)', 'Status'],
    sampleRows: [
      ['Credit Card A', '1200', '21.9', '45', '150', 'Active Focus'],
      ['Auto Loan', '8400', '6.5', '240', '0', 'Minimum'],
      ['Student Loan', '14500', '4.8', '180', '0', 'Minimum'],
    ],
  },
  {
    slug: 'savings-challenge-52-week',
    name: '52-Week Savings Challenge (CSV)',
    description: 'Simple step-by-step weekly deposit log to build a starter $1,378 emergency cushion.',
    category: 'Saving',
    rowsCount: '10 starter weeks',
    filename: 'monkeyspend-52-week-savings.csv',
    headers: ['Week', 'Deposit ($)', 'Cumulative Total ($)', 'Completed'],
    sampleRows: [
      ['Week 1', '1', '1', 'Yes'],
      ['Week 2', '2', '3', 'Yes'],
      ['Week 3', '3', '6', 'No'],
      ['Week 4', '4', '10', 'No'],
      ['Week 5', '5', '15', 'No'],
    ],
  },
];

export const FALLBACK_GUIDES: GuideItem[] = [
  {
    slug: 'how-to-track-daily-expenses',
    title: 'How to Track Daily Expenses Without Burning Out',
    excerpt: 'A realistic 3-step system to record every coffee, commute, and grocery run in under 60 seconds a day.',
    category: 'Tracking',
    read_time: '5 min read',
    published_date: '2026-12-10',
    content: [
      'Most people quit expense tracking after ten days because they try to track every penny inside a bloated spreadsheet. Consistency beats perfection every single time.',
      'Step 1: Keep only 6 to 8 core categories — Groceries, Dining, Transport, Bills, Shopping, Health, Fun, and Savings.',
      'Step 2: Log expenses the moment you pay. With MonkeySpend, tapping the amount and category chip takes less than 5 seconds — even completely offline.',
      'Step 3: Do a calm 2-minute Sunday review. Look at your top three categories and adjust next week’s spending limit.',
    ],
  },
  {
    slug: '3-budgeting-rules-that-work',
    title: '3 Budgeting Rules You Need in Your Life (50/30/20 & More)',
    excerpt: 'Compare the 50/30/20 rule, Zero-Based budgeting, and the 80/20 Pay-Yourself-First method.',
    category: 'Budgeting',
    read_time: '6 min read',
    published_date: '2026-12-04',
    content: [
      'The 50/30/20 rule splits take-home pay into 50% Needs, 30% Wants, and 20% Savings or Debt Payoff. It is the easiest starting point for salaried professionals.',
      'Zero-Based budgeting assigns every dollar a specific job before the month begins. Great for irregular freelance income.',
      'The 80/20 method automates 20% to savings the day you get paid, letting you spend the remaining 80% guilt-free while tracking daily totals.',
    ],
  },
  {
    slug: '20-tips-to-save-on-groceries-and-shopping',
    title: '20 Practical Tips to Save on Groceries & Monthly Shopping',
    excerpt: 'Small habits that quietly save $150 to $300 every single month without feeling deprived.',
    category: 'Saving',
    read_time: '7 min read',
    published_date: '2026-11-28',
    content: [
      'Always shop with a written list organized by aisle and never walk into a supermarket hungry.',
      'Apply the 48-hour rule to any non-essential online purchase over $30 — add it to your cart and revisit two days later.',
      'Compare unit price per kg/liter rather than the headline sticker price, and rotate generic staples for household items.',
      'Set a weekly grocery budget inside MonkeySpend instead of a huge monthly cap so you course-correct early.',
    ],
  },
];
