import { ArrowUpDown, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { NO_TAX_CODES, STATES } from '../data/taxData';

type SortKey = 'name' | 'state' | 'local' | 'combined';

interface StateRatesTableProps {
  selectedStateCode: string;
  onSelectState: (code: string) => void;
  onOpenCalifornia: () => void;
}

export function StateRatesTable({
  selectedStateCode,
  onSelectState,
  onOpenCalifornia,
}: StateRatesTableProps) {
  const [query, setQuery] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('name');
  const [sortAsc, setSortAsc] = useState(true);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc((prev) => !prev);
    } else {
      setSortKey(key);
      setSortAsc(key === 'name');
    }
  };

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return STATES.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.code.toLowerCase().includes(q) ||
        s.note.toLowerCase().includes(q)
    ).sort((a, b) => {
      const va = sortKey === 'combined' ? a.state + a.local : a[sortKey];
      const vb = sortKey === 'combined' ? b.state + b.local : b[sortKey];
      if (typeof va === 'string' && typeof vb === 'string') {
        return sortAsc ? va.localeCompare(vb) : vb.localeCompare(va);
      }
      return sortAsc ? (va as number) - (vb as number) : (vb as number) - (va as number);
    });
  }, [query, sortKey, sortAsc]);

  return (
    <section id="state-rates" className="flex flex-col gap-4">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="font-headline text-2xl sm:text-[28px] leading-tight font-bold text-light-primary">
            2026 Sales Tax Rates by State
          </h2>
          <p className="font-body text-sm text-light-on-surface-variant mt-1">
            Search or sort all 50 states and DC. Click any row to load that state into the calculator. No-tax states are highlighted in emerald.
          </p>
        </div>

        <div className="w-full md:w-72">
          <label className="relative flex items-center">
            <span className="sr-only">Filter states</span>
            <Search
              className="pointer-events-none absolute left-3 h-4 w-4 text-light-on-surface-variant"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by state or note..."
              className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest pl-9 pr-3 py-2 font-body text-sm text-light-on-surface placeholder:text-light-outline focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 min-h-[42px]"
            />
          </label>
        </div>
      </div>

      <div className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden shadow-sm">
        <div className="overflow-x-auto max-h-[420px] overflow-y-auto">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 z-10 bg-light-surface-container-low border-b border-light-outline-variant">
              <tr>
                <th scope="col" className="px-4 py-3 text-light-primary whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => handleSort('name')}
                    className="inline-flex items-center gap-1.5 font-label text-xs font-semibold hover:text-light-secondary"
                  >
                    <span>State</span>
                    <ArrowUpDown className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                  </button>
                </th>
                <th scope="col" className="px-4 py-3 text-light-primary text-right whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => handleSort('state')}
                    className="inline-flex items-center gap-1.5 font-label text-xs font-semibold hover:text-light-secondary"
                  >
                    <span>State Rate</span>
                    <ArrowUpDown className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                  </button>
                </th>
                <th scope="col" className="px-4 py-3 text-light-primary text-right whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => handleSort('local')}
                    className="inline-flex items-center gap-1.5 font-label text-xs font-semibold hover:text-light-secondary"
                  >
                    <span>Avg. Local Rate</span>
                    <ArrowUpDown className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                  </button>
                </th>
                <th scope="col" className="px-4 py-3 text-light-primary text-right whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => handleSort('combined')}
                    className="inline-flex items-center gap-1.5 font-label text-xs font-semibold hover:text-light-secondary"
                  >
                    <span>Combined Rate</span>
                    <ArrowUpDown className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                  </button>
                </th>
                <th scope="col" className="px-4 py-3 font-label text-xs font-semibold text-light-primary whitespace-nowrap">
                  Notes
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant/60">
              {rows.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-8 text-center text-sm text-light-on-surface-variant"
                  >
                    No states match &ldquo;{query}&rdquo;. Try clearing your search filter.
                  </td>
                </tr>
              ) : (
                rows.map((s) => {
                  const isNoTax = NO_TAX_CODES.has(s.code);
                  const isSelected = selectedStateCode === s.code;
                  const combined = (s.state + s.local).toFixed(2);
                  return (
                    <tr
                      key={s.code}
                      onClick={() => onSelectState(s.code)}
                      className={`cursor-pointer transition-colors ${
                        isNoTax
                          ? 'bg-emerald-tint hover:bg-light-secondary-container/40'
                          : isSelected
                          ? 'bg-light-surface-container-low'
                          : 'bg-light-surface-container-lowest hover:bg-light-surface-container-low'
                      }`}
                    >
                      <td className="px-4 py-3 font-label text-sm font-semibold text-light-primary whitespace-nowrap">
                        <span>{s.name}</span>
                        {isSelected && (
                          <span className="ml-2 text-xs font-medium text-light-secondary">
                            · Selected
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-right font-body text-sm tabular-nums text-light-primary">
                        {s.state.toFixed(2)}%
                      </td>
                      <td className="px-4 py-3 text-right font-body text-sm tabular-nums text-light-on-surface-variant">
                        {s.local.toFixed(2)}%
                      </td>
                      <td className="px-4 py-3 text-right font-label text-sm font-semibold tabular-nums text-light-primary">
                        {combined}%
                      </td>
                      <td className="px-4 py-3 font-body text-xs text-light-on-surface-variant">
                        {isNoTax && (
                          <span className="font-semibold text-light-on-secondary-container">
                            No-Tax State ·{' '}
                          </span>
                        )}
                        <span>{s.note}</span>
                        {s.code === 'CA' && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenCalifornia();
                            }}
                            className="ml-2 font-semibold text-light-secondary hover:underline whitespace-nowrap"
                          >
                            View City Rates →
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
