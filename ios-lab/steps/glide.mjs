// PERF-2: how evenly the long pages move under a thumb, with nothing of the test's own in the way: before every touch asked for alone the test's
// finger reads the whole page as VoiceOver would (0.2 to 1.5 s on a long one, nothing drawn meanwhile), so it is told to
// read a few levels only, and the frames are counted from the first the page moved in.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
import { BOOKS, NOTES, P } from './longs.mjs';
import { flowing, toBook } from './reader.mjs';

const TOP = `const el = document.querySelector('.reader [data-keep=main]') || null, top = () => (el ? el.scrollTop : scrollY);`;
const LOG = `${TOP} const F = window.__gl = { on: true, f: [] }; let t = performance.now(), y = top(); const s = () => { const n = performance.now(), v = top(); F.f.push([Math.round(n - t), Math.round(v - y)]); t = n; y = v; if (F.on) requestAnimationFrame(s); }; requestAnimationFrame(s); const r = (el || document.documentElement).getBoundingClientRect(); return [r.left + r.width / 2, innerHeight];`;
const END = `const F = window.__gl; F.on = false; const i = F.f.findIndex((x) => x[1]); if (i < 0) return { moved: 0 }; let e = F.f.length; while (e > i && !F.f[e - 1][1]) e--; const f = F.f.slice(i + 1, e), ms = f.map((x) => x[0]), over = (n) => ms.filter((x) => x > n).length;
  return { frames: f.length, over20: over(20), over34: over(34), over60: over(60), over90: over(90), worst: Math.max(0, ...ms), long: f.filter((x) => x[0] > 90).slice(0, 8).map((x) => x.join(':')).join(' '), px: f.reduce((s, x) => s + Math.abs(x[1]), 0), seconds: Math.round(ms.reduce((a, b) => a + b, 0) / 100) / 10 };`;
export async function glide(d, n, up = false) {
  // (how deep the finger reads the page before each touch: a few levels never reach what the page holds)
  await d.ask('POST', `${d.s}/appium/settings`, { settings: { snapshotMaxDepth: 3 } }).catch((e) => console.log(`     ${e.message}`));
  const [x, h] = await d.js(LOG), a = h * (up ? 0.3 : 0.78), b = h * (up ? 0.78 : 0.3);
  for (let i = 0; i < n; i++) { await d.draw([[x, a], [x + 4, b, 80]]); await nap(350); }
  await nap(3200); const r = await d.js(END); if (!r.frames) throw new Error('nothing moved'); return r;
}
const both = (name, open) => [[name, () => d0.js(open, 60e3)], [`${name}, thrown down`, () => glide(d0, 7)], [`${name}, and up`, () => glide(d0, 5, true)]];
let d0 = null;
export default (d) => {
  d0 = d;
  const look = (v) => [[`a book in «${v}»`, async () => { await d.js(`const { S } = await import('/js/state.js'), R = await import('/js/reader.js'); S.look = '${v}'; (await import('/js/printpage.js')).lookLetters('${v}'); (await import('/js/app.js')).render(); await R.gotoPage(S.reader.part, 24, true); return 1`); await nap(2600); return 1; }], [`a book in «${v}», thrown down`, () => glide(d, 7)], [`a book in «${v}», and up`, () => glide(d, 5, true)]];
  return [
    ['Khizana', async () => { await d.open(); await d.place(); await past(d); return d.js('return [innerWidth, innerHeight, document.body.className]'); }],
    ...both('«كتبي» as covers', `${P} ${BOOKS} S.libView = 'covers'; act('mybooks'); scrollTo(0, 0); await nap(2500); return rows().length`),
    ...both('«كتبي» as a list', `${P} ${BOOKS} S.libView = 'list'; act('mybooks'); scrollTo(0, 0); await nap(2500); return rows().length`),
    ...both('«ملاحظاتي»', `${P} ${NOTES} await nap(2500); return rows().length`),
    ...both('«الكتب»', `${P} S.notes = null; home({ ask: false }); await nap(600); act('klib'); await nap(4000); scrollTo(0, 0); await nap(500); return document.querySelectorAll('main img, main .cvb').length`),
    ['a book', async () => { await d.open(); await d.place(); await past(d); await toBook(d); await flowing(d); return d.js(`const { S } = await import('/js/state.js'); return [S.reader.detail.summary.title, S.look ?? null]`); }],
    ...look('print'), ...look('novel'), ...look('old'),
    ['as it was', () => d.js(`const { S } = await import('/js/state.js'); S.look = 'print'; (await import('/js/app.js')).render(); return 1`)],
  ];
};
