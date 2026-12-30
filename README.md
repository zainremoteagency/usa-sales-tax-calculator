# USA Sales Tax Calculator (TaxCalc USA)

Production-ready React + Vite + TypeScript web application providing instant 2026 sales tax and reverse-tax calculations across all 50 US states and Washington, DC.

- **Live URL**: https://usa-sales-tax-calculator.zainwebsites.workers.dev/
- **GitHub Repository**: `zainremoteagency/usa-sales-tax-calculator`

## Features

- **Add Tax & Remove Tax (Reverse) Modes** with live breakdown, donut chart, progress bar, and printable receipt summary
- **Complete 2026 State Dataset** (all 50 states + DC) with statewide base rate, estimated average local rate, combined rate, and state notes
- **Searchable & Sortable Rates Table** — click any row to load that state directly into the calculator
- **California Detail View** with major city/district rates (Los Angeles, San Francisco, San Diego, San Jose, Oakland, Sacramento, Fresno), history, rules, and FAQ
- **Related Financial Tools**: Mortgage, Hourly to Salary, Overtime Pay, Student Loan, and 401(k) calculators
- **Legal & Trust Pages**: About, Privacy Policy, Terms of Use, Disclaimer, and Contact
- **Adsterra-Safe Placeholder Slots** via `src/components/AdSlot.tsx`

## Cloudflare Deployment Steps

1. Push the codebase to GitHub repository `zainremoteagency/usa-sales-tax-calculator`.
2. In the **Cloudflare Dashboard**, connect the `zainremoteagency/usa-sales-tax-calculator` GitHub repository to **Cloudflare Workers & Pages**.
3. Configure the build and output settings:
   - **Build command**: `npm run build` (runs `vite build`)
   - **Build output / deploy directory**: `dist`
4. Deploy to publish live at `https://usa-sales-tax-calculator.zainwebsites.workers.dev/`. No server runtime or API keys are required.

## Premium SEO Checklist

- [x] Title tag (`USA Sales Tax Calculator (2026) - All 50 States + Reverse Tax | TaxCalc USA`) and keyword-rich meta description in `index.html`
- [x] Canonical URL pointing to `https://usa-sales-tax-calculator.zainwebsites.workers.dev/`
- [x] Open Graph (`og:*`) and Twitter Card (`twitter:*`) tags configured with the live URL
- [x] `WebApplication` and `FAQPage` (8 questions) JSON-LD structured data in `index.html`
- [x] Single `<h1>` with clean `<h2>` / `<h3>` heading hierarchy, breadcrumb navigation, and natural explanatory copy
- [x] `public/robots.txt` and `public/sitemap.xml` configured for `https://usa-sales-tax-calculator.zainwebsites.workers.dev/`
- [ ] Verify live structured data with Google's Rich Results Test and submit `sitemap.xml` in Google Search Console

## Adsterra Compliance Rules

- **Labeled Advertisement Slots Only**: All ad placeholders in `src/components/AdSlot.tsx` are clearly labeled **Advertisement** (728×90 below hero, 300×250 sidebar/mobile unit, and in-content slot between the rates table and FAQ).
- **Spacing From Interactive Controls**: Ad slots have generous spacing away from inputs, tabs, and action buttons, and are never placed inside the calculator card.
- **No Prohibited Formats or Click Abuse**: No popunders, no sticky overlays covering content, no fake buttons, no incentivized clicks, and never click your own ads.
- **Required Trust Pages**: **Privacy Policy**, **Terms of Use**, **Disclaimer**, and **Contact** pages are built in and linked in the footer before Adsterra domain review.
- **Where to Paste Ad Code**: Only paste your approved Adsterra banner script inside the `AdSlot` component (`src/components/AdSlot.tsx`) **after** your live site is approved by Adsterra.
