// PERF-4: the pictures of the home page and of «الكتب»: read again each time the page is come to, or kept. PAGE = home | allbooks
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const DO = (code) => `const { S, home } = await import('/js/state.js'), app = await import('/js/app.js'), { render } = app, { actions } = await import('/js/actions.js'); const act = (n, d = {}) => { const b = document.createElement('b'); Object.assign(b.dataset, d); return actions[n](b, {}); };
  const nap = (ms) => new Promise((r) => setTimeout(r, ms)), now = () => performance.now();
  const gaps = (n) => new Promise((done) => { const o = []; let t = now(); const f = () => { const x = now(); o.push(Math.round(x - t)); t = x; if (o.length < n) requestAnimationFrame(f); else done(o); }; requestAnimationFrame(f); }); ${code}`;
const PAGE = process.env.PAGE || 'home', GO = PAGE === 'home' ? `home({ ask: false })` : `act('${PAGE}')`, AWAY = `act('news')`;
const TIMES = (css = '') => `document.querySelector('#labcss')?.remove(); const st = document.createElement('style'); st.id = 'labcss'; st.textContent = ${JSON.stringify(css)}; document.head.append(st); const o = []; for (let i = 0; i < 3; i++) { ${AWAY}; await nap(700); const t = now(); ${GO}; const js = Math.round(now() - t), a = await gaps(9); await nap(400); o.push(js + ' | ' + a.join(' ')); } st.remove(); return o`;
const WHAT = `const c = {}; for (const i of document.querySelectorAll('main img')) { const r = i.getBoundingClientRect(), k = [i.naturalWidth + 'x' + i.naturalHeight, r.top < innerHeight && r.right > 0 && r.left < innerWidth ? 'seen' : r.top < 2 * innerHeight ? 'near' : 'far', i.src.split(':')[0], i.decoding].join(' '); c[k] = (c[k] || 0) + 1; } const g = {}; for (const e of document.querySelectorAll('main *')) { const b = getComputedStyle(e).backgroundImage; if (b.includes('url(')) { const k = b.match(/[^/"]+(?="?\\))/)[0].slice(0, 30); g[k] = (g[k] || 0) + 1; } }`;
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); await d.turn('PORTRAIT'); await nap(1500); return d.js(DO(`S.dialog = null; S.menu = null; ${GO}; await nap(1500); ${WHAT} return { c, g, high: document.documentElement.scrollHeight }`)); }],
  ['as it is', () => d.js(DO(TIMES()))],
  ['no background pictures nor pictures', () => d.js(DO(TIMES('main * { background-image: none !important; } main img { visibility: hidden !important; }')))],
  ['its pictures kept', () => d.js(DO(`window.__kept = [...document.querySelectorAll('main img')].map((i) => { const k = new Image(); k.decoding = 'sync'; k.src = i.src; return k; }); await Promise.all(window.__kept.map((k) => k.decode().catch(() => 0))); await nap(300); ${TIMES()}`))],
  ['its very elements kept', () => d.js(DO(`window.__kept = [...document.querySelectorAll('main')].map((m) => m.cloneNode(true)); const h = document.createElement('div'); h.id = 'labkept'; h.style.cssText = 'position:fixed;left:-3000px;top:0;width:820px;height:10px;overflow:hidden;opacity:.01;pointer-events:none'; h.append(...window.__kept); document.body.append(h); await nap(600); ${TIMES()}`))],
  ['those away again', () => d.js(`document.querySelector('#labkept')?.remove(); window.__kept = null; return 1`)],
  ['read at leisure (async)', () => d.js(DO(`const seen = new MutationObserver((l) => { for (const m of l) for (const n of m.addedNodes) if (n.querySelectorAll) for (const i of n.matches('img') ? [n] : n.querySelectorAll('img')) i.decoding = 'async'; }); seen.observe(document.body, { childList: true, subtree: true }); const out = await (async () => { ${TIMES()} })(); seen.disconnect(); return out`))],
].map(([n, f]) => [n, () => f(d)]);
