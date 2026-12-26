// RDR-34: every stretched letter on the page: do the letters at its two sides join it?  And the same tried in other ways of writing it.
import { nap } from '../tools/drive.mjs';
import { toBook } from './reader.mjs';

const EACH = `const P = await import('/js/printset.js'), T = P.widthOf('ـ'), bad = [], by = {}; let n = 0;
  const near = (x, a, b) => (Math.abs(a - b) < 0.02 ? '=' : Math.abs(x - a) < Math.abs(x - b) ? 'apart' : 'joined');
  for (const k of document.querySelectorAll('.pl .ks')) { const pl = k.closest('.pl'); if (!pl.getClientRects().length) continue; const em = parseFloat(getComputedStyle(k.parentElement).fontSize), w = document.createTreeWalker(pl, 5); let prev = null, next = null, seen = false, x;
    while ((x = w.nextNode())) { if (x === k) { seen = true; continue; } if (x.nodeType !== 3 || !x.data || x.parentElement.closest('.ns')) continue; if (!seen) prev = x; else { next = x; break; } }
    if (!prev || !next) continue; n++;
    const r = document.createRange(), a = /[^ ]*$/.exec(prev.data), b = /^[^ ]*/.exec(next.data); r.setStart(prev, a.index); r.setEnd(prev, prev.data.length); const da = r.getBoundingClientRect().width / em; r.setStart(next, 0); r.setEnd(next, b[0].length); const db = r.getBoundingClientRect().width / em;
    const A = near(da, P.widthOf(a[0]), P.widthOf(a[0] + 'ـ') - T), B = near(db, P.widthOf(b[0]), P.widthOf('ـ' + b[0]) - T), way = (prev.parentElement === k.parentElement ? 'in' : 'after') + (next.nextSibling || next.data.length > b[0].length ? '' : ' short') + (a.index ? '' : ' whole');
    const key = way + ' ' + A + '/' + B; by[key] = (by[key] || 0) + 1; if (A === 'apart' || B === 'apart') bad.push([a[0], k.dataset.k.length, b[0], A, B, way, prev.data.slice(-24), next.data.slice(0, 18), k.parentElement.outerHTML.length]); }
  return { n, by, bad: bad.slice(0, 40) }`;
const WAYS = `const P = await import('/js/printset.js'), T = P.widthOf('ـ'), out = {}, e = document.createElement('div'); e.style.cssText = 'position:fixed;top:0;left:0;width:760px;visibility:hidden;white-space:pre;direction:rtl;font:400 22px "Khizana Print", Amiri, serif;font-kerning:none;text-rendering:geometricPrecision'; e.className = 'print'; document.documentElement.append(e);
  const KS = '<i class="ks" data-k="ـ"></i>', pairs = [['ال', 'ذُّنُوبَ'], ['ال', 'دُّعاءَ.'], ['ال', 'ذنوب'], ['وَجَلِي', 'لِ'], ['جلي', 'ل'], ['مُدَّتُ', 'هُ،'], ['فِيه', 'ا،'], ['علي', 'ه']];
  const ways = { 'in': (a, b) => '<span>قال ' + a + KS + '<span>' + b + ' ثم</span></span>', 'after': (a, b) => '<span><span>قال ' + a + '</span>' + KS + '<span>' + b + ' ثم</span></span>', 'across': (a, b) => '<span>ما ا' + KS + '<span>لك قال ' + a + '</span>' + KS + '<span>' + b + ' ثم</span></span>', 'with sup': (a, b) => '<span>قال ' + a + KS + '<span>' + b + '</span></span><sup style="font-size:.6em">(٣)</sup><span> ثم</span>', 'bare': (a, b) => 'قال ' + a + KS + b + ' ثم' };
  for (const [name, f] of Object.entries(ways)) for (const [a, b] of pairs) { e.innerHTML = f(a, b); const all = document.createRange(); all.selectNodeContents(e); const k = [...e.querySelectorAll('.ks')].at(-1); const w = document.createTreeWalker(e, 5); let prev = null, seen = false, x; while ((x = w.nextNode())) { if (x === k) break; if (x.nodeType === 3) prev = x; } const r = document.createRange(); r.setStart(prev, prev.data.length - a.length); r.setEnd(prev, prev.data.length); const d = r.getBoundingClientRect().width / 22, one = P.widthOf(a), two = P.widthOf(a + 'ـ') - T; (out[name] ||= {})[a + '|' + b] = Math.abs(one - two) < 0.02 ? '=' : Math.abs(d - one) < Math.abs(d - two) ? 'APART' : 'ok'; }
  e.remove(); return out`;
export default (d) => [
  ['a prayer', async () => { await toBook(d).catch(() => {}); await d.js(`const m = await import('/js/adiya.js'); m.openAdiyaText('m126.4'); return 1`); await d.until(`return document.querySelectorAll('.adprint .adp').length > 3`, 40e3); await nap(2500); return d.js(EACH); }],
  ['written in other ways', async () => d.js(WAYS)],
  ['a book', async () => { await toBook(d); await nap(900); const out = []; for (const i of [11, 60, 100, 150, 200]) out.push(await d.js(`const { gotoPage } = await import('/js/reader.js'), { S } = await import('/js/state.js'); await gotoPage(S.reader.part, ${i}, true); await new Promise((f) => setTimeout(f, 1500)); ${EACH}`)); return out; }],
];
