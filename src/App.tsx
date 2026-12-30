import { BadgeCheck, ChevronDown, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AdSlot } from './components/AdSlot';
import { CaliforniaView } from './components/CaliforniaView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LegalPages } from './components/LegalPages';
import { type RelatedCalcPage, RelatedCalculators } from './components/RelatedCalculators';
import { StateRatesTable } from './components/StateRatesTable';
import { type CalculatorState, UsaCalculator } from './components/UsaCalculator';
import { type AppPage, USA_FAQS } from './data/taxData';

const DEFAULT_CALCULATOR: CalculatorState = {
  mode: 'add',
  amount: '100.00',
  stateCode: 'CA',
  cityZip: '',
  customRate: '',
  quantity: '1',
  discount: '0',
  shipping: '0.00',
  shippingTaxable: true,
};

const NO_TAX_HIGHLIGHTS = [
  { code: 'OR', label: 'Oregon (0%)' },
  { code: 'MT', label: 'Montana (0%)' },
  { code: 'NH', label: 'New Hampshire (0%)' },
  { code: 'DE', label: 'Delaware (0%)' },
  { code: 'AK', label: 'Alaska (0% state*)' },
];

const RELATED_LINKS: { page: RelatedCalcPage; label: string }[] = [
  { page: 'mortgage', label: 'Mortgage Calculator' },
  { page: 'hourly', label: 'Hourly to Salary Calculator' },
  { page: 'overtime', label: 'Overtime Pay Calculator' },
  { page: 'student-loan', label: 'Student Loan Calculator' },
  { page: 'retirement-401k', label: '401k Retirement Calculator' },
];

const VALID_PAGES = new Set<AppPage>([
  'home',
  'california',
  'mortgage',
  'hourly',
  'overtime',
  'student-loan',
  'retirement-401k',
  'about',
  'privacy',
  'terms',
  'disclaimer',
  'contact',
]);

