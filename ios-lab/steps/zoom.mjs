// The book's page made bigger and smaller by two fingers (SET-7): it follows them, what is under them stays there, and it is
// laid out at that size once they lift; moved sideways when it is wider than the screen; words chosen in it.
import { nap } from '../tools/drive.mjs';
import { follow } from './look.mjs';
import { toBook } from './reader.mjs';
import { film } from './wins.mjs';

const X = 200, Y = 420, MAIN = '[data-keep=main]';
/** The words under the point, remembered: their page, their place in it. */
const MARK = `const c = document.caretRangeFromPoint(${X}, ${Y}), e = c?.startContainer.parentElement?.closest('[data-o]'); if (!e) return null;
  window.__held = { sel: '[data-pidx="' + e.closest('[data-pidx]').dataset.pidx + '"] [data-o="' + e.dataset.o + '"]', t: e.textContent }; return __held;`;
/** Where they stand now, and the page round them. */
const WHERE = `const { S } = await import('/js/state.js'), Z = await import('/js/pagezoom.js'); const h = window.__held, e = h && document.querySelector(h.sel), n = (x) => Math.round(x * 10) / 10;
  const r = e?.getBoundingClientRect(), p = e?.closest('.paper')?.getBoundingClientRect(), m = document.querySelector('${MAIN}');
  return { can: Z.pageCan, size: S.pageZoom, pz: document.documentElement.style.getPropertyValue('--pz'), words: r && [r.left, r.top, r.width, r.height].map(n), page: p && [p.left, p.width].map(n), wide: m.classList.contains('pzx'), left: n(m.scrollLeft), top: n(m.scrollTop), tr: document.querySelector('.flow')?.style.transform || '' , idx: S.reader?.idx };`;
/** What is drawn at every frame while the fingers move: the scale, and where the words held stand. */
const WATCH = `window.__z = []; const go = () => { const e = document.querySelector(__held?.sel || 'x'), f = document.querySelector('${MAIN} > .flow, ${MAIN} > .paper'); const r = e?.getBoundingClientRect();
  __z.push([Math.round(performance.now()), +(/scale\\(([\\d.]+)/.exec(f?.style.transform || '')?.[1] || 0), r ? Math.round(r.top) : null, r ? Math.round(r.left) : null]); if (__z.on !== 0) requestAnimationFrame(go); }; requestAnimationFrame(go); return 1`;
const SEEN = `__z.on = 0; const f = __z; let late = 0, worst = 0, jump = 0, before = 0; for (let i = 1; i < f.length; i++) { const dt = f[i][0] - f[i - 1][0]; if (dt > 34) late++; worst = Math.max(worst, dt); if (f[i][2] != null && f[i - 1][2] != null) jump = Math.max(jump, Math.abs(f[i][2] - f[i - 1][2])); if (f[i][1] && f[i - 1][1] && f[i][1] < f[i - 1][1] - 0.02) before++; }
  const s = f.filter((x, i) => i % Math.ceil(f.length / 14) === 0 || i === f.length - 1); return { frames: f.length, late, worst, jump, back: before, seen: s.map((x) => [x[0] - f[0][0], x[1], x[2], x[3]].join(' ')) };`;
const pinch = async (d, from, to, ms, rest = 1200) => { await d.js(MARK); const a = await d.js(WHERE); await d.js(WATCH); await d.pinch(X, Y, from, to, ms); await nap(rest); return { was: a.words, ...await d.js(SEEN), now: await d.js(WHERE) }; };

const WHOLE = `const Z = await import('/js/pagezoom.js'); Z.setPage(1); return 1`; // (a try before this one may have left it otherwise)

export default (d) => [
  ['a book', async () => { const ms = await toBook(d); await d.js(WHOLE); await nap(900); return ms; }],
  ['as it stands', async () => { await d.js(MARK); return d.js(WHERE); }],
  ['bigger by two fingers', () => film(d, 'zoom', () => pinch(d, 70, 120, 900))],
  ['bigger', async () => { await d.shot('bigger'); return d.js(WHERE); }],
  ['moved sideways', async () => { const a = await d.js(WHERE); await d.draw([[X, 500], [X + 90, 503, 250]], 100); await nap(900); const b = await d.js(WHERE); await d.shot('moved'); return [a.left, b.left, a.idx, b.idx]; }],
  ['down and up by flicks', async () => [await follow(d, async () => { for (let i = 0; i < 3; i++) { await d.draw([[X, 620], [X + 3, 260, 110]]); await nap(300); } }, { css: MAIN, rest: 3500 }), await follow(d, async () => { for (let i = 0; i < 2; i++) { await d.draw([[X, 260], [X + 3, 640, 110]]); await nap(300); } }, { css: MAIN, rest: 3500 })]],
  ['a word held in it', async () => {
    const p = await d.js(`for (const y of [330, 380, 430, 480, 280, 530, 230]) { const c = document.caretRangeFromPoint(${X}, y), e = c?.startContainer.parentElement?.closest('[data-o]'); const r = e?.getBoundingClientRect(); if (e && Math.abs(r.top + r.height / 2 - y) < 40) return { x: Math.min(innerWidth - 40, Math.max(40, r.left + r.width / 2)), y: r.top + r.height / 2, t: e.textContent }; } return null`);
    if (!p) throw new Error('no words there');
    await d.press(p.x, p.y, 900); await nap(900); await d.shot('chosen');
    return { held: p, sel: await d.js(`const s = getSelection(), n = Math.round, q = s.rangeCount ? s.getRangeAt(0).getBoundingClientRect() : null, b = document.querySelector('.selbar')?.getBoundingClientRect(); return { s: String(s), words: q && [q.left, q.top, q.width, q.height].map(n), bar: b && [b.left, b.top, b.width, b.height].map(n) }`) };
  }],
  ['let go', async () => { await d.tap(X, 560); await nap(700); return d.js(`return String(getSelection())`); }],
  ['smaller by two fingers', () => pinch(d, 130, 60, 700)],
  ['smaller', async () => { await d.shot('smaller'); return d.js(WHERE); }],
  ['back to the whole', async () => { await d.js(WHOLE); await nap(700); return d.js(WHERE); }],
];
