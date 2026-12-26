// The screen turned while a book's pages still glide: the words at their head stay there, on the page they were (RDR-11).
import { nap } from '../tools/drive.mjs';
import { flowing, toBook } from './reader.mjs';

// (what each drawing left on the screen: how wide the pages are, and which page is at their head, with how much of it gone by. Read after it, not in it:
// an older system moves the pages first and tells of the turn in the same drawing, before anything is seen. A width that is another by then than it was in the
// drawing: the pages took it in between, and nothing of it has been drawn yet)
const WATCH = `window.__rec = []; cancelAnimationFrame(window.__recs || 0); const c = new MessageChannel(), main = () => document.querySelector('.reader [data-keep=main]');
  c.port1.onmessage = (e) => { const m = main(); if (m && m.clientWidth === e.data) { const t = m.getBoundingClientRect().top, a = [...m.querySelectorAll('article[data-pidx]')].find((x) => x.getBoundingClientRect().bottom > t + 1), r = a?.getBoundingClientRect(); window.__rec.push([Math.round(performance.now()), m.clientWidth, r ? +(+a.dataset.pidx + (t - r.top) / r.height).toFixed(2) : null]); } };
  const at = () => { c.port2.postMessage(main()?.clientWidth ?? 0); window.__recs = requestAnimationFrame(at); }; window.__recs = requestAnimationFrame(at); return 1`;
const SAID = `cancelAnimationFrame(window.__recs); const r = window.__rec.filter((x) => x[2] != null), w0 = r[0][1], i = r.findIndex((x) => x[1] !== w0); if (i < 1) return { none: r.length, w0 };
  const z = r.at(-1), k = r.slice(i), far = k.reduce((b, x) => (Math.abs(x[2] - r[i - 1][2]) > Math.abs(b[2] - r[i - 1][2]) ? x : b));
  const before = r.slice(Math.max(0, i - 12), i); return { widths: [w0, z[1]], before: r[i - 1][2], first: r[i][2], end: z[2], far: [far[2], far[0] - r[i][0]], speed: +((before.at(-1)[2] - before[0][2]) / Math.max(1, before.at(-1)[0] - before[0][0]) * 1000).toFixed(2), frames: r.length }`;
export default (d) => {
  const one = (wait, dir, o) => async () => {
    const [w, h] = await d.js('return [innerWidth, innerHeight]');
    await d.js(WATCH);
    await d.draw(dir > 0 ? [[w / 2, h * 0.75], [w / 2 + 3, h * 0.2, 90]] : [[w / 2, h * 0.3], [w / 2 + 3, h * 0.8, 90]]);
    await nap(wait);
    await d.turn(o); await nap(2300); await d.place();
    const r = await d.js(SAID);
    if (r.none != null) throw new Error(`not turned: ${JSON.stringify(r)}`);
    if (Math.abs(r.first - r.before) > 0.6 || Math.abs(r.end - r.before) > 1.5) throw new Error(`other words: ${JSON.stringify(r)}`);
    return r;
  };
  return [
    ['a book', async () => { await toBook(d); await flowing(d); await nap(900); await d.js(`const { gotoPage } = await import('/js/reader.js'); await gotoPage((await import('/js/state.js')).S.reader.part, 40, true); return 1`); await nap(1800); return d.js('return [innerWidth, innerHeight]'); }],
    ['at once', one(60, 1, 'LANDSCAPE')],
    ['and back at once', one(60, 1, 'PORTRAIT')],
    ['half a second later', one(500, 1, 'LANDSCAPE')],
    ['and back, going up', one(500, -1, 'PORTRAIT')],
    ['a second and a half later', one(1500, 1, 'LANDSCAPE')],
    ['and back', one(1500, -1, 'PORTRAIT')],
    ['at rest', one(5000, 1, 'LANDSCAPE')],
    ['and back at rest', one(5000, 1, 'PORTRAIT')],
  ];
};
