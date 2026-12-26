// An iPad (or an iPhone) turned on its side and back, on the home page and in a book.
import { nap } from '../tools/drive.mjs';
import { LOOK, follow, past } from './look.mjs';

/** The words at the head of the page now (kept in the page), and where they stand; then where those same words stand. */
const WORDS = `const m = document.querySelector('[data-keep=main]'), t = m.getBoundingClientRect().top, rg = document.createRange();
  const boxes = [...m.querySelectorAll('[data-text]')];
  const letters = (b) => { const o = [], w = document.createTreeWalker(b, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) for (let i = 0; i < n.data.length; i++) if (/\\S/.test(n.data[i])) o.push([n, i]); return o; };
  const top = ([n, i]) => { rg.setStart(n, i); rg.setEnd(n, i + 1); return rg.getBoundingClientRect().top - t; };`;
const MARK = `${WORDS} for (const b of boxes) { const r = b.getBoundingClientRect(); if (r.bottom < t + 8) continue; const l = letters(b); for (let i = 0; i < l.length; i += 1) { const y = top(l[i]); if (y >= 4) { const s = l.slice(i, i + 28).map(([n, j]) => n.data[j]).join(''); window.__eye = { idx: b.dataset.idx, s }; return [s, Math.round(y), innerWidth]; } } } return null;`;
const SAME = `${WORDS} const e = window.__eye, b = boxes.find((x) => x.dataset.idx === e.idx); if (!b) return ['gone: page ' + e.idx]; const l = letters(b), at = l.map(([n, j]) => n.data[j]).join('').indexOf(e.s); return at < 0 ? ['not found'] : [e.s, Math.round(top(l[at])), innerWidth];`;
export default (d) => [
  ['home upright', async () => { await d.open(); await d.place(); await past(d); await d.shot('upright'); return d.js('return [innerWidth, innerHeight, document.body.className]'); }],
  ['on its side', async () => { await d.turn('LANDSCAPE'); await nap(1800); await d.place(); await d.shot('side'); return d.js(LOOK); }],
  ['my books', async () => { if (await d.js(`return document.body.classList.contains('phone')`)) await d.js(`(await import('/js/actions.js')).actions.mybooks(); return 1`); else await d.tapOn('[data-act=mybooks]'); // (a phone has it in its side menu)
    await nap(1300); await d.shot('mybooks'); return d.js(LOOK); }],
  ['a book', async () => { await d.tapOn('main [data-act=open]', ''); await d.until(`return !!document.querySelector('.reader [data-keep=main]')?.innerText.trim()`, 20e3, 60); await nap(1200); await d.shot('book'); return d.js(LOOK); }],
  ['scrolled', () => follow(d, async () => { const w = await d.js('return [innerWidth, innerHeight]'); for (let i = 0; i < 3; i++) { await d.draw([[w[0] / 2, w[1] * 0.8], [w[0] / 2, w[1] * 0.25, 110]]); await nap(300); } }, { css: '[data-keep=main]', rest: 2500 })],
  ['turned upright: the same words', async () => { const a = await d.js(MARK); await d.turn('PORTRAIT'); await nap(1900); await d.place(); const b = await d.js(SAME); await d.shot('book-upright'); return [a, b]; }],
  ['and back on its side', async () => { await d.turn('LANDSCAPE'); await nap(1900); await d.place(); const b = await d.js(SAME); await d.shot('book-side'); return b; }],
  ['upright again', async () => { await d.turn('PORTRAIT'); await nap(1500); await d.place(); return d.js(SAME); }],
  ['scrolled on, and turned again', async () => { const w = await d.js('return [innerWidth, innerHeight]'); await d.draw([[w[0] / 2, w[1] * 0.7], [w[0] / 2, w[1] * 0.3, 140]]); await nap(1800); const a = await d.js(MARK); await d.turn('LANDSCAPE'); await nap(1900); await d.place(); return [a, await d.js(SAME)]; }],
  ['left upright', async () => { await d.turn('PORTRAIT'); await nap(1500); await d.place(); return d.js('return [innerWidth, innerHeight]'); }],
];
