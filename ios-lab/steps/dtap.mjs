// ANN-13: a note begun by two quick taps on a PDF's page: its window came without the keyboard (an iPhone and an iPad with 26.5). What takes the
// focus from its box, and which of three cures keeps it there: each put in from here and tried three times.
import { nap } from '../tools/drive.mjs';
import base from './pdfdraw.mjs';

const EARS = `if (!window.__d) { window.__d = []; const nm = (e) => String(e?.className?.baseVal ?? e?.className ?? e?.nodeName ?? '').slice(0, 24) || e?.nodeName; for (const k of ['touchstart', 'touchend', 'pointerdown', 'pointerup', 'pointercancel', 'mousedown', 'mouseup', 'click', 'dblclick', 'focusin', 'focusout'])
  window.addEventListener(k, (e) => { const t = Math.round(performance.now()); setTimeout(() => __d.push([t, k, nm(e.target), e.defaultPrevented ? 'P' : '', e.detail || ''].join(' '))); }, { capture: true, passive: true }); } __d.length = 0; return 1`;
const CURES = {
  'as it is': '',
  'no mousedown': `pe.addEventListener('mousedown', (e) => e.preventDefault(), { signal });`,
  'the box again at the lift': `window.addEventListener('pointerup', () => document.querySelector('.pmcard textarea')?.focus({ preventScroll: true }), { signal });`,
  'the box again at the double click': `pe.addEventListener('dblclick', () => document.querySelector('.pmcard textarea')?.focus({ preventScroll: true }), { signal });`,
};
export default (d) => {
  let W = 402, H = 778;
  return [
    ...base(d).slice(0, 3),
    ['the note tool', async () => { [W, H] = await d.js('return [innerWidth, innerHeight]'); await d.tapOn('[data-p=tool][data-v=note]'); await nap(600); return [W, H]; }],
    ...Object.entries(CURES).map(([name, code]) => [name, async () => {
      const out = [];
      await d.js(`window.__off?.abort(); window.__off = new AbortController(); const signal = __off.signal, pe = document.querySelector('.pdfpages'); ${code} return 1`);
      for (let i = 0; i < 3; i++) {
        await d.js(EARS); await d.double(W * 0.3, H * 0.35); await nap(1700);
        const a = await d.js(`const e = document.activeElement; return { on: e.nodeName, h: innerHeight, card: !!document.querySelector('.pmcard'), l: __d }`);
        out.push(`${a.card ? '' : 'NO WINDOW '}${a.on} ${a.h < H - 100 ? 'keyboard' : 'no keyboard'}`); if (!i) out.push('\n        ' + a.l.map((x) => x.replace(/^\d+/, (t) => t - parseInt(a.l[0], 10))).join('\n        ') + '\n       ');
        await d.js(`document.querySelector('.pmcard [data-n=cancel]')?.click(); return 1`); await nap(1200);
      }
      return out.join(' | ');
    }]),
  ];
};
