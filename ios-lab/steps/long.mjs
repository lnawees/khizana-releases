// Long presses: a book's cover, an online book, the mushaf's verse; what they open stays when the finger leaves.
import { nap } from '../tools/drive.mjs';
import { LOOK, past, toHome } from './look.mjs';

const SHOWN = `return { menus: [...document.querySelectorAll('.menu, .ctx, .overlay, .sheet')].filter((e) => e.getClientRects().length).map((e) => e.className + ': ' + e.innerText.replace(/\\s+/g, ' ').slice(0, 160)), sel: String(getSelection()).slice(0, 40), ticks: document.querySelectorAll('.on, [aria-pressed=true]').length }`;
export default (d) => [
  ['my books', async () => { await d.open(); await d.place(); await past(d); await d.tapOn('[data-act=drawer]'); await nap(800); await d.tapOn('[data-act=mybooks]'); await nap(1300); return d.js(SHOWN); }],
  ['hold a cover', async () => { await d.pressOn('main [data-act=open]', '', 800); await nap(900); await d.shot('cover-held'); return d.js(SHOWN); }],
  ['put it back', async () => { await d.js(`return document.body.className`); const x = await d.js(LOOK); return x.acts; }],
  ['held, and taken away by a tap beside it', async () => { await d.tap(200, 90); await nap(800); return d.js(SHOWN); }],
  ['all the books: a book held is ticked', async () => { await toHome(d); await d.tapOn('[data-act=allbooks]'); await nap(2500); const [h] = await d.js('return [innerHeight]'); await d.draw([[200, h * 0.8], [200, h * 0.35, 200]], 60); await nap(1200); const p = await d.js(`const e = [...document.querySelectorAll('main [data-act=netcard], main [data-act=card], main .bcard, main [data-ref]')].find((x) => { const r = x.getBoundingClientRect(); return r.top > 150 && r.bottom < innerHeight - 60 && r.width > 40; }); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, c: e.className, a: e.dataset.act }`); if (!p) return 'no book'; await d.press(p.x, p.y, 800); await nap(900); await d.shot('book-ticked'); return [p, await d.js(SHOWN)]; }],
  ['the mushaf', async () => { await d.open(); await d.place(); await past(d); await d.tapOn('[data-act=homeklib]', 'الكريم'); await nap(1800); await d.tapOn('[data-act=onreadbook]'); await nap(5000); await d.shot('mushaf'); return d.js(LOOK); }],
  ['its verse held', async () => { await d.press(200, 380, 800); await nap(1200); await d.shot('verse'); return d.js(SHOWN); }],
];
