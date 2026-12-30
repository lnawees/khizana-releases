// PERF-4: which part of «الكتب» costs its first frames, in the real WebKit: the same page with one thing changed at a time
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const DO = (code) => `const { S, home } = await import('/js/state.js'), app = await import('/js/app.js'), { render } = app, { actions } = await import('/js/actions.js'); const act = (n, d = {}) => { const b = document.createElement('b'); Object.assign(b.dataset, d); return actions[n](b, {}); };
  const nap = (ms) => new Promise((r) => setTimeout(r, ms)), now = () => performance.now();
  const gaps = (n) => new Promise((done) => { const o = []; let t = now(); const f = () => { const x = now(); o.push(Math.round(x - t)); t = x; if (o.length < n) requestAnimationFrame(f); else done(o); }; requestAnimationFrame(f); }); ${code}`;
// [css, how far beyond the window a cover is made ready (0: as it is)]
const WAYS = {
  'as it is': ['', 0],
  'covers near: 300 px': ['', 300],
  'covers near: 0': ['', 1],
  'no covers': ['.kvb > * { display: none !important; }', 0],
  'no words under them': ['.kname { display: none !important; }', 0],
  'no words nor covers': ['.kname, .kvb > * { display: none !important; }', 0],
  'words not cut (no line-clamp)': ['.kname .t, .kname .a { display: block !important; -webkit-line-clamp: none !important; }', 0],
  'words in the system letters': ['.kname * { font-family: -apple-system !important; }', 0],
  '24 tiles': ['.kgrid > :nth-child(n+25) { display: none !important; }', 0],
  '48 tiles': ['.kgrid > :nth-child(n+49) { display: none !important; }', 0],
  'tiles far away not laid out': ['.ktile { content-visibility: auto; contain-intrinsic-size: auto 330px; }', 0],
  'each tile by itself (contain)': ['.ktile { contain: layout style paint; }', 0],
  'nothing over the covers': ['main > :not(:has(.kgrid)):not(.kgrid) { display: none !important; }', 0],
  'as it is, again': ['', 0],
};
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); await d.turn('PORTRAIT'); await nap(1500); return d.js(DO(`S.dialog = null; S.menu = null; act('allbooks'); await nap(3500); const c = {}; for (const e of document.querySelectorAll('main *')) { const k = e.tagName.toLowerCase() + '.' + String(e.className?.baseVal ?? e.className).split(' ')[0]; c[k] = (c[k] || 0) + 1; } return Object.fromEntries(Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, 30))`)); }],
  ...Object.entries(WAYS).map(([n, [css, near]]) => [n, () => d.js(DO(`document.querySelector('#labcss')?.remove(); const st = document.createElement('style'); st.id = 'labcss'; st.textContent = ${JSON.stringify(css)}; document.head.append(st); const IO = window.labIO ||= window.IntersectionObserver; window.IntersectionObserver = ${near} ? class extends IO { constructor(f, o) { super(f, { ...o, rootMargin: '${near === 1 ? 0 : near}px 0px' }); } } : IO; const o = []; for (let i = 0; i < 4; i++) { act('news'); await nap(500); const t = now(); act('allbooks'); const js = Math.round(now() - t), a = await gaps(9); await nap(500); o.push(js + ' | ' + a.join(' ') + ' (' + document.querySelectorAll('.kvb > *').length + ' covers)'); } st.remove(); window.IntersectionObserver = IO; return o`))]),
].map(([n, f]) => [n, () => f(d)]);
