import type { AppPage } from '../data/taxData';

interface FooterProps {
  onNavigate: (page: AppPage, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-light-outline-variant bg-light-primary-container text-light-on-primary-container mt-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        <div className="flex flex-col gap-2">
          <span className="font-headline text-lg font-bold text-light-on-primary">TaxCalc USA</span>
          <p className="font-body text-xs leading-relaxed text-light-on-primary-container">
            Fast, accurate 2026 US sales tax estimates for shoppers, freelancers, and small businesses across all 50 states plus Washington, DC.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <span className="font-label text-xs font-semibold text-light-on-primary">Calculators</span>
          <button
            type="button"
            onClick={() => onNavigate('home', 'calculator')}
            className="text-left text-xs text-light-on-primary-container hover:text-light-on-primary transition-colors"
          >
            USA Sales Tax Calculator
          </button>
          <button
            type="button"
            onClick={() => onNavigate('home', 'state-rates')}
            className="text-left text-xs text-light-on-primary-container hover:text-light-on-primary transition-colors"
          >
            Sales Tax by State (2026)
          </button>
          <button
            type="button"
            onClick={() => onNavigate('california', 'top')}
            className="text-left text-xs text-light-on-primary-container hover:text-light-on-primary transition-colors"
          >
            California Sales Tax Calculator
          </button>
          <button
            type="button"
            onClick={() => onNavigate('home', 'how-it-works')}
            className="text-left text-xs text-light-on-primary-container hover:text-light-on-primary transition-colors"
          >
            Reverse Sales Tax Formula
          </button>
        </div>

        <div className="flex flex-col gap-2">
          <span className="font-label text-xs font-semibold text-light-on-primary">Financial Tools</span>
          <button
            type="button"
            onClick={() => onNavigate('mortgage')}
            className="text-left text-xs text-light-on-primary-container hover:text-light-on-primary transition-colors"
          >
            Mortgage Calculator
          </button>
          <button
            type="button"
            onClick={() => onNavigate('hourly')}
            className="text-left text-xs text-light-on-primary-container hover:text-light-on-primary transition-colors"
          >
            Hourly to Salary
          </button>
          <button
            type="button"
            onClick={() => onNavigate('overtime')}
            className="text-left text-xs text-light-on-primary-container hover:text-light-on-primary transition-colors"
          >
            Overtime Pay
          </button>
          <button
            type="button"
            onClick={() => onNavigate('student-loan')}
            className="text-left text-xs text-light-on-primary-container hover:text-light-on-primary transition-colors"
          >
            Student Loan
          </button>
          <button
            type="button"
            onClick={() => onNavigate('retirement-401k')}
            className="text-left text-xs text-light-on-primary-container hover:text-light-on-primary transition-colors"
          >
            401(k) Retirement
          </button>
        </div>

        <div className="flex flex-col gap-2">
          <span className="font-label text-xs font-semibold text-light-on-primary">Legal &amp; Trust</span>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="text-left text-xs text-light-on-primary-container hover:text-light-on-primary transition-colors"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => onNavigate('privacy')}
            className="text-left text-xs text-light-on-primary-container hover:text-light-on-primary transition-colors"
          >
            Privacy Policy
          </button>
          <button
            type="button"
            onClick={() => onNavigate('terms')}
            className="text-left text-xs text-light-on-primary-container hover:text-light-on-primary transition-colors"
          >
            Terms of Use
          </button>
          <button
            type="button"
            onClick={() => onNavigate('disclaimer')}
            className="text-left text-xs text-light-on-primary-container hover:text-light-on-primary transition-colors"
          >
            Disclaimer
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="text-left text-xs text-light-on-primary-container hover:text-light-on-primary transition-colors"
          >
            Contact
          </button>
        </div>
      </div>
      <div className="border-t border-light-on-primary-container/20 px-4 py-4 text-center text-xs text-light-on-primary-container">
        © 2026 TaxCalc USA. All rights reserved. Estimates only — verify with official state revenue agencies.
      </div>
    </footer>
  );
}
