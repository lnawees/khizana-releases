// The first start, as a new reader meets it.
import { nap } from '../tools/drive.mjs';
import { EAR, fresh, LOOK } from './look.mjs';

export default (d) => [
  ['opens', async () => { const t = Date.now(); await fresh(d); await d.until('return !!document.querySelector("[data-in=welname]")', 60e3, 100); return `${Date.now() - t} ms`; }],
  ['place', () => d.place()],
  ['first screen', async () => { await d.shot('first'); return d.js(EAR); }],
  ['name box', async () => { await d.tapOn('[data-in=welname]'); await nap(1200); await d.shot('keyboard'); return d.js('return { h: innerHeight, zoom: visualViewport.scale, active: document.activeElement?.tagName, top: scrollY, box: document.activeElement?.getBoundingClientRect().toJSON() }'); }],
  ['type', async () => { await d.type('قارئ'); await nap(300); await d.shot('typed'); return d.js('return document.activeElement?.value'); }],
  ['go on', async () => { await d.tapOn('[data-act=welgo]', 'متابعة'); await nap(400); const a = await d.js('return !!document.querySelector(".welcome-screen, .welcome-ov")'); await d.shot('after-name'); return { still: a, then: await d.js('return !!document.querySelector(".welcome-screen, .welcome-ov")'), ev: await d.js('return __ev') }; }],
  ['the home page', async () => { await nap(2500); await d.shot('home'); return d.js(LOOK); }],
  ['the system asks', async () => { const t = await d.allow(15e3); await nap(900); await d.shot('asked'); return t; }],
  ['the first lines', async () => { await nap(3000); await d.shot('lines'); return d.js(LOOK); }],
];
