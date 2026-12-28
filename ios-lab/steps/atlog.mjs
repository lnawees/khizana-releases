// Where a page asked for stands, drawing by drawing, till all rests (a long book, one page after another).
import { nap } from '../tools/drive.mjs';
import { toBook } from './reader.mjs';

const GO = (i) => `const R = await import('/js/reader.js'); const { S } = await import('/js/state.js'); const out = [], t0 = performance.now(); let was = '';
  const mv = (x) => Math.round(x);
  const p = R.gotoPage(S.reader.part, ${i});
  while (performance.now() - t0 < 2600) { const m = document.querySelector('[data-keep=main]'), a = m?.querySelector('article[data-pidx="${i}"]'), f = S.reader.flow, st = [...(m?.querySelectorAll('.stretch') || [])].map((x) => x.offsetHeight);
    const s = [a ? mv(a.getBoundingClientRect().top - m.getBoundingClientRect().top) : 'none', mv(m?.scrollTop), m?.scrollHeight, 'over ' + mv(f?.over ?? -1), 'el ' + st.join('/'), f?.from + '-' + f?.to, 'idx ' + S.reader.idx].join(' '); if (s !== was) { was = s; out.push(mv(performance.now() - t0) + ': ' + s); } await new Promise((r) => requestAnimationFrame(r)); }
  await p; return out;`;
const go = (d, i) => [`to ${i}`, async () => '\n  ' + (await d.js(GO(i), 20e3)).slice(0, 60).join('\n  ')];
export default (d) => [
  ['a book', () => toBook(d)],
  ...[150, 40, 6, 3, 12, 6, 0].map((i) => go(d, i)),
];
