import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { TOOLS } from '../data/siteData';
import { usePageSeo } from '../lib/seo';
import { StoreBadges } from '../components/StoreBadges';
import { BottomCta } from '../components/BottomCta';

function fmt(n: number) {
  return '$' + Math.round(n).toLocaleString();
}

function InputField({
  label,
  value,
  onChange,
  min = 0,
  step = 10,
}: {
  label: string;
  value: number;
  onChange: (val: number) => void;
  min?: number;
  step?: number;
}) {
  return (
    <div>
      <label className="block text-xs font-bold uppercase tracking-wider text-ink-muted mb-1.5">{label}</label>
      <input
        type="number"
        min={min}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value) || 0)}
        className="w-full px-4 py-3 rounded-xl bg-surface border border-surface-border text-base font-bold text-ink focus:outline-none focus:ring-2 focus:ring-brand-500"
      />
    </div>
  );
}

function ResultCard({
  headline,
  value,
  items,
}: {
  headline: string;
  value: string;
  items: { label: string; value: string }[];
}) {
  return (
    <div className="bg-brand-950 text-white rounded-3xl p-7 shadow-card">
      <p className="text-xs uppercase tracking-wider text-brand-200 font-semibold">{headline}</p>
      <p className="text-4xl sm:text-5xl font-extrabold tracking-tight mt-2">{value}</p>
      <div className="mt-6 pt-5 border-t border-white/10 space-y-3">
        {items.map((item) => (
          <div key={item.label} className="flex items-center justify-between text-sm">
            <span className="text-white/70">{item.label}</span>
            <span className="font-bold text-white">{item.value}</span>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-5 border-t border-white/10">
        <p className="text-xs text-white/65 mb-3">Track this number automatically in MonkeySpend:</p>
        <StoreBadges placement="tool_result" variant="light" size="sm" />
      </div>
    </div>
  );
}

export function ToolDetailPage() {
  const { slug } = useParams();
  const tool = TOOLS.find((t) => t.slug === slug) || TOOLS[0];

  // Shared calculator states (all client-side — zero server load!)
  const [monthlyIncome, setMonthlyIncome] = useState(3500);
  const [annualSalary, setAnnualSalary] = useState(60000);
  const [taxRate, setTaxRate] = useState(18);
  const [principal, setPrincipal] = useState(5000);
  const [monthlyContribution, setMonthlyContribution] = useState(300);
  const [rate, setRate] = useState(8);
  const [years, setYears] = useState(10);
  const [debtBalance, setDebtBalance] = useState(8500);
  const [debtApr, setDebtApr] = useState(18);
  const [debtPayment, setDebtPayment] = useState(320);
  const [goalAmount, setGoalAmount] = useState(12000);
  const [currentSavings, setCurrentSavings] = useState(2000);
  const [goalMonths, setGoalMonths] = useState(18);
  const [loanAmount, setLoanAmount] = useState(200000);

  usePageSeo(`${tool.name} — Free Online Tool | MonkeySpend`, tool.description);

  const renderCalculator = () => {
    switch (tool.slug) {
      case 'salary-calculator': {
        const annualNet = annualSalary * (1 - Math.min(60, Math.max(0, taxRate)) / 100);
        const monthlyNet = annualNet / 12;
        const annualTax = annualSalary - annualNet;
        return (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 bg-white rounded-3xl border border-surface-border p-7 shadow-card space-y-5">
              <InputField label="Annual Gross Salary ($)" value={annualSalary} onChange={setAnnualSalary} step={1000} />
              <InputField label="Effective Tax & Deductions (%)" value={taxRate} onChange={setTaxRate} step={1} />
            </div>
            <div className="lg:col-span-6">
              <ResultCard
                headline="Monthly take-home pay"
                value={fmt(monthlyNet)}
                items={[
                  { label: 'Annual Net Pay', value: fmt(annualNet) },
                  { label: 'Bi-weekly Paycheck', value: fmt(annualNet / 26) },
                  { label: 'Estimated Annual Tax', value: fmt(annualTax) },
                ]}
              />
            </div>
          </div>
        );
      }

      case 'compound-interest-calculator': {
        const r = rate / 100 / 12;
        const n = years * 12;
        const future =
          r > 0
            ? principal * Math.pow(1 + r, n) + monthlyContribution * ((Math.pow(1 + r, n) - 1) / r)
            : principal + monthlyContribution * n;
        const totalContrib = principal + monthlyContribution * n;
        const interestEarned = future - totalContrib;
        return (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 bg-white rounded-3xl border border-surface-border p-7 shadow-card space-y-5">
              <InputField label="Starting Balance ($)" value={principal} onChange={setPrincipal} step={500} />
              <InputField label="Monthly Contribution ($)" value={monthlyContribution} onChange={setMonthlyContribution} step={50} />
              <InputField label="Annual Return (%)" value={rate} onChange={setRate} step={0.5} />
              <InputField label="Years to Grow" value={years} onChange={setYears} min={1} step={1} />
            </div>
            <div className="lg:col-span-6">
              <ResultCard
                headline={`Projected value after ${years} yrs`}
                value={fmt(future)}
                items={[
                  { label: 'Total Contributions', value: fmt(totalContrib) },
                  { label: 'Compound Interest Earned', value: fmt(interestEarned) },
                  { label: 'Monthly Growth Equivalent', value: fmt(future / Math.max(1, n)) },
                ]}
              />
            </div>
          </div>
        );
      }

      case 'inflation-calculator': {
        const futureCost = principal * Math.pow(1 + rate / 100, years);
        const purchasingPower = principal / Math.pow(1 + rate / 100, years);
        return (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 bg-white rounded-3xl border border-surface-border p-7 shadow-card space-y-5">
              <InputField label="Current Amount ($)" value={principal} onChange={setPrincipal} step={500} />
              <InputField label="Annual Inflation Rate (%)" value={rate} onChange={setRate} step={0.5} />
              <InputField label="Number of Years" value={years} onChange={setYears} min={1} step={1} />
            </div>
            <div className="lg:col-span-6">
              <ResultCard
                headline={`Same cost in ${years} years`}
                value={fmt(futureCost)}
                items={[
                  { label: 'Today’s Value', value: fmt(principal) },
                  { label: 'Future Purchasing Power', value: fmt(purchasingPower) },
                  { label: 'Total Price Increase', value: `+${Math.round(((futureCost - principal) / Math.max(1, principal)) * 100)}%` },
                ]}
              />
            </div>
          </div>
        );
      }

      case 'debt-payoff-calculator': {
        const mr = debtApr / 100 / 12;
        const minInterest = debtBalance * mr;
        let months = 0;
        let totalInterest = 0;
        if (debtPayment > minInterest && debtBalance > 0) {
          let bal = debtBalance;
          while (bal > 0 && months < 600) {
            const interest = bal * mr;
            totalInterest += interest;
            bal = bal + interest - debtPayment;
            months += 1;
          }
        }
        return (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 bg-white rounded-3xl border border-surface-border p-7 shadow-card space-y-5">
              <InputField label="Current Debt Balance ($)" value={debtBalance} onChange={setDebtBalance} step={250} />
              <InputField label="Interest Rate / APR (%)" value={debtApr} onChange={setDebtApr} step={0.5} />
              <InputField label="Monthly Payment ($)" value={debtPayment} onChange={setDebtPayment} step={25} />
            </div>
            <div className="lg:col-span-6">
              <ResultCard
                headline="Estimated payoff time"
                value={months > 0 ? `${months} months` : 'Increase payment'}
                items={[
                  { label: 'Years to Debt-Free', value: months > 0 ? `${(months / 12).toFixed(1)} yrs` : '—' },
                  { label: 'Total Interest Paid', value: months > 0 ? fmt(totalInterest) : '—' },
                  { label: 'Total Amount Paid', value: months > 0 ? fmt(debtBalance + totalInterest) : '—' },
                ]}
              />
            </div>
          </div>
        );
      }

      case 'savings-goal-calculator': {
        const remaining = Math.max(0, goalAmount - currentSavings);
        const monthlyNeeded = remaining / Math.max(1, goalMonths);
        return (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 bg-white rounded-3xl border border-surface-border p-7 shadow-card space-y-5">
              <InputField label="Target Savings Goal ($)" value={goalAmount} onChange={setGoalAmount} step={500} />
              <InputField label="Saved So Far ($)" value={currentSavings} onChange={setCurrentSavings} step={250} />
              <InputField label="Months Until Target" value={goalMonths} onChange={setGoalMonths} min={1} step={1} />
            </div>
            <div className="lg:col-span-6">
              <ResultCard
                headline="Save this every month"
                value={fmt(monthlyNeeded)}
                items={[
                  { label: 'Weekly Equivalent', value: fmt(monthlyNeeded / 4.33) },
                  { label: 'Remaining to Save', value: fmt(remaining) },
                  { label: 'Daily Habit', value: fmt(monthlyNeeded / 30) },
                ]}
              />
            </div>
          </div>
        );
      }

      case 'loan-emi-calculator': {
        const mr = rate / 100 / 12;
        const n = Math.max(1, years * 12);
        const emi = mr > 0 ? (loanAmount * mr * Math.pow(1 + mr, n)) / (Math.pow(1 + mr, n) - 1) : loanAmount / n;
        const totalPaid = emi * n;
        const totalInterest = totalPaid - loanAmount;
        return (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 bg-white rounded-3xl border border-surface-border p-7 shadow-card space-y-5">
              <InputField label="Loan / Mortgage Amount ($)" value={loanAmount} onChange={setLoanAmount} step={5000} />
              <InputField label="Annual Interest Rate (%)" value={rate} onChange={setRate} step={0.25} />
              <InputField label="Loan Term (Years)" value={years} onChange={setYears} min={1} step={1} />
            </div>
            <div className="lg:col-span-6">
              <ResultCard
                headline="Estimated monthly payment"
                value={fmt(emi)}
                items={[
                  { label: 'Principal Amount', value: fmt(loanAmount) },
                  { label: 'Total Interest', value: fmt(totalInterest) },
                  { label: 'Total Repayment', value: fmt(totalPaid) },
                ]}
              />
            </div>
          </div>
        );
      }

      default: {
        const needs = monthlyIncome * 0.5;
        const wants = monthlyIncome * 0.3;
        const savings = monthlyIncome * 0.2;
        return (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 bg-white rounded-3xl border border-surface-border p-7 shadow-card space-y-5">
              <InputField label="Monthly Take-Home Pay ($)" value={monthlyIncome} onChange={setMonthlyIncome} step={100} />
              <p className="text-xs text-ink-muted leading-relaxed">
                The 50/30/20 rule is the simplest starting point for calm budgeting: half for essentials, 30% for fun & flexibility, and 20% for savings or paying off debt.
              </p>
            </div>
            <div className="lg:col-span-6">
              <ResultCard
                headline="Monthly savings target (20%)"
                value={fmt(savings)}
                items={[
                  { label: 'Needs — Rent, Groceries, Bills (50%)', value: fmt(needs) },
                  { label: 'Wants — Dining, Travel, Fun (30%)', value: fmt(wants) },
                  { label: 'Savings & Debt Payoff (20%)', value: fmt(savings) },
                ]}
              />
            </div>
          </div>
        );
      }
    }
  };

  return (
    <>
      <section className="py-14 hero-grid-bg border-b border-surface-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/tools" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:underline mb-6">
            <ArrowLeft className="w-4 h-4" />
            All free tools
          </Link>
          <span className="inline-flex px-3 py-1 rounded-full bg-brand-50 text-brand-700 border border-brand-200 text-xs font-bold mb-4">
            {tool.keywordTag} · Client-side calculator
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-ink">{tool.name}</h1>
          <p className="mt-3 text-base text-ink-secondary max-w-2xl">{tool.description}</p>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">{renderCalculator()}</div>
      </section>

      <BottomCta />
    </>
  );
}
