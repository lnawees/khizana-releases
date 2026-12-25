// A word held: in the middle, near the right edge, at the edge; with the bars and without; in one long page and page by page.
import { nap } from '../tools/drive.mjs';
import { EAR } from './look.mjs';
import { toBook } from './reader.mjs';

/** A word whose middle is nearest to x, between y0 and y1. */
const NEAR = (x) => `const m = document.querySelector('[data-keep=main]'), w = document.createTreeWalker(m, NodeFilter.SHOW_TEXT); let n, best = null; while ((n = w.nextNode())) { if (!n.parentElement.closest('.paper')) continue; for (const q of n.data.matchAll(/[\\u0621-\\u0652]{3,}/g)) { const r = document.createRange(); r.setStart(n, q.index); r.setEnd(n, q.index + q[0].length); const b = r.getBoundingClientRect(); if (b.top < 200 || b.bottom > 600 || !b.width) continue; const c = b.x + b.width / 2, e = Math.abs(c - ${x}); if (!best || e < best.e) best = { e, x: c, y: b.y + b.height / 2, w: b.width, t: q[0] }; } } return best;`;
const SEL = `const s = getSelection(); return { s: String(s).slice(0, 40), bar: document.querySelectorAll('.selbar').length, cls: document.body.className.replace('touchsel android ios phone', '') }`;
const held = (d, name, x, at) => [name, async () => { await d.tap(200, 700); await nap(700); await d.js(EAR); const p = await d.js(NEAR(x)); await d.press(at ?? p.x, p.y, 900); await nap(900); const v = await d.js(SEL); if (!v.s) await d.shot('none'); const ev = await d.js('return __ev.filter((e) => !e.startsWith("dom"))'); return [p.t, Math.round(at ?? p.x), v, v.s ? '' : ev]; }];
export default (d) => [
  ['a book', () => toBook(d)],
  held(d, 'in the middle', 200),
  ['into it', async () => { await d.draw([[200, 620], [205, 200, 90]]); await nap(3500); return d.js(SEL); }],
  held(d, 'in the middle, the page alone', 200),
  held(d, 'near the edge', 362),
  held(d, 'at the edge', 372, 384),
  held(d, 'in the middle again', 200),
];
