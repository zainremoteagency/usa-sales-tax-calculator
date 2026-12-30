import { Calculator, Globe, Menu, X } from 'lucide-react';
import { useState } from 'react';
import type { AppPage } from '../data/taxData';

interface HeaderProps {
  currentPage: AppPage;
  onNavigate: (page: AppPage, sectionId?: string) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: AppPage, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-light-outline-variant bg-light-surface-container-lowest">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 py-3.5">
        {/* Zone 1: Brand wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home', 'top')}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded-md text-left hover:opacity-90 transition-opacity"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-light-primary-container text-light-on-primary shrink-0">
            <Calculator className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="font-headline text-[18px] font-bold tracking-tight text-light-primary whitespace-nowrap shrink-0">
            TaxCalc USA
          </span>
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          <button
            type="button"
            onClick={() => handleNav('home', 'calculator')}
            className={`font-label text-sm font-semibold whitespace-nowrap shrink-0 transition-colors hover:text-light-primary hover:underline underline-offset-4 ${
              currentPage === 'home' ? 'text-light-secondary' : 'text-light-on-surface-variant'
            }`}
          >
            Calculator
          </button>
          <button
            type="button"
            onClick={() => handleNav('home', 'state-rates')}
            className="font-label text-sm font-semibold text-light-on-surface-variant hover:text-light-primary hover:underline underline-offset-4 whitespace-nowrap shrink-0 transition-colors"
          >
            State Rates
          </button>
          <button
            type="button"
            onClick={() => handleNav('california', 'top')}
            className={`font-label text-sm font-semibold whitespace-nowrap shrink-0 transition-colors hover:text-light-primary hover:underline underline-offset-4 ${
              currentPage === 'california' ? 'text-light-secondary' : 'text-light-on-surface-variant'
            }`}
          >
            California
          </button>
          <button
            type="button"
            onClick={() => handleNav('home', 'how-it-works')}
            className="font-label text-sm font-semibold text-light-on-surface-variant hover:text-light-primary hover:underline underline-offset-4 whitespace-nowrap shrink-0 transition-colors"
          >
            How It Works
          </button>
          <button
            type="button"
            onClick={() => handleNav('home', 'faq')}
            className="font-label text-sm font-semibold text-light-on-surface-variant hover:text-light-primary hover:underline underline-offset-4 whitespace-nowrap shrink-0 transition-colors"
          >
            FAQ
          </button>
        </nav>

        {/* Zone 3: 1 primary action (+ mobile menu toggle) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('home', 'state-rates')}
            className="inline-flex items-center gap-1.5 rounded-md border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2 font-label text-xs font-semibold text-light-primary hover:bg-light-surface-container transition-colors whitespace-nowrap shrink-0"
          >
            <Globe className="h-3.5 w-3.5 text-light-secondary" aria-hidden="true" />
            <span>All 50 States + DC</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-primary hover:bg-light-surface-container-low transition-colors shrink-0"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-4 py-3 flex flex-col gap-1"
        >
          <button
            type="button"
            onClick={() => handleNav('home', 'calculator')}
            className="w-full text-left px-3 py-2.5 rounded-md font-label text-sm font-semibold text-light-primary hover:bg-light-surface-container-low"
          >
            USA Calculator
          </button>
          <button
            type="button"
            onClick={() => handleNav('home', 'state-rates')}
            className="w-full text-left px-3 py-2.5 rounded-md font-label text-sm font-semibold text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-primary"
          >
            2026 State Rates Table
          </button>
          <button
            type="button"
            onClick={() => handleNav('california', 'top')}
            className="w-full text-left px-3 py-2.5 rounded-md font-label text-sm font-semibold text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-primary"
          >
            California Calculator
          </button>
          <button
            type="button"
            onClick={() => handleNav('home', 'how-it-works')}
            className="w-full text-left px-3 py-2.5 rounded-md font-label text-sm font-semibold text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-primary"
          >
            How It Works
          </button>
          <button
            type="button"
            onClick={() => handleNav('home', 'faq')}
            className="w-full text-left px-3 py-2.5 rounded-md font-label text-sm font-semibold text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-primary"
          >
            FAQ
          </button>
          <div className="border-t border-light-outline-variant my-1.5" />
          <div className="grid grid-cols-2 gap-1">
            <button
              type="button"
              onClick={() => handleNav('about')}
              className="text-left px-3 py-2 rounded-md text-xs font-medium text-light-on-surface-variant hover:bg-light-surface-container-low"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="text-left px-3 py-2 rounded-md text-xs font-medium text-light-on-surface-variant hover:bg-light-surface-container-low"
            >
              Contact
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
