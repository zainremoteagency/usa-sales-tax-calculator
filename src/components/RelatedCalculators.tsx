import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { type AppPage, formatCurrency, parseNonNegative } from '../data/taxData';

export type RelatedCalcPage = Extract<
  AppPage,
  'mortgage' | 'hourly' | 'overtime' | 'student-loan' | 'retirement-401k'
>;

interface RelatedCalculatorsProps {
  page: RelatedCalcPage;
  onBackHome: () => void;
  onNavigate: (page: AppPage) => void;
}

const TOOL_TABS: { id: RelatedCalcPage; label: string }[] = [
  { id: 'mortgage', label: 'Mortgage' },
  { id: 'hourly', label: 'Hourly to Salary' },
  { id: 'overtime', label: 'Overtime Pay' },
  { id: 'student-loan', label: 'Student Loan' },
  { id: 'retirement-401k', label: '401(k)' },
];

export function RelatedCalculators({ page, onBackHome, onNavigate }: RelatedCalculatorsProps) {
  return (
    <div className="max-w-4xl mx-auto w-full flex flex-col gap-6">
      <button
        type="button"
        onClick={onBackHome}
        className="self-start inline-flex items-center gap-1.5 font-label text-sm font-semibold text-light-secondary hover:text-light-primary transition-colors"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to USA Sales Tax Calculator
      </button>

      <div className="flex flex-wrap gap-1 p-1 rounded-lg bg-light-surface-container-low border border-light-outline-variant">
        {TOOL_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => onNavigate(t.id)}
            className={`px-3.5 py-2 rounded-md font-label text-xs font-semibold transition-colors whitespace-nowrap ${
              page === t.id
                ? 'bg-light-primary-container text-light-on-primary shadow-sm'
                : 'text-light-on-surface-variant hover:text-light-primary'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <article className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-6 sm:p-8 shadow-sm">
        {page === 'mortgage' && <MortgageCalc />}
        {page === 'hourly' && <HourlyCalc />}
        {page === 'overtime' && <OvertimeCalc />}
        {page === 'student-loan' && <StudentLoanCalc />}
        {page === 'retirement-401k' && <RetirementCalc />}
      </article>
    </div>
  );
}

function MortgageCalc() {
  const [homePrice, setHomePrice] = useState('400000');
  const [downPct, setDownPct] = useState('20');
  const [rate, setRate] = useState('6.5');
  const [years, setYears] = useState('30');

  const price = parseNonNegative(homePrice, 0);
  const dp = Math.min(100, parseNonNegative(downPct, 0));
  const principal = price * (1 - dp / 100);
  const monthlyRate = parseNonNegative(rate, 0) / 100 / 12;
  const n = Math.max(1, Math.round(parseNonNegative(years, 30) * 12));
  const monthly =
    monthlyRate === 0
      ? principal / n
      : (principal * (monthlyRate * Math.pow(1 + monthlyRate, n))) /
        (Math.pow(1 + monthlyRate, n) - 1);
  const totalInterest = Math.max(0, monthly * n - principal);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-headline text-2xl sm:text-3xl font-bold text-light-primary">
          Mortgage Calculator
        </h1>
        <p className="text-sm text-light-on-surface-variant mt-1">
          Estimate monthly principal and interest payments for a fixed-rate home loan.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-3.5">
          <InputField label="Home Price ($)" value={homePrice} onChange={setHomePrice} />
          <InputField label="Down Payment (%)" value={downPct} onChange={setDownPct} />
          <InputField label="Interest Rate (%)" value={rate} onChange={setRate} step="0.05" />
          <InputField label="Loan Term (Years)" value={years} onChange={setYears} step="1" />
        </div>
        <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-5 flex flex-col gap-3">
          <span className="font-label text-xs font-semibold text-light-on-surface-variant">
            Estimated Monthly Payment
          </span>
          <div className="font-headline text-3xl font-bold text-light-primary tabular-nums">
            {formatCurrency(monthly)}
          </div>
          <dl className="grid grid-cols-2 gap-y-2 text-sm border-t border-light-outline-variant pt-3">
            <dt className="text-light-on-surface-variant">Loan Principal</dt>
            <dd className="text-right font-semibold tabular-nums">{formatCurrency(principal)}</dd>
            <dt className="text-light-on-surface-variant">Total Interest</dt>
            <dd className="text-right font-semibold text-light-secondary tabular-nums">
              {formatCurrency(totalInterest)}
            </dd>
            <dt className="text-light-on-surface-variant">Total Paid</dt>
            <dd className="text-right font-semibold tabular-nums">
              {formatCurrency(principal + totalInterest)}
            </dd>
          </dl>
        </div>
      </div>
    </div>
  );
}

function HourlyCalc() {
  const [hourly, setHourly] = useState('30');
  const [hoursWeek, setHoursWeek] = useState('40');
  const [weeksYear, setWeeksYear] = useState('52');

  const h = parseNonNegative(hourly, 0);
  const hw = parseNonNegative(hoursWeek, 0);
  const wy = parseNonNegative(weeksYear, 0);
  const annual = h * hw * wy;
  const monthly = annual / 12;
  const biweekly = annual / 26;
  const weekly = h * hw;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-headline text-2xl sm:text-3xl font-bold text-light-primary">
          Hourly to Salary Calculator
        </h1>
        <p className="text-sm text-light-on-surface-variant mt-1">
          Convert an hourly wage into equivalent weekly, biweekly, monthly, and annual gross pay.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-3.5">
          <InputField label="Hourly Rate ($)" value={hourly} onChange={setHourly} />
          <InputField label="Hours per Week" value={hoursWeek} onChange={setHoursWeek} step="1" />
          <InputField label="Weeks per Year" value={weeksYear} onChange={setWeeksYear} step="1" />
        </div>
        <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-5 flex flex-col gap-3">
          <span className="font-label text-xs font-semibold text-light-on-surface-variant">
            Annual Gross Salary
          </span>
          <div className="font-headline text-3xl font-bold text-light-primary tabular-nums">
            {formatCurrency(annual)}
          </div>
          <dl className="grid grid-cols-2 gap-y-2 text-sm border-t border-light-outline-variant pt-3">
            <dt className="text-light-on-surface-variant">Monthly</dt>
            <dd className="text-right font-semibold tabular-nums">{formatCurrency(monthly)}</dd>
            <dt className="text-light-on-surface-variant">Biweekly</dt>
            <dd className="text-right font-semibold tabular-nums">{formatCurrency(biweekly)}</dd>
            <dt className="text-light-on-surface-variant">Weekly</dt>
            <dd className="text-right font-semibold text-light-secondary tabular-nums">
              {formatCurrency(weekly)}
            </dd>
          </dl>
        </div>
      </div>
    </div>
  );
}

function OvertimeCalc() {
  const [rate, setRate] = useState('25');
  const [regularHours, setRegularHours] = useState('40');
  const [otHours, setOtHours] = useState('8');
  const [multiplier, setMultiplier] = useState('1.5');

  const r = parseNonNegative(rate, 0);
  const reg = parseNonNegative(regularHours, 0);
  const ot = parseNonNegative(otHours, 0);
  const mult = parseNonNegative(multiplier, 1.5);
  const regPay = r * reg;
  const otPay = r * mult * ot;
  const total = regPay + otPay;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-headline text-2xl sm:text-3xl font-bold text-light-primary">
          Overtime Pay Calculator
        </h1>
        <p className="text-sm text-light-on-surface-variant mt-1">
          Calculate regular earnings plus time-and-a-half or double-time overtime wages.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-3.5">
          <InputField label="Regular Hourly Rate ($)" value={rate} onChange={setRate} />
          <InputField label="Regular Hours" value={regularHours} onChange={setRegularHours} />
          <InputField label="Overtime Hours" value={otHours} onChange={setOtHours} />
          <InputField label="Overtime Multiplier (e.g. 1.5)" value={multiplier} onChange={setMultiplier} step="0.5" />
        </div>
        <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-5 flex flex-col gap-3">
          <span className="font-label text-xs font-semibold text-light-on-surface-variant">
            Total Gross Pay
          </span>
          <div className="font-headline text-3xl font-bold text-light-primary tabular-nums">
            {formatCurrency(total)}
          </div>
          <dl className="grid grid-cols-2 gap-y-2 text-sm border-t border-light-outline-variant pt-3">
            <dt className="text-light-on-surface-variant">Regular Pay</dt>
            <dd className="text-right font-semibold tabular-nums">{formatCurrency(regPay)}</dd>
            <dt className="text-light-on-surface-variant">Overtime Rate</dt>
            <dd className="text-right tabular-nums">{formatCurrency(r * mult)}/hr</dd>
            <dt className="text-light-on-surface-variant">Overtime Pay</dt>
            <dd className="text-right font-semibold text-light-secondary tabular-nums">
              {formatCurrency(otPay)}
            </dd>
          </dl>
        </div>
      </div>
    </div>
  );
}

function StudentLoanCalc() {
  const [balance, setBalance] = useState('35000');
  const [rate, setRate] = useState('5.5');
  const [years, setYears] = useState('10');

  const principal = parseNonNegative(balance, 0);
  const mr = parseNonNegative(rate, 0) / 100 / 12;
  const n = Math.max(1, Math.round(parseNonNegative(years, 10) * 12));
  const monthly =
    mr === 0 ? principal / n : (principal * (mr * Math.pow(1 + mr, n))) / (Math.pow(1 + mr, n) - 1);
  const totalInterest = Math.max(0, monthly * n - principal);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-headline text-2xl sm:text-3xl font-bold text-light-primary">
          Student Loan Calculator
        </h1>
        <p className="text-sm text-light-on-surface-variant mt-1">
          Estimate your monthly student loan repayment and total lifetime interest cost.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-3.5">
          <InputField label="Loan Balance ($)" value={balance} onChange={setBalance} />
          <InputField label="Annual Interest Rate (%)" value={rate} onChange={setRate} step="0.1" />
          <InputField label="Repayment Term (Years)" value={years} onChange={setYears} step="1" />
        </div>
        <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-5 flex flex-col gap-3">
          <span className="font-label text-xs font-semibold text-light-on-surface-variant">
            Monthly Payment
          </span>
          <div className="font-headline text-3xl font-bold text-light-primary tabular-nums">
            {formatCurrency(monthly)}
          </div>
          <dl className="grid grid-cols-2 gap-y-2 text-sm border-t border-light-outline-variant pt-3">
            <dt className="text-light-on-surface-variant">Principal</dt>
            <dd className="text-right font-semibold tabular-nums">{formatCurrency(principal)}</dd>
            <dt className="text-light-on-surface-variant">Total Interest</dt>
            <dd className="text-right font-semibold text-light-secondary tabular-nums">
              {formatCurrency(totalInterest)}
            </dd>
            <dt className="text-light-on-surface-variant">Total Repayment</dt>
            <dd className="text-right font-semibold tabular-nums">
              {formatCurrency(principal + totalInterest)}
            </dd>
          </dl>
        </div>
      </div>
    </div>
  );
}

function RetirementCalc() {
  const [current, setCurrent] = useState('25000');
  const [monthly, setMonthly] = useState('600');
  const [returnPct, setReturnPct] = useState('7');
  const [years, setYears] = useState('25');

  const p0 = parseNonNegative(current, 0);
  const pmt = parseNonNegative(monthly, 0);
  const r = parseNonNegative(returnPct, 0) / 100 / 12;
  const n = Math.max(0, Math.round(parseNonNegative(years, 25) * 12));
  const futureValue =
    r === 0
      ? p0 + pmt * n
      : p0 * Math.pow(1 + r, n) + pmt * ((Math.pow(1 + r, n) - 1) / r);
  const contributed = p0 + pmt * n;
  const growth = Math.max(0, futureValue - contributed);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-headline text-2xl sm:text-3xl font-bold text-light-primary">
          401(k) Retirement Calculator
        </h1>
        <p className="text-sm text-light-on-surface-variant mt-1">
          Project compound retirement growth based on your starting balance and monthly contributions.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-3.5">
          <InputField label="Current Balance ($)" value={current} onChange={setCurrent} />
          <InputField label="Monthly Contribution ($)" value={monthly} onChange={setMonthly} />
          <InputField label="Expected Annual Return (%)" value={returnPct} onChange={setReturnPct} step="0.25" />
          <InputField label="Years to Grow" value={years} onChange={setYears} step="1" />
        </div>
        <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-5 flex flex-col gap-3">
          <span className="font-label text-xs font-semibold text-light-on-surface-variant">
            Projected Balance
          </span>
          <div className="font-headline text-3xl font-bold text-light-primary tabular-nums">
            {formatCurrency(futureValue)}
          </div>
          <dl className="grid grid-cols-2 gap-y-2 text-sm border-t border-light-outline-variant pt-3">
            <dt className="text-light-on-surface-variant">Total Contributed</dt>
            <dd className="text-right font-semibold tabular-nums">{formatCurrency(contributed)}</dd>
            <dt className="text-light-on-surface-variant">Investment Growth</dt>
            <dd className="text-right font-semibold text-light-secondary tabular-nums">
              {formatCurrency(growth)}
            </dd>
          </dl>
        </div>
      </div>
    </div>
  );
}

function InputField({
  label,
  value,
  onChange,
  step = '0.01',
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  step?: string;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="font-label text-xs font-semibold text-light-primary">{label}</span>
      <input
        type="number"
        min="0"
        step={step}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 text-sm font-semibold text-light-primary tabular-nums focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 min-h-[44px]"
      />
    </label>
  );
}
