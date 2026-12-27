// A long text of «الأدعية والأعمال والزيارات», flicked down and up: its pieces are set in lines as they come near, and what
// is read must never move by it.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const EYE = `const F = window.__du = { on: true, a: [] }; let last = null;
  const s = () => { const A = [...document.querySelectorAll('.adp')].map((el) => [el, el.getBoundingClientRect()]), see = A.filter(([, r]) => r.bottom > 90 && r.top < innerHeight);
    let by = null; if (last?.el.isConnected) by = Math.round((last.el.getBoundingClientRect().top - last.y) * 10) / 10;
    F.a.push([Math.round(performance.now()), Math.round(scrollY), by, see.filter(([el]) => el.classList.contains('raw')).length, A.filter(([el]) => el.classList.contains('raw')).length, A.length]);
    const e = (see.find(([, r]) => r.top > 90) || see[0] || [])[0]; last = e ? { el: e, y: e.getBoundingClientRect().top } : null; if (F.on) requestAnimationFrame(s); }; s(); return 1`;
async function story(d, move, rest = 2600) {
  await d.js(EYE); await move(); await nap(rest);
  const a = await d.js('__du.on = false; return __du.a'), by = a.map((x) => x[2] ?? 0), way = Math.sign(by.reduce((x, y) => x + y, 0)) || 1, odd = [];
  let gap = 0; for (let i = 1; i < a.length; i++) { const scrolled = -(a[i][1] - a[i - 1][1]), b = by[i]; if (b * way < -4) odd.push([a[i][0] - a[0][0], b, scrolled]); gap = Math.max(gap, a[i][0] - a[i - 1][0]); }
  return { frames: a.length, from: a[0][1], to: a.at(-1)[1], moved: Math.round(by.reduce((x, y) => x + y, 0)), fast: Math.max(...by.map(Math.abs)), back: odd.length, odd: odd.slice(0, 6), raw: Math.max(...a.map((x) => x[3])), left: a.at(-1)[4], of: a.at(-1)[5], longest: gap };
}
const flicks = (d, n, up) => async () => { const [w, h] = await d.js('return [innerWidth, innerHeight]'); for (let i = 0; i < n; i++) { await d.draw(up ? [[w / 2, h * 0.3], [w / 2 + 4, h * 0.85, 85]] : [[w / 2, h * 0.82], [w / 2 + 4, h * 0.28, 85]], 0, 8); await nap(230); } };
export default (d) => [
  ['the tool', async () => { await d.open(); await d.place(); await past(d); await d.js(`const m = await import('/js/adiya.js'); m.openAdiya(); return 1`); await nap(2500); await d.shot('adiya'); return 1; }],
  ['a long text', async () => { await d.js(`const m = await import('/js/adiya.js'); m.openAdiyaText('m162.3'); return 1`); await nap(2200); await d.shot('text'); return d.js(`return [document.querySelectorAll('.adp').length, document.documentElement.scrollHeight]`); }],
  ['ten flicks down', () => story(d, flicks(d, 10, false))],
  ['seen', async () => { await d.shot('text-down'); return 1; }],
  ['ten flicks up', () => story(d, flicks(d, 10, true))],
  ['to its end at once', async () => { await d.js('scrollTo(0, document.documentElement.scrollHeight)'); await nap(900); await d.shot('text-end'); return d.js(`return document.querySelectorAll('.adp.raw').length`); }],
  ['up from its end', () => story(d, flicks(d, 8, true))],
  ['seen again', async () => { await d.shot('text-up'); return 1; }],
];
