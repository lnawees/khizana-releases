// RDR-34: which words of the lines that go past their page are wider as drawn than as measured.
import { nap } from '../tools/drive.mjs';
import { toBook } from './reader.mjs';

const ASK = (i) => `const { gotoPage } = await import('/js/reader.js'), { S } = await import('/js/state.js'), P = await import('/js/printset.js'); await gotoPage(S.reader.part, ${i}, true); await new Promise((f) => setTimeout(f, 2200));
  const all = [...document.querySelectorAll('.pl')].filter((e) => e.getClientRects().length), found = {}, lines = [], cs = all[4] && getComputedStyle(all[4]), em = cs && parseFloat(cs.fontSize);
  for (const e of all) { const q = e.parentElement.getBoundingClientRect(); let L = 0; for (const x of e.querySelectorAll('span, b, mark')) for (const c of x.getClientRects()) if (c.width && q.left - c.left > L) L = q.left - c.left;
    if (L <= 0.6) continue; const row = [];
    const w = document.createTreeWalker(e, 4); let n; while ((n = w.nextNode())) { const re = /[^ \\u00a0]+/g; let m; while ((m = re.exec(n.data))) { const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); const d = r.getBoundingClientRect().width, s = P.widthOf(m[0], n.parentElement.closest('b') ? 1 : 0) * parseFloat(getComputedStyle(n.parentElement).fontSize); if (Math.abs(d - s) > 0.4) { row.push([m[0], +(d - s).toFixed(2)]); } } }
    lines.push([+L.toFixed(1), e.innerText, row]); }
  return { em, font: cs?.fontFamily.slice(0, 60), kern: cs?.fontKerning, render: cs?.textRendering, feat: cs?.fontFeatureSettings, sp: cs?.wordSpacing, n: lines.length, lines: lines.sort((a, b) => b[0] - a[0]).slice(0, 14) }`;
export default (d) => [
  ['a book', async () => { const ms = await toBook(d); await nap(900); return ms; }],
  ['its words', async () => d.js(ASK(11))],
  ['further on', async () => d.js(ASK(60))],
];
