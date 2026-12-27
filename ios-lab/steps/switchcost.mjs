// PERF-2, PERF-4: «كتبي» changed from covers to a list (and back) far down a thousand books in the real WebKit: what holds the drawing
// (every call into the browser timed: `performance.now()` there goes by whole thousandths, right on average over many calls)
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
import { BOOKS, P } from './longs.mjs';
const TIMED = `const T = {}, back = []; const wrap = (o, k, n) => { const d = Object.getOwnPropertyDescriptor(o, k); if (!d) return; const time = (f) => function (...a) { const t = performance.now(); try { return f.apply(this, a); } finally { const x = T[n] ||= [0, 0]; x[0]++; x[1] += performance.now() - t; } };
  const e = { ...d }; if (d.value) e.value = time(d.value); if (d.get) e.get = time(d.get); if (d.set) e.set = time(d.set); Object.defineProperty(o, k, e); back.push(() => Object.defineProperty(o, k, d)); };
  const E = Element.prototype, N = Node.prototype, H = HTMLElement.prototype;
  for (const [o, k] of [[E, 'remove'], [CharacterData.prototype, 'remove'], [N, 'insertBefore'], [E, 'replaceWith'], [E, 'setAttributeNS'], [E, 'setAttribute'], [E, 'removeAttributeNS'], [E, 'innerHTML'], [E, 'insertAdjacentHTML'], [E, 'getBoundingClientRect'], [E, 'querySelectorAll'], [E, 'querySelector'], [E, 'isEqualNode'], [N, 'isEqualNode'], [E, 'scrollTop'], [E, 'scrollHeight'], [E, 'clientHeight'], [E, 'clientWidth'], [H, 'offsetHeight'], [H, 'offsetWidth'], [H, 'offsetTop'], [CharacterData.prototype, 'data'], [window, 'scrollTo'], [window, 'getComputedStyle'], [window, 'scrollY'], [window, 'innerHeight'], [window, 'matchMedia']]) wrap(o, k, k);`;
const change = (from, to, css, many = 312) => `${P} document.querySelector('#labcss')?.remove(); const st = document.createElement('style'); st.id = 'labcss'; st.textContent = ${JSON.stringify(css)}; document.head.append(st);
  home({ ask: false }); await nap(700); for (let i = 0; i < 9 && S.books.length !== 1000; i++) { ${BOOKS} await nap(400); } S.libView = '${from}'; act('mybooks'); await nap(700); S.libMax = ${many}; render(); await nap(1000); scrollTo(0, 1e6); await nap(900);
  const n = rows().length, y = Math.round(scrollY); ${TIMED} const t = performance.now(); S.libView = '${to}'; act('mybooks'); const j = Math.round(performance.now() - t); back.forEach((f) => f()); const g = await gaps(6);
  return ['${from} ' + n + ' at ' + y + ' → ${to} ' + rows().length, 'js ' + j, g.join(' '), Object.entries(T).filter(([, x]) => x[1] >= 1).sort((a, b) => b[1][1] - a[1][1]).slice(0, 9).map(([k, x]) => k + ' ' + Math.round(x[1]) + ' in ' + x[0]).join(', ')].join('   ');`;
const NOHAS = `for (const s of document.styleSheets) { const go = (l) => { for (let i = l.cssRules.length - 1; i >= 0; i--) { const r = l.cssRules[i]; if (r.cssRules?.length && !r.selectorText) go(r); else if (/:has\\(/.test(r.selectorText || '')) l.deleteRule(i); } }; try { go(s); } catch { /* another's */ } }`;
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); await nap(2500); return d.js('return [innerWidth, innerHeight, document.body.className]'); }],
  ['covers → list', () => d.js(change('covers', 'list', ''), 60e3)],
  ['list → covers', () => d.js(change('list', 'covers', ''), 60e3)],
  ['covers → list, again', () => d.js(change('covers', 'list', ''), 60e3)],
  ['covers → list, 72 rows', () => d.js(change('covers', 'list', '', 72), 60e3)],
  ['covers → list, nothing painted', () => d.js(change('covers', 'list', 'main, main * { visibility: hidden !important; }'), 60e3)],
  ['covers → list, no rule with :has', () => d.js(NOHAS + change('covers', 'list', ''), 60e3)],
  ['list → covers, no rule with :has', () => d.js(change('list', 'covers', ''), 60e3)],
];
