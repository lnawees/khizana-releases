// An iPad (or an iPhone) turned on its side and back, on the home page and in a book.
import { nap } from '../tools/drive.mjs';
import { LOOK, follow, past } from './look.mjs';

const EYE = `const m = document.querySelector('[data-keep=main]'); if (!m) return null; const b = m.getBoundingClientRect(); for (const p of m.querySelectorAll('.paper *')) { if (p.children.length) continue; const r = p.getBoundingClientRect(); if (r.height && r.top >= b.top + 8 && p.innerText?.trim()) return [p.innerText.trim().slice(0, 30), Math.round(r.top - b.top), document.body.className]; } return null;`;
export default (d) => [
  ['home upright', async () => { await d.open(); await d.place(); await past(d); await d.shot('upright'); return d.js('return [innerWidth, innerHeight, document.body.className]'); }],
  ['on its side', async () => { await d.turn('LANDSCAPE'); await nap(1800); await d.place(); await d.shot('side'); return d.js(LOOK); }],
  ['my books', async () => { await d.tapOn('[data-act=mybooks]'); await nap(1300); await d.shot('mybooks'); return d.js(LOOK); }],
  ['a book', async () => { await d.tapOn('main [data-act=open]', ''); await d.until(`return !!document.querySelector('.reader [data-keep=main]')?.innerText.trim()`, 20e3, 60); await nap(1200); await d.shot('book'); return d.js(LOOK); }],
  ['scrolled', () => follow(d, async () => { const w = await d.js('return [innerWidth, innerHeight]'); for (let i = 0; i < 3; i++) { await d.draw([[w[0] / 2, w[1] * 0.8], [w[0] / 2, w[1] * 0.25, 110]]); await nap(300); } }, { css: '[data-keep=main]', rest: 2500 })],
  ['turned upright: the same words', async () => { const a = await d.js(EYE); await d.turn('PORTRAIT'); await nap(1900); await d.place(); const b = await d.js(EYE); await d.shot('book-upright'); return [a, b]; }],
  ['and back on its side', async () => { await d.turn('LANDSCAPE'); await nap(1900); await d.place(); const b = await d.js(EYE); await d.shot('book-side'); return b; }],
  ['upright again', async () => { await d.turn('PORTRAIT'); await nap(1500); await d.place(); return d.js(EYE); }],
];