function getPageFromHash(): AppPage {
  const hash = window.location.hash.replace(/^#/, '') as AppPage;
  if (VALID_PAGES.has(hash)) return hash;
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<AppPage>(() => getPageFromHash());
  const [calcState, setCalcState] = useState<CalculatorState>(DEFAULT_CALCULATOR);

  useEffect(() => {
    const onHashChange = () => {
      const next = getPageFromHash();
      if (VALID_PAGES.has(next)) {
        setCurrentPage(next);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (page: AppPage, sectionId?: string) => {
    setCurrentPage(page);
    if (page === 'home') {
      if (sectionId && sectionId !== 'top') {
        window.history.replaceState(null, '', `#${sectionId}`);
        window.setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 40);
      } else {
        window.history.replaceState(null, '', '#');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      window.history.replaceState(null, '', `#${page}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleLoadExample = (code: string, amount: number) => {
    setCalcState((prev) => ({
      ...prev,
      mode: 'add',
      stateCode: code,
      amount: amount.toFixed(2),
      customRate: '',
      quantity: '1',
      discount: '0',
      shipping: '0.00',
    }));
    navigate('home', 'calculator');
  };

  const handleSelectStateFromTable = (code: string) => {
    setCalcState((prev) => ({
      ...prev,
      stateCode: code,
      customRate: '',
    }));
    navigate('home', 'calculator');
  };

  const handleReset = () => {
    setCalcState(DEFAULT_CALCULATOR);
  };

  const isLegalPage =
    currentPage === 'about' ||
    currentPage === 'privacy' ||
    currentPage === 'terms' ||
    currentPage === 'disclaimer' ||
    currentPage === 'contact';

  const isRelatedCalc =
    currentPage === 'mortgage' ||
    currentPage === 'hourly' ||
    currentPage === 'overtime' ||
    currentPage === 'student-loan' ||
    currentPage === 'retirement-401k';

  return (
    <div className="min-h-screen flex flex-col bg-light-background text-light-on-surface font-body">
      <Header currentPage={currentPage} onNavigate={navigate} />

      <main
        id="top"
        className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 py-6 sm:py-8 flex flex-col gap-8 sm:gap-10"
      >
        {currentPage === 'california' ? (
          <CaliforniaView
            onBackHome={() => navigate('home', 'top')}
            onSelectStateOnHome={(code) => handleLoadExample(code, 100)}
          />
        ) : isLegalPage ? (
          <LegalPages
            page={currentPage}
            onBackHome={() => navigate('home', 'top')}
            onNavigate={(p) => navigate(p)}
          />
        ) : isRelatedCalc ? (
          <RelatedCalculators
            page={currentPage}
            onBackHome={() => navigate('home', 'top')}
            onNavigate={(p) => navigate(p)}
          />
        ) : (
          <>
            {/* Breadcrumb & Hero */}
            <section className="flex flex-col gap-3 sm:gap-4">
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-1.5 text-xs text-light-on-surface-variant"
              >
                <button
                  type="button"
                  onClick={() => navigate('home', 'top')}
                  className="hover:text-light-primary"
                >
                  Home
                </button>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => navigate('home', 'calculator')}
                  className="hover:text-light-primary"
                >
                  Calculators
                </button>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="font-semibold text-light-primary">USA Sales Tax Calculator</span>
              </nav>

              <div className="flex flex-col gap-2 max-w-3xl">
                <h1 className="font-headline text-[30px] leading-tight sm:text-[44px] sm:leading-[1.15] font-extrabold tracking-tight text-light-primary text-balance">
                  USA Sales Tax Calculator
                </h1>
                <p className="font-body text-sm sm:text-base leading-relaxed text-light-on-surface-variant text-pretty">
                  Calculate exact sales tax, reverse pre-tax price, and grand total across all 50 US states plus Washington, DC using 2026 state and estimated local rates.
                </p>
              </div>
            </section>

            {/* Adsterra-Safe 728x90 Leaderboard (Below Hero, Never Above H1) */}
            <div className="hidden sm:block">
              <AdSlot variant="leaderboard" />
            </div>

            {/* Main Calculator + Right Sidebar */}
            <section
              id="calculator"
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start scroll-mt-20"
            >
              <div className="lg:col-span-8">
                <UsaCalculator
                  values={calcState}
                  onChange={setCalcState}
                  onReset={handleReset}
                  onLoadExample={handleLoadExample}
                  onOpenCalifornia={() => navigate('california')}
                />
              </div>

              {/* Right Sidebar */}
              <aside className="lg:col-span-4 flex flex-col gap-6">
                <AdSlot variant="rectangle" />

                {/* 5 No-Sales-Tax States Highlight Card */}
                <div className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-5 flex flex-col gap-3">
                  <div className="flex items-center gap-2">
                    <BadgeCheck className="h-5 w-5 text-light-secondary shrink-0" aria-hidden="true" />
                    <h2 className="font-headline text-lg font-semibold text-light-primary">
                      5 No-Sales-Tax States
                    </h2>
                  </div>
                  <p className="font-body text-xs leading-relaxed text-light-on-surface-variant">
                    These five states levy 0.00% statewide general sales tax in 2026:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {NO_TAX_HIGHLIGHTS.map((st) => (
                      <button
                        key={st.code}
                        type="button"
                        onClick={() => handleLoadExample(st.code, 100)}
                        className="rounded-md bg-emerald-tint border border-light-secondary/20 px-3 py-1.5 font-label text-xs font-semibold text-light-secondary hover:bg-light-secondary-container transition-colors whitespace-nowrap min-h-[36px]"
                      >
                        {st.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Related Calculators Internal Links */}
                <div className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-5 flex flex-col gap-2">
                  <h2 className="font-headline text-lg font-semibold text-light-primary">
                    Related Calculators
                  </h2>
                  <ul className="divide-y divide-light-outline-variant/60">
                    {RELATED_LINKS.map((item) => (
                      <li key={item.page}>
                        <button
                          type="button"
                          onClick={() => navigate(item.page)}
                          className="w-full flex items-center justify-between py-2.5 text-sm text-light-on-surface hover:text-light-secondary transition-colors text-left"
                        >
                          <span>{item.label}</span>
                          <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* California Deep Dive Highlight */}
                <div className="rounded-xl border border-light-outline-variant bg-light-surface-container-low p-5 flex flex-col gap-2">
                  <h2 className="font-headline text-base font-semibold text-light-primary">
                    California City &amp; District Guide
                  </h2>
                  <p className="text-xs leading-relaxed text-light-on-surface-variant">
                    Compare Los Angeles, San Francisco, San Diego, San Jose, Oakland, and Sacramento sales tax rates side by side.
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate('california')}
                    className="self-start mt-1 inline-flex items-center gap-1 font-label text-xs font-semibold text-light-secondary hover:underline"
                  >
                    <span>Open California Calculator</span>
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </aside>
            </section>

            {/* Searchable & Sortable State Rates Table */}
            <div className="scroll-mt-20">
              <StateRatesTable
                selectedStateCode={calcState.stateCode}
                onSelectState={handleSelectStateFromTable}
                onOpenCalifornia={() => navigate('california')}
              />
            </div>

            {/* In-Content Ad Slot Between Rates Table and FAQ */}
            <AdSlot variant="in-content" />

            {/* How Sales Tax Is Calculated */}
            <section
              id="how-it-works"
              className="grid grid-cols-1 md:grid-cols-2 gap-6 scroll-mt-20"
            >
              <article className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-3">
                <h2 className="font-headline text-[22px] font-bold text-light-primary">
                  How Sales Tax Is Calculated
                </h2>
                <p className="font-body text-sm leading-relaxed text-light-on-surface-variant">
                  To add sales tax to a purchase, apply any pre-tax discount first, add taxable shipping if applicable, and multiply by the combined state and local rate.
                </p>
                <div className="rounded-md bg-light-surface-container-low p-3.5 font-mono text-xs leading-relaxed text-light-primary">
                  Sales Tax = Taxable Amount × (Combined Rate ÷ 100)
                  <br />
                  Grand Total = Taxable Amount + Sales Tax
                </div>
                <p className="font-body text-xs leading-relaxed text-light-on-surface-variant tabular-nums">
                  <strong className="text-light-primary">Worked example (Texas, 8.20%):</strong> A $100.00 item with $0.00 shipping = $100.00 × 0.082 = $8.20 tax →{' '}
                  <strong className="text-light-primary">$108.20 total</strong>.
                </p>
              </article>

              <article className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-3">
                <h2 className="font-headline text-[22px] font-bold text-light-primary">
                  Reverse Sales Tax Formula
                </h2>
                <p className="font-body text-sm leading-relaxed text-light-on-surface-variant">
                  When you only know the final receipt total and want to find the original pre-tax price, divide the total by 1 plus the decimal tax rate.
                </p>
                <div className="rounded-md bg-light-surface-container-low p-3.5 font-mono text-xs leading-relaxed text-light-primary">
                  Pre-Tax Price = Grand Total ÷ (1 + Combined Rate ÷ 100)
                  <br />
                  Tax Paid = Grand Total − Pre-Tax Price
                </div>
                <p className="font-body text-xs leading-relaxed text-light-on-surface-variant tabular-nums">
                  <strong className="text-light-primary">Worked example (California, 8.85%):</strong> A $108.85 receipt ÷ 1.0885 = $100.00 pre-tax →{' '}
                  <strong className="text-light-primary">$8.85 tax paid</strong>.
                </p>
              </article>
            </section>

            {/* FAQ Accordion (8 SEO Questions) */}
            <section id="faq" className="flex flex-col gap-4 scroll-mt-20">
              <h2 className="font-headline text-2xl sm:text-[28px] font-bold text-light-primary">
                Frequently Asked Questions
              </h2>
              <div className="divide-y divide-light-outline-variant rounded-xl border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden">
                {USA_FAQS.map((item, idx) => (
                  <details key={item.question} className="group" open={idx === 0}>
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 hover:bg-light-surface-container-low transition-colors">
                      <h3 className="font-headline text-base sm:text-[17px] font-semibold text-light-primary">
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
          </>
        )}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
