// RDR-34: paragraphs made by chance of every kind of word met in sixty books (words.json), with hits, highlights and footnotes' marks among and
// inside them, set by the program's own line setter: is every full line as long as its page is wide?  `PRINTSET` = another printset.js to try.
import fs from 'node:fs';
import { nap } from '../tools/drive.mjs';
import { toBook } from './reader.mjs';

const W = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url), 'utf8'));
let seed = 7;
const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
const X = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const MK = /[\u064B-\u065F\u0670\u06D6-\u06ED]/;
function para(n, { hits, notes }) {
  let h = '';
  for (let k = 0; k < n; k++) {
    const w = W[Math.floor(rnd() * W.length)], r = rnd();
    if (hits && r < 0.08) h += `<mark class="hit">${X(w)}</mark>`;
    else if (hits && r < 0.2) { // (a part of it, never between a letter and its marks)
      const at = [...w].map((c, i) => i).filter((i) => !MK.test(w[i])), a = at[Math.floor(rnd() * at.length)], b = [...at.filter((i) => i > a), w.length][Math.floor(rnd() * (at.filter((i) => i > a).length + 1))];
      h += `${X(w.slice(0, a))}<mark class="hit">${X(w.slice(a, b))}</mark>${X(w.slice(b))}`;
    } else if (hits && r < 0.23) h += `<span class="ann-hl" data-ann="1">${X(w)}</span>`;
    else h += X(w);
    if (notes && rnd() < 0.07) h += `${rnd() < 0.5 ? ' ' : ''}<span class="fnref">(${1 + Math.floor(rnd() * 9)})</span>`;
    else if (rnd() < 0.08) h += [' ،', ' .', ' :', ' ؛', '،', '.'][Math.floor(rnd() * 6)];
    h += ' ';
  }
  return `<p>${h.trim()}</p>`;
}
const SET = (html, m) => `const P = await import(${JSON.stringify(process.env.PRINTSET || '/js/printset.js')}); await document.fonts.load('400 100px "Khizana Print"', 'اب');
  const box = document.createElement('div'); box.className = 'adp print'; box.style.cssText = 'position:fixed;top:0;left:0;visibility:hidden;display:block;width:${m * 100}px;font:400 100px/1.7 "Khizana Print", Amiri, serif;font-kerning:none;text-rendering:geometricPrecision'; document.documentElement.append(box);
  const t0 = performance.now(), r = P.setText(${JSON.stringify(html)}, ${m}, { own: true, cont: true }), ms = performance.now() - t0; box.innerHTML = r.html; const q = box.getBoundingClientRect(), off = []; let full = 0, ks = 0;
  for (const p of box.querySelectorAll('.pl')) { ks += p.querySelectorAll('.ks').length; if (!p.nextElementSibling?.classList.contains('pl')) continue; full++; const g = document.createRange(); g.selectNodeContents(p); let l = 1e9; for (const c of g.getClientRects()) if (c.width) l = Math.min(l, c.left); const by = (l - q.left) / 100; if (Math.abs(by) > 0.02 && p.textContent.trim().split(' ').length > 3) { let s = ''; const go = (x) => { for (const c of x.childNodes) { if (c.nodeType === 3) s += c.parentElement.closest('.ns') ? '~' : c.data; else if (c.classList.contains('ks')) s += '^'; else if (c.localName === 'mark') { s += '['; go(c); s += ']'; } else if (c.classList.contains('sup')) { s += '{'; go(c); s += '}'; } else go(c); } }; go(p); off.push([+by.toFixed(3), s]); } }
  box.remove(); return { full, ks, ms: Math.round(ms), off }`;
const well = (all) => { const o = all.flatMap((r) => r.off), r = { full: all.reduce((n, x) => n + x.full, 0), ks: all.reduce((n, x) => n + x.ks, 0), ms: all.reduce((n, x) => n + x.ms, 0), off: o.length, most: o.sort((a, b) => Math.abs(b[0]) - Math.abs(a[0])).slice(0, 14) }; if (o.length) throw new Error(JSON.stringify(r)); return r; };
export default (d) => {
  const run = (o) => async () => { const all = []; for (let i = 0; i < 8; i++) all.push(await d.js(SET(Array.from({ length: 6 }, () => para(90, o)).join(''), i % 2 ? 24.6 : 15.8), 90e3)); return well(all); };
  return [
    ['a book', async () => { await toBook(d); await nap(900); return 1; }],
    ['words alone', run({})],
    ['with footnotes’ marks', run({ notes: 1 })],
    ['with hits and highlights', run({ hits: 1 })],
    ['with all', run({ hits: 1, notes: 1 })],
  ];
};
