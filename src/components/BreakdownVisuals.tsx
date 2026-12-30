interface BreakdownVisualsProps {
  baseAmount: number;
  taxAmount: number;
  showDonut?: boolean;
}

export function BreakdownDonut({ baseAmount, taxAmount }: Omit<BreakdownVisualsProps, 'showDonut'>) {
  const total = Math.max(0.01, baseAmount + taxAmount);
  const basePct = Math.min(100, Math.max(0, (baseAmount / total) * 100));
  const taxPct = 100 - basePct;

  return (
    <svg width="56" height="56" viewBox="0 0 36 36" aria-hidden="true" className="shrink-0">
      <circle cx="18" cy="18" r="15.915" fill="none" stroke="#E1E2EB" strokeWidth="4.5" />
      <circle
        cx="18"
        cy="18"
        r="15.915"
        fill="none"
        stroke="#059669"
        strokeWidth="4.5"
        strokeDasharray={`${taxPct.toFixed(1)} ${basePct.toFixed(1)}`}
        strokeDashoffset="25"
        transform="rotate(-90 18 18)"
        className="transition-all duration-150 ease-out"
      />
      <circle
        cx="18"
        cy="18"
        r="15.915"
        fill="none"
        stroke="#0F2544"
        strokeWidth="4.5"
        strokeDasharray={`${basePct.toFixed(1)} ${taxPct.toFixed(1)}`}
        strokeDashoffset={(25 - taxPct).toFixed(1)}
        transform="rotate(-90 18 18)"
        className="transition-all duration-150 ease-out"
      />
    </svg>
  );
}

export function BreakdownBar({ baseAmount, taxAmount }: Omit<BreakdownVisualsProps, 'showDonut'>) {
  const total = Math.max(0.01, baseAmount + taxAmount);
  const basePct = Math.min(100, Math.max(0, (baseAmount / total) * 100));
  const taxPct = 100 - basePct;

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-light-surface-variant">
        <div
          className="bg-navy-anchor transition-all duration-150 ease-out"
          style={{ width: `${basePct.toFixed(2)}%` }}
        />
        <div
          className="bg-emerald-accent transition-all duration-150 ease-out"
          style={{ width: `${taxPct.toFixed(2)}%` }}
        />
      </div>
      <div className="flex items-center justify-between text-xs text-light-on-surface-variant tabular-nums">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-navy-anchor" aria-hidden="true" />
          Base + Shipping ({basePct.toFixed(1)}%)
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-emerald-accent" aria-hidden="true" />
          Sales Tax ({taxPct.toFixed(1)}%)
        </span>
      </div>
    </div>
  );
}
