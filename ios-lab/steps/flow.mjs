// A long book read by scrolling: page by page what is read goes on evenly, however fast it is flicked: nothing jumps, no
// place without words, and at rest the stretches over and under the pages drawn are as they should be (ios.js).
import { nap } from '../tools/drive.mjs';
import { toBook } from './reader.mjs';

const EYE = `const { S } = await import('/js/state.js'); const m = document.querySelector('[data-keep=main]'), top = m.getBoundingClientRect().top, H = m.clientHeight;
  const F = window.__fl = { on: true, a: [] }; let last = null;
  const arts = () => [...m.querySelectorAll('article[data-pidx]')];
  const s = () => {
    const A = arts().map((el) => [el, el.getBoundingClientRect()]), f = S.reader.flow;
    const see = A.filter(([, r]) => r.bottom > top && r.top < top + H), mid = A.some(([, r]) => r.top <= top + H / 2 + 20 && r.bottom >= top + H / 2 - 20);
    let by = null; if (last?.el.isConnected) by = Math.round((last.el.getBoundingClientRect().top - last.y) * 10) / 10;
    F.a.push([Math.round(performance.now()), Math.round(m.scrollTop), by, see[0]?.[0].dataset.pidx ?? null, see[0] ? Math.round(see[0][1].top - top) : null, mid ? 0 : 1, A.length, f.from, f.to, Math.round(f.over ?? -1), Math.round(f.under ?? -1)]);
    const e = see[0]?.[0] || A[0]?.[0]; last = e ? { el: e, y: e.getBoundingClientRect().top } : null;
    if (F.on) requestAnimationFrame(s);
  }; s(); return 1`;
const STATE = `const { S } = await import('/js/state.js'); const f = S.reader.flow, m = document.querySelector('[data-keep=main]'); return { idx: S.reader.idx, from: f.from, to: f.to, of: S.reader.detail.parts[f.part].pages, over: Math.round(f.over ?? -1), under: Math.round(f.under ?? -1), tall: Math.round(f.tall || 0), top: Math.round(m.scrollTop), high: m.scrollHeight }`;
async function story(d, move, rest = 2600) {
  await d.js(EYE);
  await move();
  await nap(rest);
  const a = await d.js('__fl.on = false; return __fl.a');
  const by = a.map((x) => x[2] ?? 0), way = Math.sign(by.reduce((x, y) => x + y, 0)) || 1;
  const odd = [], waits = [];
  for (let i = 1; i < a.length; i++) {
    const b = by[i], near = [by[i - 2], by[i - 1], by[i + 1], by[i + 2]].map((x) => Math.abs(x || 0));
    if (b * way < -4 || Math.abs(b) > 60 + 3 * Math.max(...near)) odd.push([a[i][0] - a[0][0], b, a[i][3], a[i][7], a[i][8], a[i][9]]);
    if (a[i][0] - a[i - 1][0] > 70) waits.push([a[i][0] - a[0][0], a[i][0] - a[i - 1][0]]);
  }
  let blank = 0, most = 0, run = 0; for (let i = 1; i < a.length; i++) { const ms = a[i][0] - a[i - 1][0]; if (a[i][5]) { blank += ms; run += ms; most = Math.max(most, run); } else run = 0; }
  return { frames: a.length, moved: Math.round(by.reduce((x, y) => x + y, 0)), pages: [a[0][3], a.at(-1)[3]], drawn: Math.max(...a.map((x) => x[6])), blank, blankMost: most, wall: a.filter((x) => x[1] <= 0).length, fast: Math.max(...by.map(Math.abs)), odd: odd.slice(0, 8), odds: odd.length, waits: waits.length, longest: Math.max(0, ...waits.map((w) => w[1])) };
}
const flicks = (d, n, up, gap = 220) => async () => { const [w, h] = await d.js('return [innerWidth, innerHeight]'); for (let i = 0; i < n; i++) { await d.draw(up ? [[w / 2, h * 0.28], [w / 2 + 5, h * 0.86, 80]] : [[w / 2, h * 0.84], [w / 2 + 5, h * 0.26, 80]], 0, 8); await nap(gap); } };
const at = (idx) => `const R = await import('/js/reader.js'); const { S } = await import('/js/state.js'); await R.gotoPage(S.reader.part, ${idx}); return 1`;
export default (d) => [
  ['a book', () => toBook(d)],
  ['at page 150', async () => { await d.js(at(150)); await nap(1500); return d.js(STATE); }],
  ['twelve flicks down', () => story(d, flicks(d, 12, false))],
  ['at rest', () => d.js(STATE)],
  ['twelve flicks up', () => story(d, flicks(d, 12, true))],
  ['at rest again', () => d.js(STATE)],
  ['to and fro', () => story(d, async () => { for (let i = 0; i < 3; i++) { await flicks(d, 2, true, 160)(); await flicks(d, 2, false, 160)(); } })],
  ['a slow finger, up and down', () => story(d, async () => { const [w, h] = await d.js('return [innerWidth, innerHeight]'); await d.draw([[w / 2, h * 0.3], [w / 2, h * 0.8, 900], [w / 2, h * 0.35, 900], [w / 2, h * 0.7, 700]], 300); }, 1500)],
  ['at page 40', async () => { await d.js(at(40)); await nap(1500); return d.js(STATE); }],
  ['up to the beginning', () => story(d, flicks(d, 16, true, 150), 3500)],
  ['the beginning', async () => { const s = await d.js(STATE); await d.shot('beginning'); return s; }],
  ['at page 6', async () => { await d.js(at(6)); await nap(2200); return d.js(STATE); }],
  ['three flicks up', () => story(d, flicks(d, 3, true, 150), 2500)],
  ['the beginning again', async () => { const s = await d.js(STATE); await d.shot('beginning'); return s; }],
  ['to the end', async () => { const n = await d.js(`const { S } = await import('/js/state.js'); return S.reader.detail.parts[S.reader.part].pages`); await d.js(at(n - 12)); await nap(1500); return story(d, flicks(d, 10, false, 150), 3000); }],
  ['the end', async () => { const s = await d.js(STATE); await d.shot('end'); return s; }],
];
