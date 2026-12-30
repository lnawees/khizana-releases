// «الإشعارات» on an iPhone and an iPad (KLIB-18, PLAT-15): lines put away by a finger or their ✕, a scroll that begins on one leaves it, the old ones
// open by a tap, the page pulled down.
import { nap } from '../tools/drive.mjs';
import { LOOK, past } from './look.mjs';

const SEED = `const { store } = await import('/js/state.js'); const now = Date.now(), H = 3600e3, D = 24 * H, open = { kind: 'open', value: 1, label: 'افتح الكتاب' };
  const bad = [1, 2, 3, 4, 5].map((n) => ({ id: 'dl:' + (now - n * H), kind: 'download', warn: true, at: now - n * H, title: 'تعذّر تنزيل «كتاب للتجربة ' + n + '»', body: 'انقطع الاتصال بالإنترنت.', action: null }));
  const ok = [6, 7, 8].map((n) => ({ id: 'dl:' + (now - n * H), kind: 'download', n: 1, at: now - n * H, title: 'اكتمل تنزيل «كتاب للتجربة ' + n + '»', body: '', action: open }));
  const old = [5, 6, 7, 8].map((n) => ({ id: 'dl:' + (now - n * D), kind: 'download', n: 1, at: now - n * D, title: 'اكتمل تنزيل «كتاب قديم ' + n + '»', body: '', action: open }));
  store.set('newsLocal', [...bad, ...ok, ...old]); store.set('newsRead', old.map((x) => x.id)); store.set('newsGone', []); store.set('newsTidied', true); return 1`;
const LIST = `return { lines: [...document.querySelectorAll('.np-item')].map((e) => [e.id.slice(-8), Math.round(e.getBoundingClientRect().top), Math.round(e.getBoundingClientRect().left), getComputedStyle(e).opacity]), folds: [...document.querySelectorAll('.np-fold')].map((e) => [e.querySelector('.np-ft')?.innerText, e.classList.contains('open'), e.querySelectorAll('.np-fi').length]), top: Math.round((document.querySelector('[data-keep=main]') || document.scrollingElement).scrollTop) }`;
const mid = (d, css, k = 0) => d.js(`const e = [...document.querySelectorAll(${JSON.stringify(css)})].filter((x) => x.getClientRects().length)[${k}]; if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.left + r.width * 0.55, y: r.top + r.height / 2, n: document.querySelectorAll(${JSON.stringify(css)}).length }`);
const swiped = async (d, name, css, dx, dy, ms, goes) => {
  const p = await mid(d, css); if (!p) throw new Error(`no ${css}`); await d.draw([[p.x, p.y], [p.x + dx, p.y + dy, ms]]); await nap(900); const q = await mid(d, css), n = q?.n || 0;
  const l = await d.js(LIST), hidden = l.lines.filter((x) => x[3] !== '1' || Math.abs(x[2] - l.lines.at(-1)[2]) > 1);
  if ((goes ? n !== p.n - 1 : n !== p.n) || hidden.length) throw new Error(`${name}: ${p.n} lines before, ${n} after, ${hidden.length} out of sight: ${JSON.stringify(l)}`);
  return `${p.n} → ${n}`;
};
export default (d) => [
  ['the page', async () => { await d.open(); await d.place(); await past(d); await d.js(SEED); await d.open(); await d.place(); await nap(1500); await d.js(`const { actions } = await import('/js/actions.js'); await actions.news({ dataset: {} }); return 1`); await nap(1500); await d.shot('news'); return d.js(LIST); }],
  ['a line swiped aside', () => swiped(d, 'aside', '.np-item', 190, 8, 220, true)],
  ['the other way', () => swiped(d, 'the other way', '.np-item', -170, 6, 220, true)],
  ['a flick', () => swiped(d, 'a flick', '.np-item', 120, 4, 70, true)],
  ['let go too early', async () => { const r = await swiped(d, 'too early', '.np-item', 24, 2, 400, false); const l = (await d.js(LIST)).lines[0]; if (l[3] !== '1') throw new Error(JSON.stringify(l)); return [r, l]; }],
  ['a scroll that begins on it', () => swiped(d, 'a scroll', '.np-item', 6, -120, 200, false)],
  ['its ✕', async () => { const p = await mid(d, '.np-item'); await d.tapOn('.np-item .np-x'); await nap(800); const q = await mid(d, '.np-item'); if ((q?.n || 0) !== p.n - 1) throw new Error(`${p.n} → ${q?.n || 0}`); await d.shot('after'); return `${p.n} → ${q?.n || 0}`; }],
  ['what happened lately, opened', async () => { await d.tapOn('.np-fold:not(.np-old *) .np-fh'); await nap(700); await d.shot('lately'); return d.js(LIST); }],
  ['the old ones, opened', async () => { await d.tapOn('.np-old .np-fh'); await nap(700); await d.shot('old'); const l = await d.js(LIST); if (!l.folds.at(-1)[1] || !l.folds.at(-1)[2]) throw new Error(JSON.stringify(l)); return l; }],
  ['one of them swiped aside', () => swiped(d, 'an old one', '.np-old .np-fi', 190, 6, 220, true)],
  ['the page pulled down', async () => { const [w] = await d.js('return [innerWidth]'); await d.draw([[w / 2, 180], [w / 2 + 4, 460, 420]], 80); await nap(250); await d.shot('pulled'); await nap(2500); return d.js(LIST); }],
  ['what stands on it', () => d.js(LOOK)],
];
