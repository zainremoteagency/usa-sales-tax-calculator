import { ArrowLeft, CheckCircle2, Mail } from 'lucide-react';
import { FormEvent, useState } from 'react';
import type { AppPage } from '../data/taxData';

interface LegalPageProps {
  page: Extract<AppPage, 'about' | 'privacy' | 'terms' | 'disclaimer' | 'contact'>;
  onBackHome: () => void;
  onNavigate: (page: AppPage) => void;
}

export function LegalPages({ page, onBackHome, onNavigate }: LegalPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email address, and message.');
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  const navTabs: { id: LegalPageProps['page']; label: string }[] = [
    { id: 'about', label: 'About' },
    { id: 'privacy', label: 'Privacy Policy' },
    { id: 'terms', label: 'Terms of Use' },
    { id: 'disclaimer', label: 'Disclaimer' },
    { id: 'contact', label: 'Contact' },
  ];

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
        {navTabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onNavigate(tab.id)}
            className={`px-3.5 py-2 rounded-md font-label text-xs font-semibold transition-colors whitespace-nowrap ${
              page === tab.id
                ? 'bg-light-primary-container text-light-on-primary shadow-sm'
                : 'text-light-on-surface-variant hover:text-light-primary'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <article className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-6 sm:p-8 shadow-sm flex flex-col gap-5">
        {page === 'about' && (
          <>
            <h1 className="font-headline text-3xl font-bold text-light-primary">About TaxCalc USA</h1>
            <p className="text-sm leading-relaxed text-light-on-surface-variant">
              TaxCalc USA provides free, fast, client-side sales tax calculators designed for everyday shoppers, freelancers, e-commerce sellers, and small business owners across all 50 US states and Washington, DC.
            </p>
            <h2 className="font-headline text-xl font-bold text-light-primary pt-2">
              How Our Data Is Compiled
            </h2>
            <p className="text-sm leading-relaxed text-light-on-surface-variant">
              Our 2026 rate table reflects published statewide base sales tax rates alongside population-weighted average local (city, county, and district) add-ons. For jurisdictions with specialized tax structures such as California district taxes, Hawaii General Excise Tax, or New Mexico Gross Receipts Tax, users can enter an exact street-level rate in the Custom Rate % override field.
            </p>
            <h2 className="font-headline text-xl font-bold text-light-primary pt-2">
              Built for Privacy and Speed
            </h2>
            <p className="text-sm leading-relaxed text-light-on-surface-variant">
              All calculations run directly in your web browser. Purchase amounts, discounts, ZIP notes, and receipt totals are never sent to a backend server or stored in a database.
            </p>
          </>
        )}

        {page === 'privacy' && (
          <>
            <h1 className="font-headline text-3xl font-bold text-light-primary">Privacy Policy</h1>
            <p className="text-xs text-light-on-surface-variant">Last updated: January 1, 2026</p>
            <p className="text-sm leading-relaxed text-light-on-surface-variant">
              TaxCalc USA respects your privacy. This Privacy Policy explains how information is handled when you visit our website and use our online calculators.
            </p>
            <h2 className="font-headline text-lg font-bold text-light-primary pt-2">
              1. Calculator Inputs
            </h2>
            <p className="text-sm leading-relaxed text-light-on-surface-variant">
              Every figure you enter into our sales tax, reverse tax, or financial calculators is processed exclusively in your browser memory. We do not collect, store, or transmit your calculation history to remote servers.
            </p>
            <h2 className="font-headline text-lg font-bold text-light-primary pt-2">
              2. Cookies &amp; Third-Party Advertising
            </h2>
            <p className="text-sm leading-relaxed text-light-on-surface-variant">
              Once active, clearly labeled display advertising slots may be served by third-party ad networks (such as Adsterra). Third-party vendors may use standard cookies or non-identifying browser signals to deliver relevant advertisements and prevent fraud. You can disable cookies in your browser settings at any time.
            </p>
            <h2 className="font-headline text-lg font-bold text-light-primary pt-2">
              3. Contact Submissions
            </h2>
            <p className="text-sm leading-relaxed text-light-on-surface-variant">
              If you reach out using our Contact form, we use your name and email solely to respond to your inquiry regarding rate corrections or site feedback. We never sell personal email addresses.
            </p>
          </>
        )}

        {page === 'terms' && (
          <>
            <h1 className="font-headline text-3xl font-bold text-light-primary">Terms of Use</h1>
            <p className="text-xs text-light-on-surface-variant">Effective date: January 1, 2026</p>
            <p className="text-sm leading-relaxed text-light-on-surface-variant">
              By accessing or using TaxCalc USA, you agree to these Terms of Use. If you do not agree with any portion of these terms, please discontinue use of the site.
            </p>
            <h2 className="font-headline text-lg font-bold text-light-primary pt-2">
              1. Informational Estimates Only
            </h2>
            <p className="text-sm leading-relaxed text-light-on-surface-variant">
              All rates, breakdowns, and financial tool outputs are provided strictly for general informational and estimation purposes. They do not constitute tax, legal, or accounting advice.
            </p>
            <h2 className="font-headline text-lg font-bold text-light-primary pt-2">
              2. Acceptable Use
            </h2>
            <p className="text-sm leading-relaxed text-light-on-surface-variant">
              You may use our calculators for personal or commercial estimation, print receipts, and share calculated summaries. Automated scraping, abusive traffic, or attempts to interfere with advertising placement integrity are prohibited.
            </p>
            <h2 className="font-headline text-lg font-bold text-light-primary pt-2">
              3. Changes to Service
            </h2>
            <p className="text-sm leading-relaxed text-light-on-surface-variant">
              We reserve the right to update state tax tables, calculator features, or these Terms at any time without prior notice.
            </p>
          </>
        )}

        {page === 'disclaimer' && (
          <>
            <h1 className="font-headline text-3xl font-bold text-light-primary">Tax Disclaimer</h1>
            <p className="text-sm leading-relaxed text-light-on-surface-variant">
              Sales tax rates in the United States change frequently at the state, county, municipal, and special transit district levels. Product-specific exemptions (such as unprepared groceries, prescription medication, clothing thresholds, services, and digital software) also vary widely by state.
            </p>
            <p className="text-sm leading-relaxed text-light-on-surface-variant">
              While TaxCalc USA strives to maintain accurate 2026 baseline and average combined rates, we make no warranty of completeness or suitability for official tax filings, invoicing compliance, or point-of-sale remittance.
            </p>
            <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-4 text-sm text-light-on-surface-variant">
              <strong className="text-light-primary">Always verify before filing:</strong> Confirm final applicable tax rates directly with your state&apos;s Department of Revenue, Comptroller, or a licensed Certified Public Accountant (CPA).
            </div>
          </>
        )}

        {page === 'contact' && (
          <>
            <div className="flex items-center gap-2.5">
              <Mail className="h-6 w-6 text-light-secondary" aria-hidden="true" />
              <h1 className="font-headline text-3xl font-bold text-light-primary">Contact Us</h1>
            </div>
            <p className="text-sm leading-relaxed text-light-on-surface-variant">
              Spotted an updated local tax rate, have feedback on a calculator feature, or need publisher information? Send us a note below.
            </p>

            {submitted ? (
              <div className="rounded-lg border border-light-secondary/30 bg-emerald-tint p-5 flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <p className="font-label text-sm font-semibold text-light-primary">
                    Message received
                  </p>
                  <p className="text-xs text-light-on-surface-variant">
                    Thank you for contacting TaxCalc USA. Your note has been recorded locally in this demo environment.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="self-start mt-2 font-label text-xs font-semibold text-light-secondary hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="flex flex-col gap-4 max-w-xl" noValidate>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-semibold text-light-primary">Name</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 text-sm text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 min-h-[44px]"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-semibold text-light-primary">
                    Email Address
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 text-sm text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 min-h-[44px]"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-semibold text-light-primary">
                    Message
                  </span>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a rate update, question, or suggestion..."
                    className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 text-sm text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20"
                  />
                </label>

                {error && <p className="text-xs font-medium text-light-error">{error}</p>}

                <button
                  type="submit"
                  className="self-start rounded-md bg-light-secondary px-6 py-2.5 font-label text-sm font-semibold text-light-on-secondary hover:bg-navy-anchor transition-colors min-h-[44px]"
                >
                  Send Message
                </button>
              </form>
            )}
          </>
        )}
      </article>
    </div>
  );
}
