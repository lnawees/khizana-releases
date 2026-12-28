// The right edge: «رجوع» drawn in from it in the pages and in a book, and all a finger does there besides.
import { nap } from '../tools/drive.mjs';
import { EAR, follow, past, toHome } from './look.mjs';
import { finger } from './edge.mjs';
import { toBook } from './reader.mjs';

const V = `return document.querySelector('main')?.className`;
const MAIN = '[data-keep=main]';
const books = async (d) => { await toHome(d); await nap(300); await d.tapOn('[data-act=allbooks]'); await nap(1900); return d.js(V); };
const from = (d, name, path, rest = 0) => [name, async () => { const a = await books(d); await d.draw(path, rest, 8); await nap(1100); const b = await d.js(V); return [a === b ? 'STAYS' : 'back', b]; }];
const PAGE = `return (document.querySelector('[data-act=gotodlg]')?.innerText || '?') + ' | ' + (document.querySelector('main')?.className || '')`;
export default (d) => {
  let W = 402, H = 778;
  const E = (dx, far, y0, y1, ms) => finger(W - dx, W - far, y0, y1, ms);
  return [
    ['home', async () => { await d.open(); await d.place(); await past(d); [W, H] = await d.js('return [innerWidth, innerHeight]'); return [W, H]; }],
    ['at home: nothing to go back to', async () => { await d.draw(E(1, 180, 400, 410, 220), 0, 8); await nap(900); return d.js(V); }],
    from(d, 'a quick flick, 90 ms', E(1, 150, 400, 415, 90)),
    from(d, 'a flick, 130 ms', E(1, 170, 400, 420, 130)),
    from(d, 'an easy one, 260 ms', E(3, 220, 150, 170, 260)),
    from(d, 'slow and far, 700 ms', E(1, 200, 600, 640, 700)),
    from(d, 'bowed down', E(2, 180, 400, 480, 300)),
    from(d, 'from 16 px inside', E(16, 200, 400, 410, 240)),
    from(d, 'a little and let go: stays', E(1, 40, 400, 404, 260), 250),
    from(d, 'drawn in and taken back: stays', [...E(1, 150, 400, 404, 260), ...finger(W - 150, W - 12, 404, 402, 260).slice(1)], 60),
    ['seen half way', async () => { await books(d); const p = d.draw(E(1, 90, 400, 402, 350), 1500, 8); await nap(1200); await d.shot('half'); await p; await nap(900); return d.js(V); }],
    ['a list scrolled by a finger at the edge', async () => { await books(d); return follow(d, () => d.draw([[W - 6, 620], [W - 9, 200, 140]], 0, 8), { rest: 1500 }); }],
    ['a row of covers from the edge: it stays', async () => { await books(d); const X = `return [...document.querySelectorAll('main *')].filter((e) => e.scrollWidth > e.clientWidth + 40 && getComputedStyle(e).overflowX !== 'visible').map((e) => Math.round(e.scrollLeft)).slice(0, 4)`; const a = await d.js(X); await d.draw(E(4, 40, 400, 402, 200), 200, 8); await nap(500); return [a, await d.js(X), await d.js(V)]; }],
    ['a tap at the edge: «رجوع»', async () => { await books(d); const p = await d.where('[data-act=back]'); await d.tap(W - 9, p.y); await nap(900); return [p, await d.js(V)]; }],
    ['a book', () => toBook(d)],
    ['its text scrolled at the edge', () => follow(d, () => d.draw([[W - 6, 620], [W - 9, 220, 140]], 0, 8), { css: MAIN, rest: 1800 })],
    ['«رجوع» out of the book', async () => { await d.draw(E(2, 200, 400, 410, 160), 0, 8); await nap(1300); return d.js(PAGE); }],
    ['into it again, page by page', async () => { await toBook(d); if (!(await d.js(`return document.body.classList.contains('mbars')`))) { await d.tap(200, 420); await nap(600); } await d.tapOn('[data-act=menu]', 'الخط'); await nap(800); await d.tapOn('[data-act=scrollmode]', 'صفحة'); await nap(1000); await d.tap(200, 150); await nap(800); await d.draw([[100, 400], [320, 405, 160]]); await nap(1000); return d.js(PAGE); }],
    ['a page turned back from the middle', async () => { const a = await d.js(PAGE); await d.draw([[320, 400], [100, 405, 160]]); await nap(1000); return [a, await d.js(PAGE)]; }],
    ['drawn from the edge and let go: neither back nor a turn', async () => { await d.js(EAR); const a = await d.js(PAGE); await d.draw(E(2, 40, 400, 402, 240), 200, 8); await nap(900); return [a, await d.js(PAGE), await d.js('return __ev.filter((e) => /touch/.test(e)).map((e) => e.split(" ")[0]).slice(-6)')]; }],
    ['and back', async () => { await d.draw(E(2, 200, 400, 410, 160), 0, 8); await nap(1300); return d.js(PAGE); }],
    ['as it was: one long page', async () => { await toBook(d); if (!(await d.js(`return document.body.classList.contains('mbars')`))) { await d.tap(200, 420); await nap(600); } await d.tapOn('[data-act=menu]', 'الخط'); await nap(800); await d.tapOn('[data-act=scrollmode]', 'متصل'); await nap(900); return 1; }],
  ];
};
