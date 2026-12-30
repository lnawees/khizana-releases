// The keyboard: the search box, its suggestions and results, and what the page does while the keyboard comes and goes.
import { nap } from '../tools/drive.mjs';
import { LOOK, follow, past } from './look.mjs';

const ROOM = `const a = document.activeElement, r = a?.getBoundingClientRect(); return { h: innerHeight, vh: Math.round(visualViewport.height), top: Math.round(visualViewport.offsetTop), page: Math.round(scrollY), zoom: visualViewport.scale, in: a?.tagName + '.' + (a?.className || ''), box: r ? [Math.round(r.top), Math.round(r.bottom)] : null, v: a?.value };`;
export default (d) => [
  ['home', async () => { await d.open(); await d.place(); await past(d); return d.js(ROOM); }],
  ['the search box', async () => { await d.tapOn('.hsearch, [data-act=findopen], input[type=search]'); await nap(1300); await d.shot('search'); return d.js(ROOM); }],
  ['words', async () => { await d.type('مقتل الحسين'); await nap(1500); await d.shot('typed'); return [await d.js(ROOM), (await d.js(LOOK)).acts.slice(0, 14)]; }],
  ['search', async () => { const t = Date.now(); await d.type('\n'); await d.until(`return document.querySelector('.results, .reslist, [data-act=hit], [data-act=hitopen]')?.innerText.length > 10`, 25e3).catch((e) => e.message); const ms = Date.now() - t; await nap(1200); await d.shot('results'); return [ms, await d.js(ROOM), (await d.js(LOOK)).acts.slice(0, 24)]; }],
  ['scroll the results', () => follow(d, () => d.draw([[200, 560], [205, 220, 110]]), { rest: 2200 })],
  ['back', async () => { await d.js('scrollTo(0, 0)'); await d.tapOn('[data-act=back]'); await nap(1200); await d.shot('back'); return d.js(ROOM); }],
];
