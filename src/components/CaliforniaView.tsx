import { ArrowLeft, Calculator, Check, ChevronDown, ChevronRight, Copy } from 'lucide-react';
import { useState } from 'react';
import {
  CALIFORNIA_CITY_OPTIONS,
  CALIFORNIA_FAQS,
  CALIFORNIA_TABLE_CITIES,
  formatCurrency,
  formatRate,
  parseNonNegative,
} from '../data/taxData';
import { AdSlot } from './AdSlot';

interface CaliforniaViewProps {
  onBackHome: () => void;
  onSelectStateOnHome: (stateCode: string) => void;
}

const POPULAR_OTHER_STATES = [
  { code: 'TX', name: 'Texas Sales Tax Calculator', rate: '8.20%' },
  { code: 'NY', name: 'New York Sales Tax Calculator', rate: '8.53%' },
  { code: 'FL', name: 'Florida Sales Tax Calculator', rate: '7.02%' },
  { code: 'WA', name: 'Washington Sales Tax Calculator', rate: '9.38%' },
];

export function CaliforniaView({ onBackHome, onSelectStateOnHome }: CaliforniaViewProps) {
  const [mode, setMode] = useState<'add' | 'reverse'>('add');
  const [amount, setAmount] = useState('250.00');
  const [selectedCity, setSelectedCity] = useState(CALIFORNIA_CITY_OPTIONS[0].city);
  const [discount, setDiscount] = useState('0');
  const [shipping, setShipping] = useState('0.00');
  const [copied, setCopied] = useState(false);

  const cityObj =
    CALIFORNIA_CITY_OPTIONS.find((c) => c.city === selectedCity) ?? CALIFORNIA_CITY_OPTIONS[0];

  const amtNum = parseNonNegative(amount, 0);
  const discPct = Math.min(100, parseNonNegative(discount, 0));
  const shipNum = parseNonNegative(shipping, 0);
  const rate = cityObj.combined;

  let taxableBase = amtNum * (1 - discPct / 100) + shipNum;
  let taxAmt = 0;
  let totalAmt = 0;
  let displayHeadline = 0;

  if (mode === 'add') {
    taxAmt = taxableBase * (rate / 100);
    totalAmt = taxableBase + taxAmt;
    displayHeadline = totalAmt;
  } else {
    const pre = amtNum / (1 + rate / 100);
    taxAmt = amtNum - pre;
    taxableBase = pre;
    totalAmt = amtNum;
    displayHeadline = pre;
  }

  const localDiff = Math.max(0, rate - 7.25);
  const receiptText = `CA — ${cityObj.city} (${formatRate(rate)}) | Base: ${formatCurrency(taxableBase)} | Tax: ${formatCurrency(taxAmt)} | Total: ${formatCurrency(totalAmt)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(receiptText);
    } catch {
      // ignore clipboard errors
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="flex flex-col gap-10">
      {/* Breadcrumb & Hero Banner */}
      <section className="flex flex-col gap-5">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-light-on-surface-variant">
          <button type="button" onClick={onBackHome} className="hover:text-light-primary inline-flex items-center gap-1">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Home
          </button>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <button type="button" onClick={onBackHome} className="hover:text-light-primary">
            State Rates
          </button>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-semibold text-light-primary">California Sales Tax Calculator</span>
        </nav>

        <div className="rounded-xl border border-light-outline-variant bg-light-primary-container p-6 md:p-8 text-light-on-primary flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h1 className="font-headline text-3xl sm:text-[36px] leading-tight font-bold text-light-on-primary text-balance">
              California Sales Tax Calculator
            </h1>
            <p className="font-body text-base text-light-on-primary-container text-pretty">
              Calculate 2026 California sales tax with the 7.25% statewide base rate plus county and city district add-ons up to 10.75%.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 shrink-0">
            <div className="rounded-lg bg-white/10 border border-white/15 px-4 py-3">
              <span className="font-label text-xs text-light-on-primary-container block">State Base</span>
              <span className="font-headline text-[22px] font-bold text-light-on-primary tabular-nums">7.25%</span>
            </div>
            <div className="rounded-lg bg-white/10 border border-white/15 px-4 py-3">
              <span className="font-label text-xs text-light-on-primary-container block">Avg. Local</span>
              <span className="font-headline text-[22px] font-bold text-light-on-primary tabular-nums">1.60%</span>
            </div>
            <div className="rounded-lg bg-light-secondary px-4 py-3">
              <span className="font-label text-xs text-light-on-secondary block">Avg. Combined</span>
              <span className="font-headline text-[22px] font-bold text-light-on-secondary tabular-nums">8.85%</span>
            </div>
          </div>
        </div>
      </section>

      {/* Adsterra Leaderboard Below Hero */}
      <AdSlot variant="leaderboard" />

      {/* Main Content + Sidebar */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 flex flex-col gap-8">
          {/* Prefilled California Calculator */}
          <article className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-5 sm:p-6 md:p-8 shadow-sm flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label="California calculation mode"
                className="inline-flex rounded-lg bg-light-surface-container-low p-1 border border-light-outline-variant w-full sm:w-auto"
              >
                <button
                  role="tab"
                  type="button"
                  aria-selected={mode === 'add'}
                  onClick={() => setMode('add')}
                  className={`flex-1 sm:flex-initial rounded-md py-2 px-5 font-label text-sm font-semibold transition-colors whitespace-nowrap min-h-[40px] ${
                    mode === 'add'
                      ? 'bg-light-primary-container text-light-on-primary'
                      : 'text-light-on-surface-variant hover:text-light-primary'
                  }`}
                >
                  Add Tax
                </button>
                <button
                  role="tab"
                  type="button"
                  aria-selected={mode === 'reverse'}
                  onClick={() => setMode('reverse')}
                  className={`flex-1 sm:flex-initial rounded-md py-2 px-5 font-label text-sm font-semibold transition-colors whitespace-nowrap min-h-[40px] ${
                    mode === 'reverse'
                      ? 'bg-light-primary-container text-light-on-primary'
                      : 'text-light-on-surface-variant hover:text-light-primary'
                  }`}
                >
                  Remove Tax (Reverse)
                </button>
              </div>
              <span className="font-label text-xs font-semibold text-light-secondary">
                Prefilled: California · {cityObj.city}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start">
              <div className="md:col-span-6 flex flex-col gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-semibold text-light-primary">
                    {mode === 'add' ? 'Purchase Amount ($)' : 'Tax-Included Receipt Total ($)'}
                  </span>
                  <div className="relative flex items-center">
                    <span className="pointer-events-none absolute left-3.5 font-label text-sm font-semibold text-light-on-surface-variant">
                      $
                    </span>
                    <input
                      type="number"
                      value={amount}
                      step="0.01"
                      min="0"
                      inputMode="decimal"
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest pl-8 pr-3.5 py-2.5 font-body text-base font-semibold text-light-primary tabular-nums focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 min-h-[44px]"
                    />
                  </div>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-semibold text-light-primary">
                    California City / District
                  </span>
                  <select
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-sm text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 min-h-[44px]"
                  >
                    {CALIFORNIA_CITY_OPTIONS.map((city) => (
                      <option key={city.city} value={city.city}>
                        {city.label}
                      </option>
                    ))}
                  </select>
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-xs font-semibold text-light-primary">
                      Discount (%)
                    </span>
                    <input
                      type="number"
                      value={discount}
                      min="0"
                      max="100"
                      step="0.5"
                      onChange={(e) => setDiscount(e.target.value)}
                      className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-sm tabular-nums focus:border-light-secondary min-h-[44px]"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-xs font-semibold text-light-primary">
                      Shipping ($)
                    </span>
                    <input
                      type="number"
                      value={shipping}
                      min="0"
                      step="0.01"
                      onChange={(e) => setShipping(e.target.value)}
                      className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-sm tabular-nums focus:border-light-secondary min-h-[44px]"
                    />
                  </label>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCity(cityObj.city)}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-light-secondary px-5 py-2.5 text-light-on-secondary font-label text-sm font-semibold shadow-sm hover:bg-navy-anchor transition-colors min-h-[44px]"
                >
                  <Calculator className="h-4 w-4" aria-hidden="true" />
                  <span>Calculate California Tax</span>
                </button>
              </div>

              <div className="md:col-span-6 rounded-lg border border-light-outline-variant bg-light-surface-container-low p-5 flex flex-col gap-4">
                <div>
                  <span className="font-label text-xs font-semibold text-light-on-surface-variant block mb-0.5">
                    {mode === 'add' ? 'Estimated Total' : 'Pre-Tax Price'}
                  </span>
                  <div className="font-headline text-3xl sm:text-[36px] leading-tight font-bold text-light-primary tabular-nums">
                    {formatCurrency(displayHeadline)}
                  </div>
                </div>

                <dl className="grid grid-cols-2 gap-y-2 text-sm border-t border-light-outline-variant pt-3">
                  <dt className="text-light-on-surface-variant">Taxable Base</dt>
                  <dd className="text-right font-semibold text-light-primary tabular-nums">
                    {formatCurrency(taxableBase)}
                  </dd>
                  <dt className="text-light-on-surface-variant">CA State Rate</dt>
                  <dd className="text-right tabular-nums">7.25%</dd>
                  <dt className="text-light-on-surface-variant">District / Local</dt>
                  <dd className="text-right tabular-nums">{formatRate(localDiff)}</dd>
                  <dt className="text-light-on-surface-variant">Combined Rate</dt>
                  <dd className="text-right font-semibold tabular-nums">{formatRate(rate)}</dd>
                  <dt className="font-semibold text-light-primary border-t border-light-outline-variant pt-2">
                    Sales Tax
                  </dt>
                  <dd className="text-right font-bold text-light-secondary tabular-nums border-t border-light-outline-variant pt-2">
                    {formatCurrency(taxAmt)}
                  </dd>
                </dl>

                <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-3 flex flex-col gap-2">
                  <p className="font-mono text-xs text-light-on-surface tabular-nums break-words">
                    {receiptText}
                  </p>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="self-start inline-flex items-center gap-1.5 font-label text-xs font-semibold text-light-secondary hover:underline"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? 'Copied!' : 'Copy receipt'}
                  </button>
                </div>
              </div>
            </div>
          </article>

          {/* Major California City Rates Table */}
          <section id="city-rates" className="flex flex-col gap-4">
            <div>
              <h2 className="font-headline text-2xl font-bold text-light-primary">
                Major California City &amp; County Sales Tax Rates
              </h2>
              <p className="font-body text-sm text-light-on-surface-variant mt-1">
                Click any city row to load its combined district rate into the California calculator above.
              </p>
            </div>
            <div className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-label text-xs font-semibold text-light-primary">
                        City
                      </th>
                      <th scope="col" className="px-4 py-3 font-label text-xs font-semibold text-light-primary">
                        County
                      </th>
                      <th scope="col" className="px-4 py-3 font-label text-xs font-semibold text-light-primary text-right">
                        State Rate
                      </th>
                      <th scope="col" className="px-4 py-3 font-label text-xs font-semibold text-light-primary text-right">
                        Local District
                      </th>
                      <th scope="col" className="px-4 py-3 font-label text-xs font-semibold text-light-primary text-right">
                        Combined Rate
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant/60 text-sm">
                    {CALIFORNIA_TABLE_CITIES.map((row) => (
                      <tr
                        key={row.city}
                        onClick={() => {
                          setSelectedCity(row.city);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className={`cursor-pointer transition-colors ${
                          selectedCity === row.city
                            ? 'bg-emerald-tint/60'
                            : 'hover:bg-light-surface-container-low/70'
                        }`}
                      >
                        <td className="px-4 py-3 font-semibold text-light-primary">{row.city}</td>
                        <td className="px-4 py-3 text-light-on-surface-variant">{row.county}</td>
                        <td className="px-4 py-3 text-right tabular-nums">
                          {formatRate(row.state)}
                        </td>
                        <td className="px-4 py-3 text-right tabular-nums">
                          {formatRate(row.local)}
                        </td>
                        <td className="px-4 py-3 text-right font-semibold text-light-primary tabular-nums">
                          {formatRate(row.combined)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* History & Rules */}
          <section className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-3">
            <h2 className="font-headline text-[22px] font-bold text-light-primary">
              California Sales Tax History &amp; Rules
            </h2>
            <p className="font-body text-sm leading-relaxed text-light-on-surface-variant">
              California&apos;s 7.25% statewide base rate combines a 6.00% state portion and a 1.25% mandatory local county/city allocation. Voter-approved local district taxes (for transit, schools, and municipal services) push combined rates up to 10.75% in select jurisdictions.
            </p>
            <ul className="list-disc pl-5 text-sm leading-relaxed text-light-on-surface-variant flex flex-col gap-1.5">
              <li>
                <strong className="text-light-primary">Exemptions:</strong> Unprepared grocery food, prescription medications, and qualifying SaaS/digital downloads without physical media are generally exempt.
              </li>
              <li>
                <strong className="text-light-primary">Shipping:</strong> Separately stated charges for common-carrier delivery are generally exempt in California, while handling charges remain taxable.
              </li>
            </ul>
          </section>

          {/* California FAQ */}
          <section className="flex flex-col gap-4">
            <h2 className="font-headline text-2xl font-bold text-light-primary">
              California Sales Tax FAQ
            </h2>
            <div className="divide-y divide-light-outline-variant rounded-xl border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden">
              {CALIFORNIA_FAQS.map((item, idx) => (
                <details key={item.question} className="group" open={idx === 0}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 hover:bg-light-surface-container-low">
                    <h3 className="font-headline text-base font-semibold text-light-primary">
                      {item.question}
                    </h3>
                    <ChevronDown
                      className="h-4 w-4 text-light-on-surface-variant transition-transform duration-150 group-open:rotate-180 shrink-0"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="px-5 pb-4 text-sm leading-relaxed text-light-on-surface-variant">
                    {item.answer}
                  </div>
                </details>
              ))}
            </div>
          </section>
        </div>

        {/* Right Sidebar */}
        <aside className="lg:col-span-4 flex flex-col gap-6">
          <AdSlot variant="rectangle" />

          <div className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-5 flex flex-col gap-3">
            <h3 className="font-headline text-lg font-semibold text-light-primary">
              Other Popular State Calculators
            </h3>
            <ul className="divide-y divide-light-outline-variant/60 text-sm">
              {POPULAR_OTHER_STATES.map((st) => (
                <li key={st.code}>
                  <button
                    type="button"
                    onClick={() => onSelectStateOnHome(st.code)}
                    className="w-full py-2.5 flex items-center justify-between text-left hover:text-light-secondary transition-colors"
                  >
                    <span>{st.name}</span>
                    <span className="font-semibold tabular-nums text-light-secondary">
                      {st.rate}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>
    </div>
  );
}
