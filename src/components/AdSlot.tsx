interface AdSlotProps {
  variant: 'leaderboard' | 'rectangle' | 'in-content' | 'mobile-bottom';
  label?: string;
}

/**
 * Adsterra-compliant placeholder slot.
 *
 * After your domain is approved in Adsterra:
 * 1. Copy the native banner / display banner script (<script> tag) from your Adsterra dashboard.
 * 2. Replace the dashed placeholder box below with your Adsterra container element and loader script
 *    (loaded via a React useEffect hook appending the script into the slot container ref).
 * 3. Keep the visible "Advertisement" label and generous spacing away from calculator controls.
 * 4. Do NOT use popunders, sticky overlays covering content, or incentivized clicks.
 */
export function AdSlot({ variant, label }: AdSlotProps) {
  if (variant === 'rectangle' || variant === 'mobile-bottom') {
    const text =
      label ??
      (variant === 'mobile-bottom'
        ? 'Adsterra 300 × 250 Mobile Unit (Bottom-Safe, Non-Sticky)'
        : 'Adsterra 300 × 250 Sidebar Unit');

    return (
      <section
        aria-label="Advertisement"
        className="ad-slot rounded-xl border border-light-outline-variant bg-light-surface-container-low p-5 flex flex-col items-center"
      >
        <span className="font-label text-[11px] font-semibold text-light-on-surface-variant tracking-wider mb-2">
          Advertisement
        </span>
        <div
          className="flex items-center justify-center rounded-md border border-dashed border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant w-full max-w-[300px] h-[250px] px-4 text-center"
          data-ad-placement={variant}
        >
          <span className="font-body text-xs leading-relaxed">{text}</span>
        </div>
      </section>
    );
  }

  const text =
    label ??
    (variant === 'in-content'
      ? 'Adsterra In-Content Banner Slot (Between Rates Table & FAQ)'
      : 'Adsterra 728 × 90 Leaderboard Slot (Below Hero)');

  return (
    <section
      aria-label="Advertisement"
      className="ad-slot flex flex-col items-center justify-center rounded-lg border border-light-outline-variant bg-light-surface-container-low py-3.5 px-4"
    >
      <span className="font-label text-[11px] font-semibold text-light-on-surface-variant tracking-wider mb-1.5">
        Advertisement
      </span>
      <div
        className="flex items-center justify-center rounded-md border border-dashed border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant w-full max-w-[728px] h-[90px] px-4 text-center"
        data-ad-placement={variant}
      >
        <span className="font-body text-xs leading-relaxed">{text}</span>
      </div>
    </section>
  );
}
