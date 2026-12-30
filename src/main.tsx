import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(<App />);
// Maximize Adsterra ads in spacing: stack 3 clean units per slot, add slots between sections, collapse unfilled (no overlap / empty space, mobile-safe).
const adEnhance = () => {
  const slots = Array.from(document.querySelectorAll('aside[aria-label="Advertisement"], .ad, [class*="ad-slot"], [id*="ad-slot"]')) as HTMLElement[];
  const live = slots.filter((s) => s.querySelector('iframe'));
  if (!live.length) return;
  live.forEach((slot) => {
    slot.style.cssText += ';display:flex;flex-direction:column;align-items:center;gap:12px;width:100%;max-width:100%;overflow:hidden;margin:18px auto;padding:0;box-sizing:border-box;';
    const first = slot.querySelector('iframe') as HTMLIFrameElement;
    while (slot.querySelectorAll('iframe').length < 3) { const c = first.cloneNode(true) as HTMLIFrameElement; c.removeAttribute('id'); slot.appendChild(c); }
    slot.querySelectorAll('iframe').forEach((node) => { const f = node as HTMLIFrameElement; const w = Number(f.getAttribute('width')) || 728; const h = Number(f.getAttribute('height')) || 90; f.style.cssText += `;display:block;width:min(${w}px,100%);max-width:100%;height:auto;aspect-ratio:${w}/${h};border:0;margin:0 auto;flex:none;`; });
  });
  if (!document.querySelector('[data-ad-extra]')) {
    const main = document.querySelector('main');
    const secs = main ? Array.from(main.querySelectorAll(':scope > section, :scope > article')) : [];
    let added = 0;
    secs.forEach((sec, i) => { if (added >= 4 || i % 2 !== 1) return; const clone = live[0].cloneNode(true) as HTMLElement; clone.dataset.adExtra = '1'; clone.removeAttribute('id'); clone.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id')); sec.after(clone); added++; });
  }
};
const adCollapse = () => { document.querySelectorAll('aside[aria-label="Advertisement"], .ad, [class*="ad-slot"], [id*="ad-slot"]').forEach((node) => { const slot = node as HTMLElement; let any = false; slot.querySelectorAll('iframe').forEach((n) => { const f = n as HTMLIFrameElement; let filled = false; try { const d = f.contentDocument; filled = !!(d && d.body && Array.from(d.body.querySelectorAll('*')).some((el) => { const r = (el as HTMLElement).getBoundingClientRect(); return r.width > 50 && r.height > 20; })); } catch { filled = true; } if (filled) any = true; else f.style.display = 'none'; }); slot.style.display = any ? 'flex' : 'none'; if (!any) { slot.style.margin = '0 auto'; slot.style.height = '0'; } }); };
setTimeout(adEnhance, 1200); setInterval(adEnhance, 5000); setTimeout(adCollapse, 9000); setTimeout(adCollapse, 16000);
// v2: wrap bare ad iframes / generic Advertisement containers, maximize cleanly.
const adSel2 = '[aria-label="Advertisement"], .ad, [class*="ad-slot"], [data-ad-slot], .ad-wrap';
const adEnhance2 = () => {
  document.querySelectorAll('iframe[title*="Advertisement"]').forEach((node) => { const f = node as HTMLIFrameElement; const p = f.parentElement; if (!p || p.matches(adSel2)) return; const wrap = document.createElement('div'); wrap.className = 'ad-wrap'; wrap.setAttribute('aria-label', 'Advertisement'); p.insertBefore(wrap, f); wrap.appendChild(f); });
  const live = (Array.from(document.querySelectorAll(adSel2)) as HTMLElement[]).filter((s) => s.querySelector('iframe') && !s.querySelector(':scope > [aria-label="Advertisement"] iframe'));
  if (!live.length) return;
  live.forEach((slot) => { slot.style.cssText += ';display:flex;flex-direction:row;flex-wrap:wrap;justify-content:center;align-items:center;gap:12px;width:100%;max-width:100%;overflow:hidden;margin:18px auto;padding:0;box-sizing:border-box;min-height:0;'; const first = slot.querySelector('iframe') as HTMLIFrameElement; const target = (Number(first.getAttribute('width')) || 728) >= 600 ? 3 : 2; while (slot.querySelectorAll('iframe').length < target) { const c = first.cloneNode(true) as HTMLIFrameElement; c.removeAttribute('id'); slot.appendChild(c); } slot.querySelectorAll('iframe').forEach((n) => { const f = n as HTMLIFrameElement; const w = Number(f.getAttribute('width')) || 728; const h = Number(f.getAttribute('height')) || 90; f.style.cssText += `;display:block;width:min(${w}px,100%);max-width:100%;height:auto;aspect-ratio:${w}/${h};border:0;margin:0 auto;flex:none;`; }); });
  if (!document.querySelector('[data-ad-extra2]')) { const main = document.querySelector('main'); const secs = main ? Array.from(main.querySelectorAll(':scope > section, :scope > article')) : []; let added = 0; secs.forEach((sec, i) => { if (added >= 4 || i % 2 !== 1) return; const clone = live[0].cloneNode(true) as HTMLElement; clone.dataset.adExtra2 = '1'; clone.removeAttribute('id'); clone.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id')); sec.after(clone); added++; }); }
};
const adCollapse2 = () => { document.querySelectorAll(adSel2).forEach((node) => { const slot = node as HTMLElement; if (!slot.querySelector('iframe')) return; let any = false; slot.querySelectorAll('iframe').forEach((n) => { const f = n as HTMLIFrameElement; let filled = false; try { const d = f.contentDocument; filled = !!(d && d.body && Array.from(d.body.querySelectorAll('*')).some((el) => { const r = (el as HTMLElement).getBoundingClientRect(); return r.width > 50 && r.height > 20; })); } catch { filled = true; } if (filled) any = true; else f.style.display = 'none'; }); slot.style.display = any ? 'flex' : 'none'; if (!any) { slot.style.margin = '0 auto'; slot.style.height = '0'; slot.style.minHeight = '0'; } }); };
setTimeout(adEnhance2, 1500); setInterval(adEnhance2, 5000); setTimeout(adCollapse2, 10000); setTimeout(adCollapse2, 18000);
