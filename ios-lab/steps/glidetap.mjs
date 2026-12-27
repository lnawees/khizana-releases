// A page still gliding as it is told to stand somewhere: does it stand there, or does the glide take it on? In a book (its own scroller) the bars
// lie beside what glides, so a tap on their arrows comes to the page while it still goes; and the page of a list, changed as it glides.
import { nap } from '../tools/drive.mjs';
import { flowing, toBook } from './reader.mjs';
import { BOOKS, P } from './longs.mjs';

const MAIN = '[data-keep=main]';
/** A flick, and `after` ms later a tap on `p`, by one finger in one go. */
const flickTap = (d, a, b, after, p) => d.fingers([d.at(...a), { type: 'pointerDown', button: 0 }, { type: 'pause', duration: 20 }, d.at(b[0], b[1], 90), { type: 'pointerUp', button: 0 }, { type: 'pause', duration: after }, d.at(p.x, p.y), { type: 'pointerDown', button: 0 }, { type: 'pause', duration: 60 }, { type: 'pointerUp', button: 0 }]);
const LISTEN = `window.__g = []; if (!window.__gl) { window.__gl = 1; const t0 = performance.now(); window.__g0 = t0; document.addEventListener('click', (e) => { const m = document.querySelector('${MAIN}'); window.__g.push('click ' + (e.target.closest('[data-act]')?.dataset.act || e.target.tagName) + ' at ' + Math.round(m ? m.scrollTop : scrollY)); }, true); } return 1`;
const WHERE = `const { S } = await import('/js/state.js'), m = document.querySelector('${MAIN}'), a = m?.querySelector('article[data-pidx="' + S.reader.idx + '"]'); return { idx: S.reader.idx, y: Math.round(m.scrollTop), page: a && Math.round(a.getBoundingClientRect().top - m.getBoundingClientRect().top), said: window.__g }`;
const track = (d) => d.js(`const m = document.querySelector('${MAIN}'); window.__y = []; const t0 = performance.now(); const f = () => { const t = performance.now() - t0; window.__y.push([Math.round(t), Math.round(m.isConnected ? m.scrollTop : -1)]); if (t < 6500) requestAnimationFrame(f); }; f(); return 1`);
const ARROW = '[data-act=pg][data-v="1"]';
export default (d) => [
  ['a book', async () => { const ms = await toBook(d); await flowing(d); await d.js(`const { gotoPage } = await import('/js/reader.js'), { S } = await import('/js/state.js'); await gotoPage(S.reader.part, 60, true); await new Promise((f) => setTimeout(f, 1500)); ${LISTEN}`); return ms; }],
  ['the arrow at rest', async () => {
    // (a slow drag up the page brings the bars)
    await d.draw([[300, 500], [302, 620, 400]], 200); await nap(900);
    const p = await d.where(ARROW); await d.tap(p.x, p.y); await nap(1800); return { p: [Math.round(p.x), Math.round(p.y)], ...(await d.js(WHERE)) }; }],
  ...[80, 350, 900].map((after) => [`the arrow ${after} ms after a flick`, async () => {
    await d.js(`const { gotoPage } = await import('/js/reader.js'), { S } = await import('/js/state.js'); await gotoPage(S.reader.part, 60, true); await new Promise((f) => setTimeout(f, 1200)); window.__g = []; return 1`);
    await d.draw([[300, 500], [302, 620, 400]], 200); await nap(900);
    const p = await d.where(ARROW); await track(d);
    await flickTap(d, [300, 300], [304, 700], after, p); await nap(3200);
    const y = await d.js(`return window.__y`), r = await d.js(WHERE); d.shot(`glidetap-${after}`);
    const steps = y.filter((x, i) => i && Math.abs(x[1] - y[i - 1][1]) > 0).filter((x, i, l) => !(i % Math.ceil(l.length / 14)));
    return { ...r, way: steps.map((x) => x.join(':')).join(' ') }; }]),
  ['a list, thrown, and another place asked for by the page', async () => {
    await d.js(`${P} ${BOOKS} S.libView = 'list'; act('mybooks'); await nap(900); return 1`);
    const [w, h] = await d.js('return [innerWidth, innerHeight]'); await d.draw([[w / 2, h * 0.8], [w / 2 + 4, h * 0.22, 60]]);
    await d.js(`${P} act('settings'); return 1`); await nap(2500);
    return d.js(`return { y: Math.round(scrollY), tall: document.documentElement.scrollHeight }`); }],
];
