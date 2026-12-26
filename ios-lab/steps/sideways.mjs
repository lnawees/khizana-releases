// A page made bigger than the screen moved sideways by a finger, time after time (SET-7): it is moved each time.
import { nap } from '../tools/drive.mjs';
import { toBook } from './reader.mjs';

const X = 200, Y = 420, MAIN = '[data-keep=main]';
const AT = `const m = document.querySelector('${MAIN}'), p = document.elementFromPoint(${X}, 500)?.closest('.paper'); return { left: Math.round(m.scrollLeft), top: Math.round(m.scrollTop), wide: m.classList.contains('pzx'), w: [m.scrollWidth, m.clientWidth], ta: p && getComputedStyle(p).touchAction, bars: document.body.className.includes('mbars'), idx: (await import('/js/state.js')).S.reader.idx }`;
const size = (z) => `const Z = await import('/js/pagezoom.js'); Z.setPage(${z}); return 1`;
const drag = async (d) => { const a = await d.js(AT); await d.draw([[X, 500], [X + 90, 503, 250]], 100); await nap(900); const b = await d.js(AT); return [a.left, b.left, b.top - a.top, a.idx, b.idx, a.wide, a.ta, a.w.join('/'), a.bars ? 'bars' : '-', b.bars ? 'bars' : '-'].join(' '); };

export default (d) => [
  ['a book', async () => { const ms = await toBook(d); await d.js(size(1)); await nap(900); return ms; }],
  ...(process.env.TRY ? [['with this too', () => d.js(`const s = document.createElement('style'); s.textContent = ${JSON.stringify(process.env.TRY)}; document.head.append(s); return s.textContent`)]] : []),
  ['moved sideways, by two fingers first', async () => {
    const out = [];
    for (let i = 0; i < 4; i++) {
      const at = await d.js(AT);
      await d.pinch(X, Y, 70, 120, 700); await nap(500 + i * 400);
      const one = await drag(d), two = await drag(d);
      await d.js(size(1)); await nap(900);
      out.push(`${at.idx}: ${one} | ${two}`);
    }
    return out;
  }],
  ['moved sideways, by the buttons', async () => {
    const out = [];
    for (let i = 0; i < 3; i++) { await d.js(size(1.5)); await nap(1200); out.push(`${await drag(d)} | ${await drag(d)}`); await d.js(size(1)); await nap(900); }
    return out;
  }],
  ['smaller from bigger: the same page', async () => {
    const out = [];
    for (let i = 0; i < 3; i++) {
      const a = await d.js(AT);
      await d.js(size(1.6)); await nap(1300); const b = await d.js(AT);
      await d.pinch(X, Y, 130, 60, 600); await nap(1500); const c = await d.js(AT);
      await d.js(size(1)); await nap(1300); const e = await d.js(AT);
      out.push([a.idx, b.idx, c.idx, e.idx, '·', a.top, b.top, c.top, e.top].join(' '));
    }
    return out;
  }],
];
