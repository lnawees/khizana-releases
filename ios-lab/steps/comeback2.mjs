// NAV-2: a book left right after it was thrown and come back to, many times over: how far off, and since when. «rest»: when the walk thought it
// stood still; «left»: read in the very moment of leaving; «back»: after it; «on the way»: every change of what stands at the head, frame by frame.
// The program answers for left → back, a glide's last pixels for rest → left.
import { nap } from '../tools/drive.mjs';
import { finger } from './edge.mjs';
import { flowing, toBook } from './reader.mjs';

const N = +(process.env.COUNT || 10);
const READ = `const { S } = await import('/js/state.js'), R = await import('/js/reader.js'); const m = document.querySelector('[data-keep=main]');
  const spot = () => { const w = m && R.readSpot(m, true), p = R.mainPlace(), a = m?.querySelector('article[data-pidx="' + (w?.idx ?? S.reader?.idx) + '"]'), n = a?.nextElementSibling; return { page: w && +w.idx, o: w?.o, k: w?.k, y: w && +w.y.toFixed(1), idx: S.reader?.idx, into: p?.into == null ? null : +p.into.toFixed(1), words: p?.words && [p.words.page, p.words.k, p.words.o, +(p.words.y ?? 0).toFixed(1)], top: Math.round(m?.scrollTop), art: a && [a.classList.contains('raw') ? 'raw' : 'set', a.dataset.m, Math.round(a.getBoundingClientRect().height)], next: n && Math.round(n.getBoundingClientRect().top), bars: document.body.className.replace(/touchsel|paper-\\S+|android|ios|phone/g, '').trim() }; };`;
const FOLLOW = `window.kzWay = []; const t0 = performance.now(); let last = ''; const tick = () => { const m = document.querySelector('[data-keep=main]'), b = m?.getBoundingClientRect(), a = m && [...m.querySelectorAll('article[data-pidx]')].find((x) => x.getBoundingClientRect().bottom > b.top + 1), r = a?.getBoundingClientRect();
  const s = a ? [a.dataset.pidx, a.classList.contains('raw') ? 'raw' : 'set', Math.round(r.top - b.top), Math.round(r.height), Math.round(m.scrollTop)].join(' ') : 'no book'; if (s !== last) { last = s; window.kzWay.push(Math.round(performance.now() - t0) + ': ' + s); } if (performance.now() - t0 < 9000 && window.kzWay.length < 60) requestAnimationFrame(tick); }; requestAnimationFrame(tick);`;
export default (d) => {
  const read = () => d.js(`${READ} return S.view === 'reader' ? spot() : { view: S.view }`);
  const rest = async () => { let a = await read(), n = 0; for (let i = 0; i < 60; i++) { await nap(250); const b = await read(); n = JSON.stringify(a) === JSON.stringify(b) ? n + 1 : 0; if (n > 3) return b; a = b; } return a; };
  const flick = async (n = 3) => { const W = await d.js('return [innerWidth, innerHeight]'); for (let i = 0; i < n; i++) { await d.draw([[W[0] / 2, W[1] * 0.72], [W[0] / 2 + 4, W[1] * 0.3, 120]]); await nap(350); } return rest(); };
  const back = async () => { const W = await d.js('return [innerWidth, innerHeight]'); await d.draw(finger(W[0] - 2, W[0] - 260, W[1] * 0.5, W[1] * 0.52, 260), 0, 8); await nap(1300); return rest(); };
  return [
    ['a book', async () => { await toBook(d); await flowing(d); await d.js(`const { gotoPage } = await import('/js/reader.js'); await gotoPage(0, 12, true); return 1`); await nap(1800); return read(); }],
    ...[...Array(N)].map((_, i) => [`left and come back to, ${i + 1}`, async () => {
      const a = await flick(3);
      const left = await d.js(`${READ} const { actions } = await import('/js/actions.js'); const a = spot(); actions.downloads(document.createElement('b')); ${FOLLOW} return a`);
      await nap(1200); const b = await back(), way = await d.js('return window.kzWay');
      const t = [...['rest', 'left', 'back'].map((k, j) => `${k} ${JSON.stringify([a, left, b][j])}`), `on the way: ${way.slice(0, 24).join(' | ')}`].join('\n     ');
      if (b.page !== left.page || Math.abs((b.into ?? 0) - (left.into ?? 0)) > 1.5 || b.o !== left.o) throw new Error(t);
      return t;
    }]),
  ];
};
