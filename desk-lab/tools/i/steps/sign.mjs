// The sign on what was tapped (RDR-30), with every answer of the program made to come a second late, as on a slow device.
import { nap } from '../tools/drive.mjs';
import { past, toHome } from './look.mjs';
const SLOW = `const was = window.fetch; let n = 0; window.fetch = (u, o) => (/^ipc:|ipc\\.localhost/.test(String(u?.url || u)) && /api$/.test(String(u?.url || u)) ? (window.__ipc = (window.__ipc || 0) + 1, window.__late ? new Promise((r) => setTimeout(r, 1200)) : Promise.resolve()) : Promise.resolve()).then(() => was.call(window, u, o)); const ok = window.fetch !== was; (await import('/js/api.js')).api('books').catch(() => {});
  window.__c = []; const t = () => performance.now(); addEventListener('click', () => { window.__t = t(); }, true); let last = null;
  const look = () => { const e = document.querySelector('.coming'); if (e !== last) { __c.push([Math.round(t() - (window.__t || t())), e ? (e.dataset.act || e.className).slice(0, 40) + ' ' + getComputedStyle(e).opacity : 'gone']); last = e; } requestAnimationFrame(look); }; look(); await new Promise((r) => setTimeout(r, 400)); return [ok, window.__ipc || 0];`;
const one = (d, css, name, words = '') => async () => { await d.js('window.__c.length = 0; window.__late = true; return 1'); await d.tapOn(css, words); await nap(600); await d.shot(name); await nap(3500); await d.js('window.__late = false; return 1'); await nap(1500); return d.js(`return { sign: __c, ipc: window.__ipc, view: (await import('/js/state.js')).S.view }`); };
export default (d) => [
  ['the app', async () => { await d.open(); await d.place(); await past(d); await toHome(d); await nap(1500); return d.js(SLOW); }],
  ['«كتبي» or «الكتب», an answer that is late', one(d, '[data-act="allbooks"]', 'sign-books')],
  ['a cover, an answer that is late', one(d, '.ktile .kcv', 'sign-cover')],
  ['«تصفّح الكتاب», an answer that is late', one(d, '[data-act="onreadbook"]', 'sign-read')],
];
