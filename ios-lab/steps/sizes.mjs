// The page at every size (SET-7): its place is never wider than the page itself, and its lines stay inside it.
import { nap } from '../tools/drive.mjs';
import { toBook } from './reader.mjs';

const AT = `const m = document.querySelector('[data-keep=main]'), f = m.querySelector(':scope > .flow, :scope > .paper').getBoundingClientRect(), n = Math.round, S = (await import('/js/state.js')).S;
  let by = 0, who = ''; for (const a of m.querySelectorAll('.paper')) { const r = a.getBoundingClientRect(); for (const e of a.querySelectorAll('*')) { const q = e.getBoundingClientRect(); if (!q.width || getComputedStyle(e).visibility === 'hidden') continue; const v = Math.max(r.left - q.left, q.right - r.right); if (v > by + 0.5) { by = v; who = a.dataset.pidx + (a.classList.contains('raw') ? 'r ' : ' ') + e.tagName + '.' + String(e.className).slice(0, 24) + ' «' + e.textContent.slice(0, 24) + '»'; } } }
  return [S.pageZoom, m.scrollWidth, n(f.width), m.clientWidth, S.reader.idx, by > 1 ? n(by) + ' ' + who : ''].join(' ');`;
export default (d) => [
  ['a book', async () => { await toBook(d, process.env.BOOK || ''); if (process.env.AT) { await d.js(`const R = await import('/js/reader.js'), { S } = await import('/js/state.js'); await R.gotoPage(S.reader.part, ${process.env.AT}); return 1`); await nap(1200); } }],
  ['sizes', async () => { const o = []; for (const z of [1, 1.1, 1.2, 1.3, 1.34, 1.4, 1.5, 1.6, 1.8, 2, 1.7, 1.34, 1, 0.8, 0.5, 1]) { await d.js(`(await import('/js/pagezoom.js')).setPage(${z}); return 1`); await nap(120); const a = await d.js(AT); await nap(700); const b = await d.js(AT); o.push(a === b ? a : `${a}  then ${b}`); } return '\n  ' + o.join('\n  '); }],
  ['by two fingers, less and more', async () => { const o = []; for (const to of [80, 88, 94, 100, 110, 130]) { await d.pinch(200, 420, 70, to, 500); await nap(250); const a = await d.js(AT); await nap(900); const b = await d.js(AT); o.push(a === b ? a : `${a}  then ${b}`); await d.js(`(await import('/js/pagezoom.js')).setPage(1); return 1`); await nap(600); } return '\n  ' + o.join('\n  '); }],
];
