// What is as wide as the place says, once a page was made bigger by two fingers (SET-7).
import { nap } from '../tools/drive.mjs';
import { toBook } from './reader.mjs';

const LOOK = `const m = document.querySelector('[data-keep=main]'), out = [], fl = m.querySelector('.flow'), fr = fl && fl.getBoundingClientRect(), S = (await import('/js/state.js')).S, n = Math.round;
  const all = [...m.querySelectorAll('*')].map((e) => [e, e.getBoundingClientRect()]).filter(([e, r]) => r.width).sort((a, b) => a[1].left - b[1].left);
  for (const [e, r] of all.slice(0, 6)) out.push(e.tagName + '.' + String(e.className).slice(0, 30) + ' ' + n(r.left) + '..' + n(r.right) + ' «' + e.textContent.slice(0, 20) + '» ' + (e.closest('article') || { dataset: {} }).dataset.pidx + ' ' + getComputedStyle(e).position);
  const by = [...m.querySelectorAll('article *')].filter((e) => e.scrollWidth > e.clientWidth + 40 && e.clientWidth).slice(0, 5).map((e) => e.tagName + '.' + String(e.className).slice(0, 30) + ' ' + e.clientWidth + '/' + e.scrollWidth + ' ' + (e.closest('article') || { dataset: {} }).dataset.pidx);
  return { z: S.pageZoom, idx: S.reader.idx, w: [m.scrollWidth, m.clientWidth, n(m.scrollLeft)], cls: m.className, flow: fr && [n(fr.left), n(fr.right), fl.style.cssText, fl.offsetWidth, fl.scrollWidth], arts: [...m.querySelectorAll('article')].map((a) => a.dataset.pidx + (a.classList.contains('raw') ? 'r' : '') + ':' + a.offsetWidth + '/' + a.scrollWidth).join(' '), out, by, kids: [...m.children].map((e) => e.tagName + '.' + String(e.className).slice(0, 20) + ' ' + e.offsetWidth + '/' + e.scrollWidth).join(' ') };`;
export default (d) => [
  ['a book', async () => { await toBook(d, process.env.BOOK || ''); if (process.env.AT) { await d.js(`const R = await import('/js/reader.js'), { S } = await import('/js/state.js'); await R.gotoPage(S.reader.part, ${process.env.AT}); return 1`); await nap(1500); } await d.js(`const Z = await import('/js/pagezoom.js'); Z.setPage(1); return 1`); await nap(800); }],
  ['before', () => d.js(LOOK)],
  ['bigger', async () => { await d.pinch(200, 420, 70, 120, 700); const o = []; for (const t of [300, 900, 1500]) { await nap(t); o.push(await d.js(LOOK)); } return '\n  ' + o.map((x) => JSON.stringify(x)).join('\n  '); }],
  ['moved to its far side', async () => { for (let i = 0; i < 5; i++) { await d.draw([[80, 500], [340, 503, 250]], 100); await nap(500); } await nap(700); await d.shot('far'); return d.js(LOOK); }],
  ['the whole again, and bigger', async () => { await d.js(`const Z = await import('/js/pagezoom.js'); Z.setPage(1); return 1`); await nap(900); await d.pinch(200, 420, 70, 120, 700); await nap(900); return d.js(LOOK); }],
];
