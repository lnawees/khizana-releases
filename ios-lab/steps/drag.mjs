// The ends of chosen words moved by a finger: how long the page and the finger take over it.
import { nap } from '../tools/drive.mjs';
import { finger } from './edge.mjs';
import { toBook } from './reader.mjs';

const NEAR = `const m = document.querySelector('[data-keep=main]'), w = document.createTreeWalker(m, NodeFilter.SHOW_TEXT), W = innerWidth; let n, best = null; while ((n = w.nextNode())) { if (!n.parentElement.closest('.paper')) continue; for (const q of n.data.matchAll(/[\\u0621-\\u0652]{3,}/g)) { const r = document.createRange(); r.setStart(n, q.index); r.setEnd(n, q.index + q[0].length); const b = r.getBoundingClientRect(); if (b.top < 260 || b.bottom > 480 || !b.width) continue; const c = b.x + b.width / 2, e = Math.abs(c - W * 0.6) + Math.abs(b.y - 330) / 4; if (!best || e < best.e) best = { e, x: c, y: b.y + b.height / 2, w: b.width, t: q[0] }; } } return best;`;
const SEL = `const s = getSelection(); if (!s.rangeCount || s.isCollapsed) return { s: '' }; const q = [...s.getRangeAt(0).getClientRects()].filter((r) => r.width > 1); return { s: String(s).replace(/\\s+/g, ' ').slice(0, 60), n: String(s).length, first: [Math.round(q[0].right), Math.round(q[0].top), Math.round(q[0].bottom)], last: [Math.round(q.at(-1).left), Math.round(q.at(-1).top), Math.round(q.at(-1).bottom)] }`;
const WATCH = `const W = window.__w = { on: true, f: [], s: [], t0: performance.now() }; const step = (t) => { W.f.push(t); if (W.on) requestAnimationFrame(step); }; requestAnimationFrame(step); W.h = () => W.s.push(Math.round(performance.now() - W.t0)); document.addEventListener('selectionchange', W.h); return 1`;
const TOLD = `const W = window.__w; W.on = false; document.removeEventListener('selectionchange', W.h); let worst = 0, at = 0, late = 0; for (let i = 1; i < W.f.length; i++) { const g = W.f[i] - W.f[i - 1]; if (g > worst) { worst = g; at = W.f[i] - W.t0; } if (g > 50) late++; } return { frames: W.f.length, ms: Math.round(performance.now() - W.t0), worst: Math.round(worst), at: Math.round(at), late, sel: W.s.length, sels: W.s.slice(0, 5).concat(W.s.slice(-3)) }`;
const drag = (d, name, path) => [name, async () => {
  const a = await d.js(SEL); if (!a.s) throw new Error('nothing chosen');
  await d.js(WATCH); const t = Date.now(); await d.draw(path(a), 150, 150); const w = Date.now() - t; await nap(700);
  const page = await d.js(TOLD), b = await d.js(SEL); await d.shot(name.replace(/[^a-z]+/g, '-'));
  return { finger: w, page, from: a.s, n: [a.n, b.n], to: b.s };
}];
export default (d) => [
  ['a book', () => toBook(d)],
  ['into it', async () => { const W = await d.js('return innerWidth'); await d.draw([[W / 2, 620], [W / 2 + 5, 260, 90]]); await nap(4500); return 1; }],
  ['a word', async () => { const p = await d.js(NEAR); await d.press(p.x, p.y, 900); await nap(800); return [p.t, await d.js(SEL)]; }],
  drag(d, 'the end down', (a) => finger(a.last[0], a.last[0] - 60, a.last[2] + 8, a.last[2] + 90, 500, 1)),
  drag(d, 'the end down, three points', (a) => [[a.last[0], a.last[2] + 8], [a.last[0] - 20, a.last[2] + 40, 250], [a.last[0] - 40, a.last[2] + 80, 250]]),
  drag(d, 'the beginning up', (a) => finger(a.first[0], a.first[0] + 50, a.first[1] - 8, a.first[1] - 80, 500, 1)),
  ['a tap: let go', async () => { const t = Date.now(); await d.tap(200, 660); const w = Date.now() - t; await nap(600); return [w, await d.js(SEL)]; }],
];
