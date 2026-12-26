// PERF-4: what costs the two long frames when the home page (or «الكتب») is come to, in the real WebKit: the same with one thing
// changed at a time. PAGE = home | allbooks
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const DO = (code) => `const { S, home } = await import('/js/state.js'), app = await import('/js/app.js'), { render } = app, { actions } = await import('/js/actions.js'); const act = (n, d = {}) => { const b = document.createElement('b'); Object.assign(b.dataset, d); return actions[n](b, {}); };
  const nap = (ms) => new Promise((r) => setTimeout(r, ms)), now = () => performance.now();
  const gaps = (n) => new Promise((done) => { const o = []; let t = now(); const f = () => { const x = now(); o.push(Math.round(x - t)); t = x; if (o.length < n) requestAnimationFrame(f); else done(o); }; requestAnimationFrame(f); }); ${code}`;
const WAYS = {
  'as it is': '',
  'no pictures': 'img, image { visibility: hidden !important; }',
  'no svg': 'svg { visibility: hidden !important; }',
  'no text': 'body * { color: transparent !important; }',
  'no shadows': 'body * { box-shadow: none !important; text-shadow: none !important; }',
  'no filters': 'body * { filter: none !important; -webkit-backdrop-filter: none !important; }',
  'no background pictures': 'body * { background-image: none !important; }',
  'no round corners': 'body * { border-radius: 0 !important; }',
  'no masks nor cuts': 'body * { -webkit-mask: none !important; mask: none !important; clip-path: none !important; mix-blend-mode: normal !important; }',
  'nothing painted': '.main { visibility: hidden !important; } .main * { visibility: hidden !important; }',
  'only its first parts': '.main .hsec:nth-of-type(n+4) { display: none !important; }',
};
const ONLY = (process.env.WAYS || '').split('|').filter(Boolean), PAGE = process.env.PAGE || 'home';
const GO = PAGE === 'home' ? `home({ ask: false })` : `act('${PAGE}')`, AWAY = `act('news')`;
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); await d.turn('PORTRAIT'); await nap(1500); return d.js(DO(`S.dialog = null; S.menu = null; ${GO}; await nap(1500); const m = document.querySelector('.main'); return { all: m.querySelectorAll('*').length, img: m.querySelectorAll('img').length, svg: m.querySelectorAll('svg').length, svgparts: m.querySelectorAll('svg *').length, high: m.scrollHeight, parts: [...m.children].slice(0, 12).map((x) => x.className + ' ' + x.querySelectorAll('*').length) }`)); }],
  ...Object.entries(WAYS).filter(([n]) => !ONLY.length || ONLY.includes(n)).map(([n, css]) => [n, () => d.js(DO(`document.querySelector('#labcss')?.remove(); const st = document.createElement('style'); st.id = 'labcss'; st.textContent = ${JSON.stringify(css)}; document.head.append(st); const o = []; for (let i = 0; i < 2; i++) { ${AWAY}; await nap(900); const t = now(); ${GO}; const js = Math.round(now() - t), a = await gaps(9); await nap(500); o.push(js + ' | ' + a.join(' ')); } st.remove(); return o`))]),
].map(([n, f]) => [n, () => f(d)]);
