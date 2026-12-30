// PERF-4: a node put on a page or taken from it costs WebKit more than a thousandth of a second while the styles have rules with `:has(…)`:
// which of them it is (each tried alone), on «كتبي» as covers: sixty books taken out and put back, one after the other
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
import { BOOKS, P } from './longs.mjs';
const TOOLS = `const bench = (n = 60) => { document.body.offsetHeight; const l = rows().slice(0, n), t = performance.now(); for (const e of l) { const p = e.parentNode, x = e.nextSibling; e.remove(); p.insertBefore(e, x); } const r = Math.round(performance.now() - t); document.body.offsetHeight; return r; };
  const all = window.__has ||= (() => { const out = []; for (const s of document.styleSheets) { const go = (l, up) => { [...l.cssRules].forEach((r) => { if (r.selectorText != null) { if (/:has\\(/.test(r.selectorText)) out.push([l, r.cssText, r.selectorText, up]); } else if (r.cssRules) go(r, up + ' ' + (r.conditionText || r.media?.mediaText || '')); }); }; try { go(s, ''); } catch { /* another's */ } } return out; })();
  const clear = () => { for (const l of new Set(all.map((x) => x[0]))) for (let i = l.cssRules.length - 1; i >= 0; i--) if (/:has\\(/.test(l.cssRules[i].selectorText || '')) l.deleteRule(i); };
  const put = (x) => x[0].insertRule(x[1], x[0].cssRules.length);`;
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); await nap(2500); return d.js('return [innerWidth, innerHeight, document.body.className]'); }],
  ['«كتبي» as covers', () => d.js(`${P} home({ ask: false }); await nap(700); for (let i = 0; i < 9 && S.books.length !== 1000; i++) { ${BOOKS} await nap(400); } S.libView = 'covers'; act('mybooks'); await nap(900); S.libMax = 72; render(); await nap(700); return rows().length;`, 60e3)],
  ['as it is', () => d.js(`${P} ${TOOLS} return [all.length + ' rules', bench(), bench(), bench()];`, 60e3)],
  ['none of them', () => d.js(`${P} ${TOOLS} clear(); await nap(200); return [bench(), bench(), bench()];`, 60e3)],
  ['each alone', () => d.js(`${P} ${TOOLS} const base = bench(), o = []; for (const x of all) { clear(); try { put(x); } catch (e) { o.push('?? ' + x[2].slice(0, 90)); continue; } await nap(30); const c = Math.min(bench(), bench()); if (c > base + 4) o.push(c + ' ' + (x[3] ? '@' + x[3].trim() + ' ' : '') + x[2].slice(0, 170)); } clear(); return ['none: ' + base, ...o.sort((a, b) => parseInt(b) - parseInt(a))].join(' ;; ');`, 90e3)],
  ['all again', () => d.js(`${P} ${TOOLS} clear(); for (const x of all) put(x); await nap(200); return [bench(), bench()];`, 60e3)],
];
