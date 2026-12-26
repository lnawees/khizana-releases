// RDR-34: a book's lines on this system: which go past their page, and by how much.
import { nap } from '../tools/drive.mjs';
import { toBook } from './reader.mjs';

const AT = (i) => `const { gotoPage } = await import('/js/reader.js'), { S } = await import('/js/state.js'); await gotoPage(S.reader.part, ${i}, true); await new Promise((f) => setTimeout(f, 2200));
  const out = [], all = [...document.querySelectorAll('.pl')].filter((e) => e.getClientRects().length);
  for (const e of all) { const q = e.parentElement.getBoundingClientRect(); let L = 0, R = 0, t = ''; for (const x of e.querySelectorAll('span, b, mark, i')) for (const c of x.getClientRects()) { if (c.width && q.left - c.left > L) { L = q.left - c.left; t = x.className + '|' + x.textContent.slice(-14); } if (c.width && c.right - q.right > R) R = c.right - q.right; }
    if (L > 0.6 || R > 0.6) out.push([+L.toFixed(1), +R.toFixed(1), e.querySelectorAll('.ks').length, e.style.wordSpacing, t, e.innerText.slice(0, 40)]); }
  return { page: ${i}, lines: all.length, past: out.length, most: out.sort((a, b) => b[0] - a[0]).slice(0, 6), box: (() => { const q = all[3]?.parentElement.getBoundingClientRect(); return q && [q.left, q.right]; })() }`;
export default (d) => [
  ['a book', async () => { const ms = await toBook(d); await nap(900); return ms; }],
  ['its lines', async () => { const r = await d.js(AT(11)); await d.shot('lines'); return r; }],
  ['further on', async () => { const r = await d.js(AT(60)); await d.shot('lines-60'); return r; }],
  ['its footnotes', async () => { const r = await d.js(AT(150)); await d.shot('lines-150'); return r; }],
];
