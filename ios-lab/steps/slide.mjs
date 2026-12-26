// The line under a book's pages that slides through them: touched anywhere on it, drawn by its circle and from beside it, and
// where its circle stands when the pages are read on.
import { nap } from '../tools/drive.mjs';
import { toBook } from './reader.mjs';

const AT = `const s = document.querySelector('.pgslide'); if (!s) return null; const r = s.getBoundingClientRect(), f = (+s.value - +s.min) / (s.max - s.min), w = 16; const paper = [...document.querySelectorAll('[data-pidx]')].find((a) => a.getBoundingClientRect().bottom > 120);
  return { value: +s.value, max: +s.max, label: document.querySelector('.pgwhere')?.innerText.replace(/\\s+/g, ' '), page: paper ? +paper.dataset.pidx : null, focus: document.activeElement === s, jump: document.querySelector('.jumpchip, [data-act=jumpback]')?.innerText.replace(/\\s+/g, ' ') || '', box: [r.left, r.top, r.width, r.height].map(Math.round), thumb: [Math.round(r.right - w / 2 - f * (r.width - w)), Math.round(r.top + r.height / 2)] }`;
const rest = async (d) => { await nap(1800); return d.js(AT); };
const on = (a, share) => a.box[0] + a.box[2] * (1 - share);
export default (d) => [
  ['a book', async () => { await toBook(d); await nap(800); return d.js(AT); }],
  ['a tap at a quarter of the way', async () => { const a = await d.js(AT); await d.tap(on(a, 0.25), a.thumb[1]); const b = await rest(d); await d.shot('quarter'); if (Math.abs(b.value / b.max - 0.25) > 0.04) throw new Error(JSON.stringify([a, b])); return b; }],
  ['drawn by its circle to the middle', async () => { const a = await d.js(AT); await d.draw([a.thumb, [on(a, 0.4), a.thumb[1], 200], [on(a, 0.5), a.thumb[1] + 3, 200]], 150, 80); const b = await rest(d); if (Math.abs(b.value / b.max - 0.5) > 0.04) throw new Error(JSON.stringify([a, b])); return b; }],
  ['drawn from beside its circle', async () => { const a = await d.js(AT); await d.draw([[a.thumb[0] + 22, a.thumb[1] + 9], [a.thumb[0] - 20, a.thumb[1] + 6, 160], [on(a, 0.8), a.thumb[1] - 30, 260]], 150, 80); const b = await rest(d); await d.shot('far'); if (Math.abs(b.value / b.max - 0.8) > 0.04) throw new Error(JSON.stringify([a, b])); return b; }],
  ['read on: it follows', async () => { const a = await d.js(AT); const [w, h] = await d.js('return [innerWidth, innerHeight]'); for (let i = 0; i < 4; i++) { await d.draw([[w / 2, h * 0.75], [w / 2 + 4, h * 0.25, 90]]); await nap(500); } const b = await rest(d); if (b.page === a.page || Math.abs(b.value - b.page) > 1) throw new Error(JSON.stringify([a, b])); return [a.value, b]; }],
  ['the first page and the last', async () => { const [w, h] = await d.js('return [innerWidth, innerHeight]'); await d.tap(w / 2, h * 0.45); await nap(600); const a = await d.js(AT); await d.draw([[a.thumb[0], a.thumb[1]], [on(a, -0.1), a.thumb[1], 300]], 100, 80); const b = await rest(d); await d.draw([[b.thumb[0], b.thumb[1]], [on(b, 1.08), b.thumb[1], 300]], 100, 80); const c = await rest(d); await d.shot('end'); if (b.value !== 0 || c.value < c.max - 1) throw new Error(JSON.stringify([b, c])); return [b, c]; }],
];
