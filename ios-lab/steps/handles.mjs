// Words chosen at the page's right edge, where «رجوع» is drawn in from: held, their ends moved, more chosen by a finger that goes on.
import { nap } from '../tools/drive.mjs';
import { finger } from './edge.mjs';
import { toBook } from './reader.mjs';

/** The first word of a line in the middle of the screen: where it stands. */
const FIRST = `const m = document.querySelector('[data-keep=main]'), w = document.createTreeWalker(m, NodeFilter.SHOW_TEXT); let n, best = null; while ((n = w.nextNode())) { if (!n.parentElement.closest('.paper')) continue; for (const x of n.data.matchAll(/[\\u0621-\\u0652]{3,}/g)) { const r = document.createRange(); r.setStart(n, x.index); r.setEnd(n, x.index + x[0].length); const b = r.getBoundingClientRect(); if (b.top < 260 || b.bottom > 560 || !b.width) continue; if (!best || b.right > best.r + 1) best = { r: b.right, x: b.x + b.width / 2, y: b.y + b.height / 2, w: b.width, h: b.height, t: x[0] }; } } return best;`;
const SEL = `const s = getSelection(); if (!s.rangeCount || s.isCollapsed) return { s: '' }; const q = [...s.getRangeAt(0).getClientRects()].filter((r) => r.width > 1); return { s: String(s).replace(/\\s+/g, ' ').slice(0, 80), first: q[0] && [Math.round(q[0].right), Math.round(q[0].top), Math.round(q[0].bottom)], last: q.at(-1) && [Math.round(q.at(-1).left), Math.round(q.at(-1).top), Math.round(q.at(-1).bottom)], bar: document.querySelectorAll('.selbar').length, page: document.querySelector('.reader') ? 'reader' : document.querySelector('main')?.className }`;
export default (d) => [
  ['a book', () => toBook(d)],
  ['into it', async () => { await d.draw([[200, 620], [205, 200, 90]]); await nap(3800); return d.js(FIRST); }],
  ['its first word of a line held', async () => { const p = await d.js(FIRST); await d.press(p.r - 2, p.y, 900); await nap(800); await d.shot('held'); return [p.t, await d.js(SEL)]; }],
  ['its beginning moved up', async () => { const a = await d.js(SEL); const [x, t] = a.first; await d.draw([[x + 1, t - 6], [x - 40, t - 34, 250], [x - 90, t - 66, 250]], 250, 220); await nap(900); await d.shot('up'); return [a.s, await d.js(SEL)]; }],
  ['its end moved down and in', async () => { const a = await d.js(SEL); const [x, , b] = a.last; await d.draw([[x - 1, b + 6], [x - 50, b + 40, 250], [x - 100, b + 74, 250]], 250, 220); await nap(900); await d.shot('down'); return [a.s, await d.js(SEL)]; }],
  ['the beginning drawn in from the edge', async () => { const a = await d.js(SEL); const [x, t] = a.first; await d.draw([[x + 1, t - 6], [x - 60, t - 5, 200], [x - 120, t - 4, 200]], 200, 160); await nap(900); return [a.s, await d.js(SEL)]; }],
  ['let go, and back from the edge', async () => { await d.tap(200, 640); await nap(900); const a = await d.js(SEL); await d.draw(finger(400, 200, 420, 440, 200), 0, 8); await nap(1200); return [a, await d.js(SEL)]; }],
];
