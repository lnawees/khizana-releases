// The home page, a bundle of books and its download.
import { nap } from '../tools/drive.mjs';
import { LOOK, follow, past, skipLines } from './look.mjs';

export default (d) => [
  ['home', async () => { await d.open(); await d.place(); await past(d); await d.shot('home'); return d.js(LOOK); }],
  ['a slow drag down the page', () => follow(d, () => d.draw([[200, 600], [200, 250, 700]], 150))],
  ['a flick', () => follow(d, () => d.draw([[200, 650], [200, 300, 120]]), { rest: 2600 })],
  ['a flick back', () => follow(d, () => d.draw([[200, 250], [200, 700, 100]]), { rest: 2600 })],
  ['the covers’ row moved by a finger', () => d.js(`const r = [...document.querySelectorAll('*')].find((e) => e.scrollWidth > e.clientWidth + 40 && getComputedStyle(e).overflowX === 'auto' && e.getBoundingClientRect().top > 0); return r ? r.className + ' ' + r.scrollLeft : 'none'`)],
  ['side menu', async () => { await d.tapOn('[data-act=drawer]'); await nap(900); await d.shot('menu'); return d.js(LOOK); }],
  ['the menu goes by a tap beside it', async () => { await d.tap(20, 400); await nap(700); return d.js(`return document.body.classList.contains('drawer-open')`); }],
  // (LIB-12d: the bundles are in «الكتب» alone)
  ['«الكتب»', async () => { if (await d.js(`return innerWidth < 840`)) { await d.tapOn('[data-act=drawer]'); await nap(800); } await d.tapOn('nav [data-act=klib], .drawer [data-act=klib], .rail [data-act=klib]'); await d.until(`return !!document.querySelector('[data-act=bundle]')`, 30e3); await nap(1500); await d.shot('books'); return d.js(LOOK); }],
  ['a bundle', async () => { await d.js(`[...document.querySelectorAll('[data-act=bundle]')].find((b) => b.innerText.includes('كتب المقاتل'))?.scrollIntoView({ block: 'center', inline: 'center' }); return 1`); await nap(500); await d.tapOn('[data-act=bundle]', 'كتب المقاتل'); await nap(1200); await d.shot('bundle'); return d.js(LOOK); }],
  ['the sheet pulled a little and let go', async () => { const p = await d.where('.overlay h2, .overlay h3, .overlay b', ''); await d.draw([[p.x, p.y], [p.x, p.y + 50, 200]], 150); await nap(700); return d.js(`return !!document.querySelector('.overlay')`); }],
  ['download it', async () => { const t = Date.now(); await d.tapOn('[data-act=dobundle]', 'نزّل'); await nap(1500); await d.shot('began'); return `${Date.now() - t} ms`; }],
  ['until every book is here', async () => { const t = Date.now(), seen = []; for (;;) { const v = await d.js(`return [...document.querySelectorAll('[class*=dl]')].filter((e) => e.getClientRects().length && e.innerText).map((e) => e.className + ': ' + e.innerText.replace(/\\s+/g, ' ').slice(0, 80))[0] || ''`); if (v !== seen.at(-1)?.[1]) seen.push([Date.now() - t, v]); if (Date.now() - t > 20e3) break; await nap(150); } return seen; }],
  ['after', async () => { await nap(8000); await d.shot('after'); return d.js(LOOK); }],
];
