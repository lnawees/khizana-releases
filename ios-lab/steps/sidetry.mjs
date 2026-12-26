// Why a page made bigger is not moved sideways on an iPhone: one thing changed at a time.
import { nap } from '../tools/drive.mjs';
import { toBook } from './reader.mjs';

const X = 200, MAIN = '[data-keep=main]';
const AT = `const m = document.querySelector('${MAIN}'); return [Math.round(m.scrollLeft), Math.round(m.scrollTop)]`;
const drag = async (d, y = 500) => { const a = await d.js(AT); await d.draw([[X, y], [X + 90, y + 3, 250]], 100); await nap(800); const b = await d.js(AT); await d.js(`document.querySelector('${MAIN}').scrollLeft = 0; return 1`); await nap(200); return `${b[0] - a[0]},${b[1] - a[1]}`; };
const css = (t) => `let s = document.getElementById('try'); if (!s) { s = document.createElement('style'); s.id = 'try'; document.head.append(s); } s.textContent = ${JSON.stringify(t)}; return 1`;
const size = (z) => `const Z = await import('/js/pagezoom.js'); Z.setPage(${z}); return 1`;

export default (d) => [
  ['a book', () => toBook(d)],
  ['what the finger lands on', async () => { await d.js(size(1.5)); await nap(1200); return d.js(`const o = []; for (let e = document.elementFromPoint(${X}, 500); e; e = e.parentElement) { const c = getComputedStyle(e); o.push([e.tagName, String(e.className).slice(0, 40), c.touchAction, c.overflowX + '/' + c.overflowY, c.position, c.willChange, c.transform.slice(0, 20), c.zoom].join(' ')); } return o;`); }],
  ['as it is', () => drag(d)],
  ['on another place', () => drag(d, 300)],
  ['auto on the page', async () => { await d.js(css(`.main .paper { touch-action: auto !important; }`)); await nap(500); return drag(d); }],
  ['auto on all', async () => { await d.js(css(`*, body { touch-action: auto !important; }`)); await nap(500); return drag(d); }],
  ['pan-x pan-y on all', async () => { await d.js(css(`*, body { touch-action: pan-x pan-y !important; }`)); await nap(500); return drag(d); }],
  ['as it was', async () => { await d.js(css('')); await nap(500); return drag(d); }],
  ['no letters told apart', async () => { await d.js(css(`body.ios .paper { -webkit-text-size-adjust: none !important; }`)); await nap(700); return drag(d); }],
  ['that, and the size again', async () => { await d.js(size(1)); await nap(1000); await d.js(size(1.5)); await nap(1200); return drag(d); }],
  ['with them, and the size again', async () => { await d.js(css('')); await nap(300); await d.js(size(1)); await nap(1000); await d.js(size(1.5)); await nap(1200); return drag(d); }],
  ['the class put again later', async () => { await d.js(`const m = document.querySelector('${MAIN}'); m.classList.remove('pzx'); await new Promise((r) => setTimeout(r, 300)); m.classList.add('pzx'); return 1`); await nap(500); return drag(d); }],
  ['a slow straight finger', async () => { const a = await d.js(AT); await d.draw([[300, 500], [160, 500, 600]], 200); await nap(800); const b = await d.js(AT); return [a, b]; }],
];
