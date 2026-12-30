export interface StateTaxRate {
  code: string;
  name: string;
  state: number;
  local: number;
  note: string;
}

export interface CaliforniaCityRate {
  city: string;
  county: string;
  label: string;
  state: number;
  local: number;
  combined: number;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export type AppPage =
  | 'home'
  | 'california'
  | 'mortgage'
  | 'hourly'
  | 'overtime'
  | 'student-loan'
  | 'retirement-401k'
  | 'about'
  | 'privacy'
  | 'terms'
  | 'disclaimer'
  | 'contact';

export const STATES: StateTaxRate[] = [
  { code: 'AL', name: 'Alabama', state: 4.00, local: 5.29, note: 'Local rates vary widely by county/city' },
  { code: 'AK', name: 'Alaska', state: 0.00, local: 1.82, note: 'No-Tax State (local municipal taxes up to 7.5%)' },
  { code: 'AZ', name: 'Arizona', state: 5.60, local: 2.78, note: 'Transaction privilege tax applies' },
  { code: 'AR', name: 'Arkansas', state: 6.50, local: 2.95, note: 'One of the highest combined averages' },
  { code: 'CA', name: 'California', state: 7.25, local: 1.60, note: 'Highest state base rate; districts up to 10.75%' },
  { code: 'CO', name: 'Colorado', state: 2.90, local: 4.91, note: 'Lowest state rate with local add-ons' },
  { code: 'CT', name: 'Connecticut', state: 6.35, local: 0.00, note: 'Uniform statewide rate; no local tax' },
  { code: 'DE', name: 'Delaware', state: 0.00, local: 0.00, note: 'No-Tax State (0% state & local)' },
  { code: 'DC', name: 'District of Columbia', state: 6.00, local: 0.00, note: 'Uniform DC rate; higher on dining/alcohol' },
  { code: 'FL', name: 'Florida', state: 6.00, local: 1.02, note: 'County discretionary surtax up to 2.5%' },
  { code: 'GA', name: 'Georgia', state: 4.00, local: 3.38, note: 'County SPLOST & local options' },
  { code: 'HI', name: 'Hawaii', state: 4.00, local: 0.50, note: 'General Excise Tax (GET) system' },
  { code: 'ID', name: 'Idaho', state: 6.00, local: 0.03, note: 'Minimal resort city local taxes' },
  { code: 'IL', name: 'Illinois', state: 6.25, local: 2.60, note: 'High combined rates in Cook County/Chicago' },
  { code: 'IN', name: 'Indiana', state: 7.00, local: 0.00, note: 'Uniform 7% statewide rate' },
  { code: 'IA', name: 'Iowa', state: 6.00, local: 0.94, note: '1% local option in most counties' },
  { code: 'KS', name: 'Kansas', state: 6.50, local: 2.25, note: 'Reduced rate on groceries' },
  { code: 'KY', name: 'Kentucky', state: 6.00, local: 0.00, note: 'Uniform statewide rate; groceries exempt' },
  { code: 'LA', name: 'Louisiana', state: 4.45, local: 5.11, note: 'Highest average combined rate in US' },
  { code: 'ME', name: 'Maine', state: 5.50, local: 0.00, note: 'Uniform statewide rate' },
  { code: 'MD', name: 'Maryland', state: 6.00, local: 0.00, note: 'Uniform statewide rate' },
  { code: 'MA', name: 'Massachusetts', state: 6.25, local: 0.00, note: 'Clothing under $175 exempt' },
  { code: 'MI', name: 'Michigan', state: 6.00, local: 0.00, note: 'Uniform statewide rate; groceries exempt' },
  { code: 'MN', name: 'Minnesota', state: 6.875, local: 1.15, note: 'Clothing & groceries generally exempt' },
  { code: 'MS', name: 'Mississippi', state: 7.00, local: 0.07, note: 'Groceries taxed at full state rate' },
  { code: 'MO', name: 'Missouri', state: 4.225, local: 4.16, note: 'Extensive city/county district taxes' },
  { code: 'MT', name: 'Montana', state: 0.00, local: 0.00, note: 'No-Tax State (0% state & local)' },
  { code: 'NE', name: 'Nebraska', state: 5.50, local: 1.47, note: 'Local city rates up to 2.0%' },
  { code: 'NV', name: 'Nevada', state: 6.85, local: 1.39, note: 'Clark County (Las Vegas) 8.375%' },
  { code: 'NH', name: 'New Hampshire', state: 0.00, local: 0.00, note: 'No-Tax State (0% general sales tax)' },
  { code: 'NJ', name: 'New Jersey', state: 6.625, local: 0.00, note: '3.3125% in Urban Enterprise Zones' },
  { code: 'NM', name: 'New Mexico', state: 4.875, local: 2.75, note: 'Gross Receipts Tax (GRT) structure' },
  { code: 'NY', name: 'New York', state: 4.00, local: 4.53, note: 'NYC combined 8.875%; clothing <$110 exempt' },
  { code: 'NC', name: 'North Carolina', state: 4.75, local: 2.25, note: 'County rates 2.0% to 2.75%' },
  { code: 'ND', name: 'North Dakota', state: 5.00, local: 2.04, note: 'Local city/county additions' },
  { code: 'OH', name: 'Ohio', state: 5.75, local: 1.49, note: 'County transit & permissive taxes' },
  { code: 'OK', name: 'Oklahoma', state: 4.50, local: 4.49, note: 'High municipal rates' },
  { code: 'OR', name: 'Oregon', state: 0.00, local: 0.00, note: 'No-Tax State (0% state & local)' },
  { code: 'PA', name: 'Pennsylvania', state: 6.00, local: 0.34, note: '8% in Philadelphia; 7% Allegheny County' },
  { code: 'RI', name: 'Rhode Island', state: 7.00, local: 0.00, note: 'Uniform statewide rate' },
  { code: 'SC', name: 'South Carolina', state: 6.00, local: 1.50, note: 'Local option taxes up to 3%' },
  { code: 'SD', name: 'South Dakota', state: 4.20, local: 1.91, note: 'Broad tax base including services' },
  { code: 'TN', name: 'Tennessee', state: 7.00, local: 2.55, note: 'Among highest combined rates (~9.55%)' },
  { code: 'TX', name: 'Texas', state: 6.25, local: 1.95, note: 'Combined capped at 8.25%' },
  { code: 'UT', name: 'Utah', state: 6.10, local: 1.15, note: 'Includes 1.25% mandatory local portion' },
  { code: 'VT', name: 'Vermont', state: 6.00, local: 0.36, note: '1% local option in select towns' },
  { code: 'VA', name: 'Virginia', state: 5.30, local: 0.47, note: '6.0% in Northern VA & Hampton Roads' },
  { code: 'WA', name: 'Washington', state: 6.50, local: 2.88, note: 'Seattle combined rate exceeds 10.25%' },
  { code: 'WV', name: 'West Virginia', state: 6.00, local: 0.57, note: 'Municipal 1% sales taxes in select cities' },
  { code: 'WI', name: 'Wisconsin', state: 5.00, local: 0.43, note: 'County 0.5% + Milwaukee local taxes' },
  { code: 'WY', name: 'Wyoming', state: 4.00, local: 1.44, note: 'County option taxes up to 2%' },
];

export const NO_TAX_CODES = new Set(['OR', 'MT', 'NH', 'DE', 'AK']);

export const QUICK_EXAMPLES = [
  { code: 'CA', name: 'California', combined: 8.85, total: 108.85 },
  { code: 'TX', name: 'Texas', combined: 8.20, total: 108.20 },
  { code: 'NY', name: 'New York', combined: 8.53, total: 108.53 },
  { code: 'FL', name: 'Florida', combined: 7.02, total: 107.02 },
];

export const CALIFORNIA_CITY_OPTIONS: CaliforniaCityRate[] = [
  { city: 'Statewide Average', county: 'California', label: 'California Statewide Average (8.85%)', state: 7.25, local: 1.60, combined: 8.85 },
  { city: 'Los Angeles', county: 'Los Angeles', label: 'Los Angeles, CA (9.50%)', state: 7.25, local: 2.25, combined: 9.50 },
  { city: 'San Francisco', county: 'San Francisco', label: 'San Francisco, CA (8.625%)', state: 7.25, local: 1.375, combined: 8.625 },
  { city: 'San Diego', county: 'San Diego', label: 'San Diego, CA (7.75%)', state: 7.25, local: 0.50, combined: 7.75 },
  { city: 'San Jose', county: 'Santa Clara', label: 'San Jose, CA (9.375%)', state: 7.25, local: 2.125, combined: 9.375 },
  { city: 'Sacramento', county: 'Sacramento', label: 'Sacramento, CA (8.75%)', state: 7.25, local: 1.50, combined: 8.75 },
  { city: 'Oakland', county: 'Alameda', label: 'Oakland / Alameda County (10.25%)', state: 7.25, local: 3.00, combined: 10.25 },
  { city: 'Fresno', county: 'Fresno', label: 'Fresno, CA (8.35%)', state: 7.25, local: 1.10, combined: 8.35 },
];

export const CALIFORNIA_TABLE_CITIES: CaliforniaCityRate[] = [
  CALIFORNIA_CITY_OPTIONS[1], // Los Angeles
  CALIFORNIA_CITY_OPTIONS[2], // San Francisco
  CALIFORNIA_CITY_OPTIONS[3], // San Diego
  CALIFORNIA_CITY_OPTIONS[4], // San Jose
  CALIFORNIA_CITY_OPTIONS[6], // Oakland
  CALIFORNIA_CITY_OPTIONS[5], // Sacramento
];

export const USA_FAQS: FaqItem[] = [
  {
    question: '1. How do I calculate sales tax on a purchase?',
    answer:
      'Multiply your taxable subtotal by the combined state and local tax rate (e.g., $100 × 0.0885 = $8.85), then add the tax to the subtotal for the final price ($108.85).',
  },
  {
    question: '2. How does a reverse sales tax calculator work?',
    answer:
      'Select the "Remove Tax (Reverse)" tab and enter your tax-included total. The calculator divides by (1 + tax rate) to extract the pre-tax price and exact tax amount.',
  },
  {
    question: '3. Which US states have no sales tax in 2026?',
    answer:
      'Five states charge 0% statewide general sales tax: Oregon, Montana, New Hampshire, Delaware, and Alaska (though some Alaska municipalities levy local sales tax).',
  },
  {
    question: '4. Which states have the highest and lowest combined sales tax rates?',
    answer:
      'Louisiana, Tennessee, Arkansas, Washington, and California consistently rank among the highest average combined rates (8.85%–9.56%), while the five no-tax states and Colorado (2.90% state base) sit at the lowest end.',
  },
  {
    question: '5. Is sales tax charged on shipping and handling?',
    answer:
      'It depends on the state. Many states tax shipping when included as part of a taxable sale, while others exempt separately stated delivery charges. Use the "Shipping is taxable" toggle to match your state\'s rule.',
  },
  {
    question: '6. How is sales tax calculated after a discount or coupon?',
    answer:
      'Seller discounts and store coupons reduce the taxable price before tax is applied. Manufacturer rebates may still be taxed on the full price in certain states.',
  },
  {
    question: '7. Why do city and county rates differ from the state rate?',
    answer:
      'Thirty-eight states allow counties, cities, and transit districts to add local sales taxes on top of the statewide base rate, creating thousands of local rate combinations.',
  },
  {
    question: '8. Are groceries, clothing, or digital goods exempt?',
    answer:
      'Most states exempt unprepared groceries and prescription drugs, and several exempt clothing under a price threshold. Digital products and SaaS taxation varies widely by state.',
  },
];

export const CALIFORNIA_FAQS: FaqItem[] = [
  {
    question: 'What is the minimum sales tax rate in California?',
    answer:
      'The minimum combined rate anywhere in California is 7.25%, found in counties without additional district taxes (such as Alpine, Lassen, and Modoc counties).',
  },
  {
    question: 'What is the highest sales tax rate in California?',
    answer:
      'Several cities in Los Angeles and Alameda counties reach 10.25% to 10.75% due to overlapping county and municipal transit district taxes.',
  },
  {
    question: 'Does California tax online purchases?',
    answer:
      'Yes. Under California\'s marketplace facilitator and economic nexus rules, online retailers collect sales tax based on the buyer\'s delivery address.',
  },
];

export function formatCurrency(value: number): string {
  const safe = Number.isFinite(value) ? value : 0;
  return '$' + safe.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function formatRate(value: number, maxDecimals = 3): string {
  const safe = Number.isFinite(value) ? value : 0;
  const fixed3 = safe.toFixed(maxDecimals);
  // Keep 2 decimals if 3rd decimal is 0, otherwise show 3 decimals cleanly
  if (maxDecimals === 3 && fixed3.endsWith('0')) {
    return safe.toFixed(2) + '%';
  }
  return fixed3 + '%';
}

export function parseNonNegative(raw: string, fallback = 0): number {
  if (raw.trim() === '') return fallback;
  const n = parseFloat(raw);
  return Number.isFinite(n) ? Math.max(0, n) : fallback;
}
