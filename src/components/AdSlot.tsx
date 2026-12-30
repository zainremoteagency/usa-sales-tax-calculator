import { useEffect, useRef, useState } from 'react';

interface AdSlotProps {
  variant: 'leaderboard' | 'rectangle' | 'in-content' | 'mobile-bottom';
  label?: string;
}

export function AdSlot({ variant, label }: AdSlotProps) {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [filled, setFilled] = useState(false);

  useEffect(() => {
    if (variant !== 'rectangle' && variant !== 'mobile-bottom') return;
    const check = () => {
      try {
        const doc = frameRef.current?.contentDocument;
        if (doc?.querySelector('img, a, iframe, ins, video, canvas, object, embed')) {
          setFilled(true);
          return true;
        }
      } catch { /* cross-origin creative: keep slot visible below */ }
      return false;
    };
    const timer = window.setInterval(() => { if (check()) window.clearInterval(timer); }, 500);
    const stop = window.setTimeout(() => window.clearInterval(timer), 30000);
    return () => { window.clearInterval(timer); window.clearTimeout(stop); };
  }, [variant]);

  if (variant !== 'rectangle' && variant !== 'mobile-bottom') return null;
  const text = label ?? (variant === 'mobile-bottom' ? 'Adsterra 300 \u00d7 250 Mobile Unit (Bottom-Safe, Non-Sticky)' : 'Adsterra 300 \u00d7 250 Sidebar Unit');
  return (
    <section aria-label="Advertisement" className="ad-slot flex flex-col items-center max-w-full overflow-hidden" style={filled ? undefined : { height: 0, margin: 0, padding: 0, opacity: 0, pointerEvents: 'none' }}>
      <span className="font-label text-[11px] font-semibold text-light-on-surface-variant tracking-wider mb-2">Advertisement</span>
      <iframe ref={frameRef} title={text} width={300} height={250} style={{ border: 0, overflow: 'hidden', maxWidth: '100%' }} scrolling="no" srcDoc={`<script type="text/javascript">atOptions = {'key' : '52ed0b492b8dfee1b5b3cf2f7233f14b', 'format' : 'iframe', 'height' : 250, 'width' : 300, 'params' : {}};</script><script type="text/javascript" src="//bauval.org/22/52ed0b492b8dfee1b5b3cf2f7233f14b"></script>`} />
    </section>
  );
}
