// PERF-4: what is drawn in «الكتب» and which part of it costs its frames. The slide is off.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const DO = (code) => `const { S, home } = await import('/js/state.js'), app = await import('/js/app.js'), { render } = app, { actions } = await import('/js/actions.js'); const act = (n, d = {}) => { const b = document.createElement('b'); Object.assign(b.dataset, d); return actions[n](b, {}); };
  const nap = (ms) => new Promise((r) => setTimeout(r, ms)), now = () => performance.now();
  const gaps = (n) => new Promise((done) => { const o = []; let t = now(); const f = () => { const x = now(); o.push(Math.round(x - t)); t = x; if (o.length < n) requestAnimationFrame(f); else done(o); }; requestAnimationFrame(f); }); ${code}`;
const STILL = '#app[data-enter] > main { animation: none !important; }';
const PAGE = process.env.PAGE || 'allbooks', GO = PAGE === 'home' ? 'home({ ask: false })' : `act('${PAGE}')`;
const WAYS = {
  'no slide': '',
  'no img': 'main img { visibility: hidden !important; }',
  'no words of the drawn covers': 'main .cvpic { visibility: hidden !important; }',
  'no drawn covers': 'main .cvb { visibility: hidden !important; } main .cvb * { visibility: hidden !important; }',
  'no canvas': 'main canvas { visibility: hidden !important; }',
  'no text': 'main * { color: transparent !important; }',
  'nothing painted': 'main, main * { visibility: hidden !important; }',
};
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); await d.turn('PORTRAIT'); await nap(1500); return d.js(DO(`S.dialog = null; S.menu = null; ${GO}; await nap(2500); const c = {}; for (const e of document.querySelectorAll('main *')) { const k = e.tagName.toLowerCase() + '.' + String(e.className?.baseVal ?? e.className).split(' ')[0]; c[k] = (c[k] || 0) + 1; } return Object.fromEntries(Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, 26))`)); }],
  ['what changes after it is there', () => d.js(DO(`act('news'); await nap(700); const l = [], t = now(); const mo = new MutationObserver((r) => { const o = {}; for (const m of r) { const k = m.type + ' ' + (m.target.className?.toString?.() || m.target.tagName).slice(0, 26) + ' ' + (m.attributeName || '') + ' +' + [...m.addedNodes].reduce((n, x) => n + 1 + (x.querySelectorAll ? x.querySelectorAll('*').length : 0), 0); o[k] = (o[k] || 0) + 1; } l.push(Math.round(now() - t) + ' ' + JSON.stringify(o).slice(0, 420)); }); mo.observe(document, { childList: true, subtree: true, attributes: true }); ${GO}; await nap(1500); mo.disconnect(); return l`))],
  ...Object.entries(WAYS).map(([n, css]) => [n, () => d.js(DO(`document.querySelector('#labcss')?.remove(); const st = document.createElement('style'); st.id = 'labcss'; st.textContent = ${JSON.stringify(STILL + ' ' + css)}; document.head.append(st); const o = []; for (let i = 0; i < 4; i++) { act('news'); await nap(500); const t = now(); ${GO}; const js = Math.round(now() - t), a = await gaps(7); await nap(250); o.push(js + ' | ' + a.join(' ')); } st.remove(); return o`))]),
].map(([n, f]) => [n, () => f(d)]);
