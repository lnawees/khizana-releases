// The small window over its button at a book's foot, open while the iPad is turned, again and again: where the page says it stands at every frame of
// the turn, and what the glass shows right after it (once in a walk it was drawn 295 px too high and stayed there, 2026-12-31).
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const W = 1180, TIMES = +(process.env.TIMES || 4);
const put = (d, code, t = 30e3) => d.js(`const { S } = await import('/js/state.js'), { render } = await import('/js/app.js'); ${code}`, t);
const book = async (d) => {
  await put(d, `const { openBook } = await import('/js/reader.js'); S.menu = S.dialog = null; S.sideOpen = false; const b = S.books.filter((x) => !x.quran && !x.scanned && !x.pdf_own)[0]; await openBook(b.id, 0, 12, null, { fresh: true }); return 1`);
  await nap(2500);
  if (!await d.js(`return document.body.matches('.mbars')`)) { const [x, y] = await d.js('return [innerWidth / 2, innerHeight / 2]'); await d.tap(x, y); await nap(900); }
};
const watch = (d) => d.js(`const t0 = performance.now(); window.kzSeen = []; let last = ''; window.kzWatch = (window.kzWatch || 0) + 1; const me = window.kzWatch;
  (function f() { if (me !== window.kzWatch || performance.now() - t0 > 9000) return; const m = document.body.querySelector('.ftmenu'), b = m?.closest('.pager, footer, nav, div[class*=foot]') || m?.parentElement?.parentElement, r = m?.getBoundingClientRect(), q = b?.getBoundingClientRect(), v = visualViewport;
    const s = JSON.stringify([innerWidth, innerHeight, r && [r.x, r.y, r.height].map(Math.round), q && [q.y, q.height].map(Math.round), Math.round(scrollY), Math.round(v.offsetTop), Math.round(v.pageTop), m?.getAnimations().length]);
    if (s !== last) { last = s; window.kzSeen.push([Math.round(performance.now() - t0), JSON.parse(s)]); } requestAnimationFrame(f); })(); return 1`);
export default (d) => [
  ['the app', async () => { await d.open(); await d.place(); await past(d); await d.turn('PORTRAIT'); return d.js(`const c = [...document.querySelectorAll('.pager')].map((e) => e.className + ' ' + getComputedStyle(e).position); return document.body.className + ' ' + c`); }],
  ...Array.from({ length: TIMES }, (_, i) => [`turn ${i + 1}`, async () => {
    await d.turn('PORTRAIT'); await book(d); await d.tapOn('[data-act="menu"][data-menu="raa"]'); await nap(900); await d.shot(`t${i + 1}-0-up`, W);
    const say = [];
    for (const [k, o] of [['side', 'LANDSCAPE'], ['up', 'PORTRAIT']]) {
      await watch(d); await d.turn(o); await d.shot(`t${i + 1}-1-${k}-a`, W); await nap(500); await d.shot(`t${i + 1}-1-${k}-b`, W); await nap(1200); await d.shot(`t${i + 1}-1-${k}-c`, W);
      say.push(k, await d.js('return window.kzSeen.splice(0)'));
    }
    return say;
  }]),
  ['home again', async () => { await d.turn('PORTRAIT'); await put(d, 'S.menu = null; render(); return 1'); }],
];
