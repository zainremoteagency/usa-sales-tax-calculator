import {
  ArrowRight,
  Calculator,
  Check,
  Copy,
  Info,
  Printer,
  Share2,
} from 'lucide-react';
import { useState } from 'react';
import {
  formatCurrency,
  formatRate,
  parseNonNegative,
  QUICK_EXAMPLES,
  STATES,
} from '../data/taxData';
import { BreakdownBar, BreakdownDonut } from './BreakdownVisuals';

export interface CalculatorState {
  mode: 'add' | 'reverse';
  amount: string;
  stateCode: string;
  cityZip: string;
  customRate: string;
  quantity: string;
  discount: string;
  shipping: string;
  shippingTaxable: boolean;
}

interface UsaCalculatorProps {
  values: CalculatorState;
  onChange: (next: CalculatorState) => void;
  onReset: () => void;
  onLoadExample: (stateCode: string, amount: number) => void;
  onOpenCalifornia: () => void;
}

export function UsaCalculator({
  values,
  onChange,
  onReset,
  onLoadExample,
  onOpenCalifornia,
}: UsaCalculatorProps) {
  const [feedback, setFeedback] = useState<string | null>(null);

  const selectedState = STATES.find((s) => s.code === values.stateCode) ?? STATES[4];

  const amountNum = parseNonNegative(values.amount, 0);
  const qtyRaw = parseInt(values.quantity, 10);
  const qty = Number.isFinite(qtyRaw) && qtyRaw >= 1 ? qtyRaw : 1;
  const discountRaw = parseNonNegative(values.discount, 0);
  const discPct = Math.min(100, discountRaw);
  const shippingNum = parseNonNegative(values.shipping, 0);

  const hasCustomRate = values.customRate.trim() !== '' && Number.isFinite(parseFloat(values.customRate));
  const customRateParsed = hasCustomRate ? Math.max(0, Math.min(25, parseFloat(values.customRate))) : 0;
  const customOutOfRange =
    values.customRate.trim() !== '' &&
    Number.isFinite(parseFloat(values.customRate)) &&
    (parseFloat(values.customRate) < 0 || parseFloat(values.customRate) > 25);

  const stateRate = hasCustomRate ? customRateParsed : selectedState.state;
  const localRate = hasCustomRate ? 0 : selectedState.local;
  const combinedRate = hasCustomRate ? customRateParsed : selectedState.state + selectedState.local;
  const rateDec = combinedRate / 100;

  const subtotal = amountNum * qty;
  const discountAmt = subtotal * (discPct / 100);
  const afterDiscount = subtotal - discountAmt;

  let taxableBase = 0;
  let taxAmt = 0;
  let grandTotal = 0;
  let headlineValue = 0;

  if (values.mode === 'add') {
    taxableBase = afterDiscount + (values.shippingTaxable ? shippingNum : 0);
    taxAmt = taxableBase * rateDec;
    grandTotal = afterDiscount + shippingNum + taxAmt;
    headlineValue = grandTotal;
  } else {
    const grossTotal = subtotal;
    const preTax = grossTotal / (1 + rateDec);
    taxAmt = grossTotal - preTax;
    taxableBase = preTax;
    grandTotal = grossTotal;
    headlineValue = preTax;
  }

  const cityNote = values.cityZip.trim() ? ` · ${values.cityZip.trim()}` : '';
  const receiptText = `${selectedState.code}${cityNote} (${formatRate(combinedRate)}) | Taxable: ${formatCurrency(taxableBase)} | Tax: ${formatCurrency(taxAmt)} | Total: ${formatCurrency(grandTotal)}`;

  const showToast = (msg: string) => {
    setFeedback(msg);
    window.setTimeout(() => {
      setFeedback((curr) => (curr === msg ? null : curr));
    }, 2000);
  };

  const fallbackCopy = (text: string) => {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      showToast('Copied!');
    } catch {
      showToast('Select text to copy');
    } finally {
      document.body.removeChild(textarea);
    }
  };

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(receiptText);
        showToast('Copied!');
        return;
      }
    } catch {
      // fall through to textarea fallback
    }
    fallbackCopy(receiptText);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'USA Sales Tax Calculation — TaxCalc USA',
          text: receiptText,
        });
        showToast('Shared!');
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
      }
    }
    await handleCopy();
  };

  const handlePrint = () => {
    window.print();
  };

  const updateField = <K extends keyof CalculatorState>(key: K, value: CalculatorState[K]) => {
    onChange({ ...values, [key]: value });
  };

  return (
    <div className="flex flex-col gap-6">
      <article className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-5 sm:p-6 md:p-8 shadow-sm flex flex-col gap-6">
        {/* Mode Tabs */}
        <div
          role="tablist"
          aria-label="Calculation mode"
          className="inline-flex w-full rounded-lg bg-light-surface-container-low p-1 border border-light-outline-variant"
        >
          <button
            role="tab"
            id="tab-add-tax"
            type="button"
            aria-selected={values.mode === 'add'}
            aria-controls="calculator-body"
            onClick={() => updateField('mode', 'add')}
            className={`flex-1 rounded-md py-2.5 px-3 sm:px-4 text-center font-label text-sm font-semibold transition-colors whitespace-nowrap min-h-[44px] ${
              values.mode === 'add'
                ? 'bg-light-primary-container text-light-on-primary shadow-sm'
                : 'text-light-on-surface-variant hover:text-light-primary'
            }`}
          >
            Add Tax
          </button>
          <button
            role="tab"
            id="tab-remove-tax"
            type="button"
            aria-selected={values.mode === 'reverse'}
            aria-controls="calculator-body"
            onClick={() => updateField('mode', 'reverse')}
            className={`flex-1 rounded-md py-2.5 px-3 sm:px-4 text-center font-label text-sm font-semibold transition-colors whitespace-nowrap min-h-[44px] ${
              values.mode === 'reverse'
                ? 'bg-light-primary-container text-light-on-primary shadow-sm'
                : 'text-light-on-surface-variant hover:text-light-primary'
            }`}
          >
            Remove Tax (Reverse)
          </button>
        </div>

        {/* Two-Column Calculator Split */}
        <div id="calculator-body" className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start">
          {/* Inputs Column */}
          <div className="md:col-span-6 flex flex-col gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-xs font-semibold text-light-primary">
                {values.mode === 'add'
                  ? 'Purchase Amount (Pre-Tax)'
                  : 'Final Receipt Total (Tax-Included)'}
              </span>
              <div className="relative flex items-center">
                <span
                  className="pointer-events-none absolute left-3.5 font-label text-sm font-semibold text-light-on-surface-variant"
                  aria-hidden="true"
                >
                  $
                </span>
                <input
                  id="input-amount"
                  type="number"
                  step="0.01"
                  min="0"
                  inputMode="decimal"
                  value={values.amount}
                  onChange={(e) => updateField('amount', e.target.value)}
                  placeholder="0.00"
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest pl-8 pr-3.5 py-2.5 font-body text-base font-semibold text-light-primary tabular-nums focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 min-h-[44px]"
                />
              </div>
            </label>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="input-state" className="font-label text-xs font-semibold text-light-primary">
                  State (50 States + DC)
                </label>
                {values.stateCode === 'CA' && (
                  <button
                    type="button"
                    onClick={onOpenCalifornia}
                    className="font-label text-xs font-semibold text-light-secondary hover:underline whitespace-nowrap"
                  >
                    CA City Rates →
                  </button>
                )}
              </div>
              <select
                id="input-state"
                value={values.stateCode}
                onChange={(e) =>
                  onChange({ ...values, stateCode: e.target.value, customRate: '' })
                }
                className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-sm text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 min-h-[44px]"
              >
                {STATES.map((s) => (
                  <option key={s.code} value={s.code}>
                    {s.name} ({(s.state + s.local).toFixed(2)}%)
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-xs font-semibold text-light-primary">
                  City / ZIP (Optional)
                </span>
                <input
                  id="input-city"
                  type="text"
                  value={values.cityZip}
                  onChange={(e) => updateField('cityZip', e.target.value)}
                  placeholder="e.g. 90001"
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-sm text-light-on-surface placeholder:text-light-outline focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 min-h-[44px]"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-xs font-semibold text-light-primary">
                  Custom Rate %
                </span>
                <input
                  id="input-custom-rate"
                  type="number"
                  step="0.001"
                  min="0"
                  max="25"
                  inputMode="decimal"
                  value={values.customRate}
                  onChange={(e) => updateField('customRate', e.target.value)}
                  placeholder="Override"
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-sm text-light-on-surface tabular-nums placeholder:text-light-outline focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 min-h-[44px]"
                />
              </label>
            </div>

            {customOutOfRange && (
              <p className="text-xs text-warning-amber font-medium">
                Custom rate is capped between 0% and 25% for calculation safety.
              </p>
            )}

            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-xs font-semibold text-light-primary">Quantity</span>
                <input
                  id="input-qty"
                  type="number"
                  min="1"
                  step="1"
                  inputMode="numeric"
                  value={values.quantity}
                  onChange={(e) => updateField('quantity', e.target.value)}
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-sm text-light-on-surface tabular-nums focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 min-h-[44px]"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-xs font-semibold text-light-primary">
                  Discount (%)
                </span>
                <input
                  id="input-discount"
                  type="number"
                  min="0"
                  max="100"
                  step="0.5"
                  inputMode="decimal"
                  value={values.discount}
                  onChange={(e) => updateField('discount', e.target.value)}
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-sm text-light-on-surface tabular-nums focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 min-h-[44px]"
                />
              </label>
            </div>

            <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-3.5 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <label className="flex-1 flex flex-col gap-1">
                <span className="font-label text-xs font-semibold text-light-primary">
                  Shipping Amount ($)
                </span>
                <input
                  id="input-shipping"
                  type="number"
                  min="0"
                  step="0.01"
                  inputMode="decimal"
                  value={values.shipping}
                  onChange={(e) => updateField('shipping', e.target.value)}
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-1.5 font-body text-sm text-light-on-surface tabular-nums focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 min-h-[40px]"
                />
              </label>

              <label className="flex items-center gap-2 pb-2 cursor-pointer select-none whitespace-nowrap">
                <input
                  id="input-shipping-taxable"
                  type="checkbox"
                  checked={values.shippingTaxable}
                  onChange={(e) => updateField('shippingTaxable', e.target.checked)}
                  className="h-4 w-4 rounded border-light-outline text-light-secondary focus:ring-light-secondary accent-[#006C4A]"
                />
                <span className="font-body text-xs text-light-on-surface">Shipping is taxable</span>
              </label>
            </div>

            {values.mode === 'reverse' && (discountAmt > 0 || shippingNum > 0) && (
              <p className="text-xs text-light-on-surface-variant">
                Reverse mode extracts pre-tax price directly from your final receipt total (amount × quantity).
              </p>
            )}

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1 no-print">
              <button
                type="button"
                onClick={() => showToast('Results updated')}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-md bg-light-secondary px-5 py-2.5 text-light-on-secondary font-label text-sm font-semibold shadow-sm transition-colors hover:bg-navy-anchor min-h-[44px] whitespace-nowrap"
              >
                <Calculator className="h-4 w-4" aria-hidden="true" />
                <span>Calculate</span>
              </button>
              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center justify-center rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-5 py-2.5 font-label text-sm font-semibold text-light-primary transition-colors hover:bg-light-surface-container-low min-h-[44px] whitespace-nowrap"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Live Results Column */}
          <div className="md:col-span-6 flex flex-col gap-4 rounded-lg border border-light-outline-variant bg-light-surface-container-low p-5">
            <div className="flex items-start justify-between gap-4 border-b border-light-outline-variant pb-4">
              <div className="min-w-0">
                <span className="font-label text-xs font-semibold text-light-on-surface-variant block mb-0.5">
                  {values.mode === 'add' ? 'Grand Total' : 'Pre-Tax Price'}
                </span>
                <div
                  aria-live="polite"
                  className="font-headline text-3xl sm:text-[36px] leading-tight font-bold text-light-primary tabular-nums truncate"
                >
                  {formatCurrency(headlineValue)}
                </div>
              </div>
              <BreakdownDonut baseAmount={taxableBase} taxAmount={taxAmt} />
            </div>

            <BreakdownBar baseAmount={taxableBase} taxAmount={taxAmt} />

            {/* Breakdown List */}
            <dl className="grid grid-cols-2 gap-y-2 text-sm border-t border-light-outline-variant pt-3">
              <dt className="text-light-on-surface-variant">Subtotal</dt>
              <dd className="text-right font-semibold text-light-primary tabular-nums">
                {formatCurrency(subtotal)}
              </dd>

              <dt className="text-light-on-surface-variant">Discount</dt>
              <dd className="text-right text-light-secondary tabular-nums">
                -{formatCurrency(discountAmt)}
              </dd>

              {shippingNum > 0 && values.mode === 'add' && (
                <>
                  <dt className="text-light-on-surface-variant">
                    Shipping ({values.shippingTaxable ? 'Taxable' : 'Exempt'})
                  </dt>
                  <dd className="text-right text-light-on-surface tabular-nums">
                    {formatCurrency(shippingNum)}
                  </dd>
                </>
              )}

              <dt className="text-light-on-surface-variant">Taxable Amount</dt>
              <dd className="text-right font-semibold text-light-primary tabular-nums">
                {formatCurrency(taxableBase)}
              </dd>

              <dt className="text-light-on-surface-variant">
                {hasCustomRate ? 'Custom Combined Rate' : 'State Rate'}
              </dt>
              <dd className="text-right tabular-nums text-light-on-surface">
                {formatRate(stateRate)}
              </dd>

              <dt className="text-light-on-surface-variant">Est. Local Rate</dt>
              <dd className="text-right tabular-nums text-light-on-surface">
                {formatRate(localRate)}
              </dd>

              <dt className="text-light-on-surface-variant">Combined Rate</dt>
              <dd className="text-right font-semibold tabular-nums text-light-primary">
                {formatRate(combinedRate)}
              </dd>

              <dt className="font-semibold text-light-primary border-t border-light-outline-variant pt-2">
                Sales Tax Amount
              </dt>
              <dd className="text-right font-bold text-light-secondary tabular-nums border-t border-light-outline-variant pt-2">
                {formatCurrency(taxAmt)}
              </dd>
            </dl>

            {/* Copyable Receipt Summary */}
            <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-3">
              <div className="flex items-center justify-between mb-1">
                <span className="font-label text-[11px] font-semibold text-light-on-surface-variant">
                  Receipt Summary
                </span>
                {feedback && (
                  <span className="inline-flex items-center gap-1 font-label text-xs font-semibold text-light-secondary">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    {feedback}
                  </span>
                )}
              </div>
              <p className="font-mono text-xs leading-relaxed text-light-on-surface tabular-nums break-words">
                {receiptText}
              </p>
            </div>

            {/* Utility Buttons */}
            <div className="grid grid-cols-3 gap-2 no-print">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-1.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-2.5 py-2.5 text-light-primary hover:bg-light-surface-container transition-colors font-label text-xs font-semibold whitespace-nowrap min-h-[40px]"
              >
                <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Copy</span>
              </button>
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center justify-center gap-1.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-2.5 py-2.5 text-light-primary hover:bg-light-surface-container transition-colors font-label text-xs font-semibold whitespace-nowrap min-h-[40px]"
              >
                <Printer className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Print / PDF</span>
              </button>
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center justify-center gap-1.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-2.5 py-2.5 text-light-primary hover:bg-light-surface-container transition-colors font-label text-xs font-semibold whitespace-nowrap min-h-[40px]"
              >
                <Share2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Share</span>
              </button>
            </div>
          </div>
        </div>

        {/* Disclaimer Box */}
        <div className="flex items-start gap-2.5 rounded-md border border-light-outline-variant bg-light-surface-container-low px-4 py-3 text-xs leading-relaxed text-light-on-surface-variant">
          <Info className="h-4 w-4 text-warning-amber shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            <strong className="text-light-primary">Estimates only:</strong> Local city, county, and special district tax rates vary by street address and product category (e.g., groceries, clothing, or digital goods). Always verify final rates with official state Department of Revenue sources.
          </p>
        </div>
      </article>

      {/* Quick State Examples */}
      <section aria-labelledby="examples-heading" className="flex flex-col gap-3 no-print">
        <h2 id="examples-heading" className="font-headline text-xl font-bold text-light-primary">
          Quick State Examples ($100 Purchase)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
          {QUICK_EXAMPLES.map((ex) => (
            <button
              key={ex.code}
              type="button"
              onClick={() => onLoadExample(ex.code, 100)}
              className={`text-left rounded-lg border p-4 flex flex-col justify-between gap-2 transition-colors h-full bg-light-surface-container-lowest ${
                values.stateCode === ex.code && !hasCustomRate
                  ? 'border-light-secondary bg-emerald-tint/30'
                  : 'border-light-outline-variant hover:border-light-secondary'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-sm font-semibold text-light-primary">{ex.name}</span>
                <ArrowRight className="h-4 w-4 text-light-secondary shrink-0" aria-hidden="true" />
              </div>
              <p className="font-body text-xs text-light-on-surface-variant tabular-nums">
                {ex.combined.toFixed(2)}% combined · Total{' '}
                <strong className="text-light-primary">{formatCurrency(ex.total)}</strong>
              </p>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
