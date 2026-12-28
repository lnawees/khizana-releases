// What the page is told, one by one: a press of «⋯» and of «بحث» with words chosen, and a word held and drawn on without letting go.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
import { TEXT, WORD, book, film, hold, letGo, sel } from './sel.mjs';
const LOG = `const L = window.__l = [], t0 = performance.now(), say = (x) => L.push(Math.round(performance.now() - t0) + ' ' + x); if (!window.__lEar) { window.__lEar = 1; for (const k of ['touchstart', 'touchmove', 'touchend', 'touchcancel', 'pointerdown', 'mousedown', 'click', 'contextmenu', 'selectionchange', 'scroll']) window.addEventListener(k, (ev) => window.__say?.(k === 'selectionchange' ? k + ' ' + String(getSelection()).length : k === 'scroll' ? k + ' ' + Math.round(scrollY) : k === 'touchmove' ? k + ' ' + Math.round(ev.touches[0].clientX) + ',' + Math.round(ev.touches[0].clientY) : k), true); new MutationObserver(() => { const b = document.querySelector('.selbar')?.dataset.step || '-'; if (b !== window.__b) { window.__b = b; window.__say?.('bar ' + b); } }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-step'] }); } window.__say = say; return 1`;
const told = (d) => d.js(`window.__say = null; const o = []; for (const x of __l) { const k = x.split(' ')[1]; if (['touchmove', 'scroll'].includes(k) && o.at(-1)?.split(' ')[1] === k && o.at(-2)?.split(' ')[1] === k) o[o.length - 1] = x; else o.push(x); } return o`);
const step = (v) => async () => { const h = await hold(d_, TEXT, .5, .45); await d_.js(LOG); const p = await d_.js(`const r = document.querySelector('.selbar [data-v="${v}"]').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]`); await d_.tap(...p); await nap(1500); await d_.shot('step-' + v); return { h: h.s, log: await told(d_), a: await sel(d_) }; };
let d_;
const on = (d, held, ms, dx = -80, dy = 90, name = '') => async () => { await letGo(d); await nap(900); const p = await d.js(WORD(TEXT, .6, .4)); await d.js(LOG); const go = () => d.draw([[p.x, p.y], [p.x + dx, p.y + dy, ms]], 200, held); name ? await film(d, name, go) : await go(); await nap(900); return { word: p.t, at: [p.x, p.y].map(Math.round), log: await told(d), a: await sel(d) }; };
export default (d) => { d_ = d; return [
  ['the book', async () => { await d.open(); await d.place(); await past(d); await book(d, true, 6); return 1; }],
  ['«⋯»', step('more')], ['«بحث»', step('find')],
  ['held 620, drawn', on(d, 620, 900)], ['held 800, drawn', on(d, 800, 900, -80, 90, 'probe-on')], ['held 800, drawn quickly', on(d, 800, 250)], ['held 1200, drawn', on(d, 1200, 900)],
]; };
