// PERF-2: is the newest books' place («الكتب») as tall as they stood, after the app was closed? What is remembered, and what the page does with it.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const KEPT = `return [localStorage.getItem('khizana.kshelfTall'), localStorage.length, (await import('/js/state.js')).S.uiScale]`;
const OPEN = `const { actions } = await import('/js/actions.js'), out = [], t0 = performance.now(); let last = '';
  const see = () => { const k = document.querySelector('.kshelf'), m = document.querySelector('main [data-menu], main .libtools button'), s = JSON.stringify([k && (k.getAttribute('aria-label') ? 'books' : 'grey'), k?.offsetHeight, k?.style.minHeight, m && Math.round(m.getBoundingClientRect().top), localStorage.getItem('khizana.kshelfTall')]); if (s !== last) { last = s; out.push(Math.round(performance.now() - t0) + ' ms ' + s); } };
  actions.allbooks(document.createElement('b')); await new Promise((ok) => { const f = () => { see(); if (performance.now() - t0 < 4000) requestAnimationFrame(f); else ok(); }; requestAnimationFrame(f); }); return '\\n       ' + out.join('\\n       ');`;
export default (d) => [1, 2, 3].flatMap((n) => [
  [`started ${n}: what is remembered`, async () => { await d.open(); await d.place(); await past(d); await nap(1500); return d.js(KEPT); }],
  [`«الكتب» ${n}`, async () => d.js(OPEN, 25e3)],
  [`remembered now ${n}`, async () => { await nap(1500); return d.js(KEPT); }],
]);
