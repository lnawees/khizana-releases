// PERF-4: which pictures cost the home page's one frame: by their size, their smoothing, their shade. The slide is off.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const DO = (code) => `const { S, home } = await import('/js/state.js'), app = await import('/js/app.js'), { render } = app, { actions } = await import('/js/actions.js'); const act = (n, d = {}) => { const b = document.createElement('b'); Object.assign(b.dataset, d); return actions[n](b, {}); };
  const nap = (ms) => new Promise((r) => setTimeout(r, ms)), now = () => performance.now();
  const gaps = (n) => new Promise((done) => { const o = []; let t = now(); const f = () => { const x = now(); o.push(Math.round(x - t)); t = x; if (o.length < n) requestAnimationFrame(f); else done(o); }; requestAnimationFrame(f); }); ${code}`;
const STILL = '#app[data-enter] > main { animation: none !important; }';
const WAYS = {
  'no slide': '',
  'no img': 'main img { visibility: hidden !important; }',
  'no img from the net': 'main img[src^="http"] { visibility: hidden !important; }',
  'no words of the drawn covers': 'main .cvpic { visibility: hidden !important; }',
  'no drawn covers': 'main .cvb { visibility: hidden !important; } main .cvb * { visibility: hidden !important; }',
  'no cloth': 'main .cvb { background-image: none !important; }',
  'no ornaments': 'main .cvb > i { background-image: none !important; }',
  'no foil filters': 'main .cvb > i { filter: none !important; }',
  'no tools': 'main .hm-tools { visibility: hidden !important; } main .hm-tools * { visibility: hidden !important; }',
  'no continue card': 'main .hm-cont, main .hm-cont * { visibility: hidden !important; }',
  'low smoothing': 'main * { image-rendering: optimizeSpeed; }',
};
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); await d.turn('PORTRAIT'); await nap(1500); return d.js(DO(`S.dialog = null; S.menu = null; home({ ask: false }); await nap(1500); return innerWidth`)); }],
  ['its big pictures', () => d.js(`return [...document.querySelectorAll('main img')].filter((i) => i.naturalWidth * i.naturalHeight > 2e5).map((i) => { const r = i.getBoundingClientRect(); return [i.naturalWidth + 'x' + i.naturalHeight, Math.round(r.width) + 'x' + Math.round(r.height), i.closest('section, .hm-tile')?.className, i.src.slice(0, 70)].join(' '); })`)],
  ...Object.entries(WAYS).map(([n, css]) => [n, () => d.js(DO(`document.querySelector('#labcss')?.remove(); const st = document.createElement('style'); st.id = 'labcss'; st.textContent = ${JSON.stringify(STILL + ' ' + css)}; document.head.append(st); const o = []; for (let i = 0; i < 4; i++) { act('news'); await nap(500); const t = now(); home({ ask: false }); const js = Math.round(now() - t), a = await gaps(6); await nap(250); o.push(js + ' | ' + a.join(' ')); } st.remove(); return o`))]),
].map(([n, f]) => [n, () => f(d)]);
