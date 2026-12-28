// RDR-34, RDR-36, SHR-17: a verse's two halves, each as wide as it was cut, and the lines of the متن of «شرح المتون» and of a card over it:
// none past its measure on this system.
import { nap } from '../tools/drive.mjs';
import { flowing, toBook } from './reader.mjs';
import { ALL } from './lines.mjs';
import inside from './inside.mjs';

const VH = `const out = [], seen = (window.__vh ||= new Set()); let n = 0, full = 0;
  for (const e of document.querySelectorAll('.vh')) { if (!e.getClientRects().length || !e.innerText.trim() || seen.has(e)) continue; seen.add(e); n++; const q = e.getBoundingClientRect(), g = document.createRange(); g.selectNodeContents(e); let l = 1e9, r = -1e9; for (const c of g.getClientRects()) if (c.width) { l = Math.min(l, c.left); r = Math.max(r, c.right); }
    const past = Math.max(q.left - l, r - q.right), gap = l - q.left, k = e.querySelectorAll('.ks').length; if (k && gap < 12) full++; if (past > 0.7 || k && gap > 1 && gap < 12) out.push([+past.toFixed(1), +gap.toFixed(1), k, e.innerText.slice(0, 50)]); }
  return { n, full, out: out.slice(0, 6) }`;
const well = (r) => { if (!r.lines || r.past || r.short > r.full * 0.02) throw new Error(JSON.stringify(r)); return r; };
export default (d) => {
  const [home, matn, , , card] = inside(d);
  return [
    ['a book', async () => { await toBook(d, 'مثير الأحزان'); await flowing(d); return d.js(`return (await import('/js/state.js')).S.reader.detail.summary.title`); }],
    ['its verses', async () => { const all = { n: 0, full: 0, out: [] }; let shot = 0;
      for (let i = 4; i < 92; i += 3) { const r = await d.js(`const { gotoPage } = await import('/js/reader.js'), { S } = await import('/js/state.js'); await gotoPage(S.reader.part, ${i}, true); await new Promise((f) => setTimeout(f, 700)); ${VH}`); all.n += r.n; all.full += r.full; all.out.push(...r.out); if (r.n > 3 && !shot++) await d.shot('verses'); if (r.out.length && shot < 4) { shot++; await d.shot(`off-${i}`); } }
      if (!all.n || all.out.length) throw new Error(JSON.stringify({ ...all, off: all.out.length, out: all.out.slice(0, 8) })); return all; }],
    home, matn,
    ['its lines', async () => { const r = await d.js(ALL); return well(r); }],
    card,
    ['the card’s lines', async () => { const r = await d.js(ALL.replace(`document.querySelectorAll('.pl')`, `document.querySelectorAll('.overlay .pl')`)); return well(r); }],
  ];
};
