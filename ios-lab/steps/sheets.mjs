// Windows and sheets, and the way back: pulled down, let go, closed; the side menu; the page pulled to look for news; «رجوع» from the edge.
import { nap } from '../tools/drive.mjs';
import { LOOK, follow, past, toHome } from './look.mjs';

const BOOK = '[data-act=homeklib], [data-act=card]';

const OPEN = `return { ov: [...document.querySelectorAll('.overlay')].filter((e) => e.getClientRects().length).map((e) => e.innerText.replace(/\\s+/g, ' ').slice(0, 50)), drawer: !!document.querySelector('.drawer.on, .drawer-open, body.drawer-open') || document.body.className.includes('drawer'), menu: [...document.querySelectorAll('.menu')].filter((e) => e.getClientRects().length).length, view: document.querySelector('main')?.className || '', top: Math.round(scrollY) }`;
const W = `return [innerWidth, innerHeight]`;
/** The head of the window: where a finger takes it to pull it. */
const HEAD = `const r = document.querySelector('.overlay > *').getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + 24 }`;
/** Where a box stands at every frame while a finger moves it: does it follow, does it jump. */
const watch = (d, css) => d.js(`const F = window.__w = { on: true, f: [] }; const s = () => { const e = document.querySelector(${JSON.stringify(css)}); F.f.push(e ? Math.round(e.getBoundingClientRect().top) : null); if (F.on) requestAnimationFrame(s); }; requestAnimationFrame(s); return 1`);
const seen = (d) => d.js(`__w.on = false; const f = __w.f, o = []; for (const y of f) if (y !== o.at(-1)) o.push(y); return { frames: f.length, way: o.length > 26 ? [...o.slice(0, 13), '…', ...o.slice(-12)] : o }`);
export default (d) => [
  ['home', async () => { await d.open(); await d.place(); await past(d); return d.js(OPEN); }],
  ['a book’s window', async () => { await d.until(`return !![...document.querySelectorAll(${JSON.stringify(BOOK)})].find((e) => e.getClientRects().length)`, 30e3); await d.tapOn(BOOK); await d.until(`return document.querySelector('.overlay')?.innerText.length > 40`, 15e3).catch((e) => e.message); await nap(1200); await d.shot('book'); return d.js(LOOK); }],
  ['pulled a little: comes back', async () => { await watch(d, '.overlay > *'); const p = await d.js(HEAD); await d.draw([[p.x, p.y], [p.x, p.y + 60, 220]], 100); await nap(700); return [await seen(d), await d.js(OPEN)]; }],
  ['pulled down: goes', async () => { await watch(d, '.overlay > *'); const p = await d.js(HEAD); await d.draw([[p.x, p.y], [p.x, p.y + 330, 200]]); await nap(900); return [await seen(d), await d.js(OPEN)]; }],
  ['again, closed from beside it', async () => { await d.tapOn(BOOK); await nap(1800); await d.tap(200, 30); await nap(800); return d.js(OPEN); }],
  ['the page pulled to look for news', async () => { await d.js('scrollTo(0, 0)'); await nap(400); const [w] = await d.js(W); await d.draw([[w / 2, 260], [w / 2, 520, 500]], 350); await d.shot('pull'); await nap(2500); await d.shot('pulled'); return d.js(OPEN); }],
  ['the side menu, closed by a finger', async () => { await d.tapOn('[data-act=drawer]'); await nap(900); const a = await d.js(OPEN); const [w, h] = await d.js(W); await d.draw([[w - 260, h / 2], [w - 8, h / 2 + 4, 160]]); await nap(800); return [a, await d.js(OPEN)]; }],
  ['all the books, and back from the edge', async () => { await toHome(d); await d.tapOn('[data-act=allbooks]'); await nap(2200); const a = await d.js(OPEN); await d.shot('all'); const [w, h] = await d.js(W); await d.draw([[w - 2, h / 2], [w * 0.35, h / 2 + 4, 200]]); await nap(1100); await d.shot('back'); return [a, await d.js(OPEN)]; }],
  ['from the edge a little: stays', async () => { await toHome(d); await d.tapOn('[data-act=allbooks]'); await nap(1800); const [w, h] = await d.js(W); await d.draw([[w - 2, h / 2], [w - 60, h / 2 + 2, 200], [w - 20, h / 2 + 2, 160]], 120); await nap(900); return d.js(OPEN); }],
  ['a flick through all the books', async () => { const [w, h] = await d.js(W); return follow(d, async () => { for (let i = 0; i < 4; i++) { await d.draw([[w / 2, h * 0.8], [w / 2 + 4, h * 0.25, 100]]); await nap(260); } }, { rest: 2500 }); }],
  ['what stands there', async () => { await d.shot('far'); return d.js(`return { top: Math.round(scrollY), pics: [...document.querySelectorAll('main img')].filter((i) => { const r = i.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; }).map((i) => i.complete && i.naturalWidth) }`); }],
];
