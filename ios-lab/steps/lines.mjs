// RDR-34, PRS-9: the lines of a book, of a prayer, of the متن of الكفاية and of «المطبعة» on this system: which go past their page or end short
// of it, and by how much (points).
import fs from 'node:fs';
import path from 'node:path';
import { nap } from '../tools/drive.mjs';
import { toBook } from './reader.mjs';

const DOC = process.env.DOC || `${process.env.KZ || '/home/user/khizana'}/core/tests/fixtures/press/plain.txt`;
export const ALL = `const out = [], all = [...document.querySelectorAll('.pl')].filter((e) => e.getClientRects().length && !e.closest('.pg[data-n]')); let full = 0;
  for (const e of all) { const q = e.parentElement.getBoundingClientRect(); let L = 0, R = 0, l = 1e9, t = ''; for (const x of e.querySelectorAll('span, b, mark, i')) for (const c of x.getClientRects()) { if (!c.width) continue; l = Math.min(l, c.left); if (q.left - c.left > L) { L = q.left - c.left; t = x.textContent.slice(-14); } if (c.right - q.right > R) R = c.right - q.right; }
    const filled = e.nextElementSibling?.classList.contains('pl') && getComputedStyle(e).textAlign !== 'center', short = filled && l < 1e9 ? l - q.left : 0; if (filled) full++;
    if (L > 0.6 || R > 0.6 || short > 0.9 && short < 14) out.push([+L.toFixed(1), +R.toFixed(1), +short.toFixed(1), e.querySelectorAll('.ks').length, t, e.innerText.slice(0, 40)]); }
  return { lines: all.length, full, past: out.filter((x) => x[0] || x[1]).length, short: out.filter((x) => x[2]).length, most: out.sort((a, b) => Math.max(b[0], b[2]) - Math.max(a[0], a[2])).slice(0, 5) }`;
const AT = (i) => `const { gotoPage } = await import('/js/reader.js'), { S } = await import('/js/state.js'); await gotoPage(S.reader.part, ${i}, true); await new Promise((f) => setTimeout(f, 2000)); ${ALL}`;
const well = (r) => { if (!r.lines || r.past || r.short > r.full * 0.02) throw new Error(JSON.stringify(r)); return r; };
export default (d) => [
  ['a book', async () => { const ms = await toBook(d); await nap(900); return ms; }],
  ['its lines', async () => { const r = await d.js(AT(11)); await d.shot('lines'); return well(r); }],
  ['further on', async () => { const r = await d.js(AT(60)); await d.shot('lines-60'); return well(r); }],
  ['its footnotes', async () => { const r = await d.js(AT(150)); await d.shot('lines-150'); return well(r); }],
  ['a prayer', async () => { await d.js(`const m = await import('/js/adiya.js'); m.openAdiyaText('m126.4'); return 1`); await d.until(`return document.querySelectorAll('.adprint .adp').length > 3`, 40e3); await nap(1500); const r = await d.js(ALL); await d.shot('lines-prayer'); return well(r); }],
  ['the press', async () => { await d.open(); await d.place();
    const data = d.local ? '/tmp' : d.sim('get_app_container', '$', 'org.khizanalibrary.app', 'data').trim(), f = path.join(data, 'tmp', path.basename(DOC)); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.copyFileSync(DOC, f);
    await d.js(`const P = await import('/js/presstool.js'); await P.pressTake([${JSON.stringify(f)}], false); return 1`, 60e3); await nap(2500);
    const r = await d.js(`const out = [], seen = new Set(); let n = 0, pages = 0; for (let k = 0; k < 9; k++) {
      for (const e of [...document.querySelectorAll('.prpg')].flatMap((x) => [...(x.shadowRoot || x).querySelectorAll('.pl[data-w]')])) { const b = e.getBoundingClientRect(), z = b.width / parseFloat(e.style.width), t = e.innerText.slice(0, 90); if (b.width < (innerWidth < 500 ? 110 : 150) || seen.has(t)) continue; seen.add(t); n++; const g = document.createRange(); g.selectNodeContents(e); let l = 1e9, r = -1e9; for (const c of g.getClientRects()) if (c.width) { l = Math.min(l, c.left); r = Math.max(r, c.right); } const by = (r - l) / z - +e.dataset.w; if (Math.abs(by) > 0.7) out.push([+by.toFixed(1), t]); }
      const go = [...document.querySelectorAll('[data-act=prturn]')].at(-1); if (!go || go.disabled) break; go.click(); pages++; await new Promise((f) => setTimeout(f, 450)); }
      return { lines: n, pages, off: out.length, most: out.sort((a, b) => Math.abs(b[0]) - Math.abs(a[0])).slice(0, 6) }`, 60e3);
    await d.shot('lines-press'); if (!r.lines || r.off) throw new Error(JSON.stringify(r)); return r; }],
].filter(([n]) => !process.env.ONLY || n.includes(process.env.ONLY));
