// PERF-4: the home page and «الكتب» come to, with the short slide of the page or without it, painted once or twice.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const DO = (code) => `const { S, home } = await import('/js/state.js'), app = await import('/js/app.js'), { render } = app, { actions } = await import('/js/actions.js'); const act = (n, d = {}) => { const b = document.createElement('b'); Object.assign(b.dataset, d); return actions[n](b, {}); };
  const nap = (ms) => new Promise((r) => setTimeout(r, ms)), now = () => performance.now();
  const gaps = (n) => new Promise((done) => { const o = []; let t = now(); const f = () => { const x = now(); o.push(Math.round(x - t)); t = x; if (o.length < n) requestAnimationFrame(f); else done(o); }; requestAnimationFrame(f); }); ${code}`;
const STILL = '#app[data-enter] > main { animation: none !important; }';
const WAYS = {
  'as it is': '',
  'no slide': STILL,
  'a layer for good': 'main { will-change: opacity; }',
  'no slide, pictures not smoothed': STILL + ' main img { image-rendering: pixelated; }',
  'no slide, what is not seen is not painted': STILL + ' .hm-sec { content-visibility: auto; contain-intrinsic-size: auto 300px; }',
  'no slide, no shadows on covers': STILL + ' main .cover, main .cvb, main img { box-shadow: none !important; }',
  'no slide, no blending': STILL + ' main * { background-blend-mode: normal !important; mix-blend-mode: normal !important; }',
  'no slide, covers on layers of their own': STILL + ' main .cover, main .cvb { will-change: transform; }',
  'no slide, no pictures at all': STILL + ' main * { background-image: none !important; } main img { visibility: hidden !important; }',
};
const ONLY = (process.env.WAYS || '').split('|').filter(Boolean);
const PAGES = { home: `home({ ask: false })`, 'الكتب': `act('allbooks')` };
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); await d.turn('PORTRAIT'); await nap(1500); return d.js(DO(`S.dialog = null; S.menu = null; home({ ask: false }); await nap(1500); return innerWidth`)); }],
  ...Object.entries(PAGES).flatMap(([p, go]) => Object.entries(WAYS).filter(([n]) => !ONLY.length || ONLY.includes(n)).map(([n, css]) => [`${p}, ${n}`, () => d.js(DO(`document.querySelector('#labcss')?.remove(); const st = document.createElement('style'); st.id = 'labcss'; st.textContent = ${JSON.stringify(css)}; document.head.append(st); const o = []; for (let i = 0; i < 3; i++) { act('news'); await nap(700); const t = now(); ${go}; const js = Math.round(now() - t), a = await gaps(8); await nap(400); o.push(js + ' | ' + a.join(' ')); } st.remove(); return o`))])),
].map(([n, f]) => [n, () => f(d)]);
