// PERF-4: does a long list grow slower the longer it is? Each part put in alone: our own time, the layout's, the frames after it.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
import { BOOKS, NOTES, P } from './longs.mjs';

const grow = (open) => `${P} ${BOOKS} ${open} await nap(1500); const { nextRows } = await import('/js/library.js'), o = [], main = document.querySelector('main');
  for (;;) { const end = main.querySelector('[data-more]'); if (!end) break; const n = rows().length, t = performance.now(), m = nextRows(); if (!m) break; const t1 = performance.now(); end.insertAdjacentHTML('beforebegin', m.html); const t2 = performance.now(); const h = document.documentElement.scrollHeight, t3 = performance.now(); if (m.last) end.remove(); const g = await gaps(3); o.push([n, Math.round(t1 - t), Math.round(t2 - t1), Math.round(t3 - t2), Math.max(...g)]); await nap(60); if (rows().length > 960) break; }
  const by = (from, to) => { const l = o.filter((x) => x[0] >= from && x[0] < to), mid = (i) => { const s = l.map((x) => x[i]).sort((a, b) => a - b); return s[s.length >> 1]; }; return l.length ? 'words ' + mid(1) + ' put in ' + mid(2) + ' laid ' + mid(3) + ' frame ' + mid(4) : ''; };
  return { parts: o.length, first: by(0, 250), then: by(250, 500), later: by(500, 750), last: by(750, 1100) };`;
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); return d.js('return [innerWidth, innerHeight, document.body.className]'); }],
  ['covers', () => d.js(grow(`S.libView = 'covers'; act('mybooks'); scrollTo(0, 0);`))],
  ['list', () => d.js(grow(`S.libView = 'list'; act('mybooks'); scrollTo(0, 0);`))],
  ['notes', () => d.js(grow(NOTES))],
];
