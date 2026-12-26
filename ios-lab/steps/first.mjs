// The first start, as a new reader meets it.
import { nap } from '../tools/drive.mjs';
import { EAR, fresh, LOOK } from './look.mjs';

export default (d) => [
  ['opens', async () => { const t = Date.now(); await fresh(d); await d.until('return !!document.querySelector("[data-in=welname]")', 60e3, 100); return `${Date.now() - t} ms`; }],
  ['place', () => d.place()],
  ['first screen', async () => { await d.shot('first'); return d.js(EAR); }],
  ['name box', async () => { await d.tapOn('[data-in=welname]'); await nap(1200); await d.shot('keyboard'); return d.js('return { h: innerHeight, zoom: visualViewport.scale, active: document.activeElement?.tagName, top: scrollY, box: document.activeElement?.getBoundingClientRect().toJSON() }'); }],
  ['type', async () => { await d.type('قارئ'); await nap(300); await d.shot('typed'); return d.js('return document.activeElement?.value'); }],
  ['go on', async () => { await d.tapOn('[data-act=welgo]', 'متابعة'); await nap(400); const a = await d.js('return !!document.querySelector(".welcome-screen, .welcome-ov")'); return { still: a, ev: await d.js('return __ev') }; }],
  ['the home page and its first line', async () => { await d.until('return !!document.querySelector(".fst-layer")', 8e3).catch(() => {}); await nap(700); await d.shot('home'); return d.js(LOOK); }],
  ['the lines one by one', async () => { const seen = []; for (let i = 0; i < 6; i++) { const b = await d.js(`const l = document.querySelector('.fst-layer'); return l ? l.innerText.replace(/\\s+/g, ' ') : null`); if (!b) break; seen.push(b.slice(0, 90)); const w = await d.js(`return [...document.querySelectorAll('.fst-layer button')].at(-1).innerText`); await d.tapOn('.fst-layer button', w); await nap(700); if (i === 0) await d.shot('line-2'); } return seen; }],
  ['the system asks, after them', async () => { const at = await d.js('return !!document.querySelector(".fst-layer")'); await nap(1500); await d.shot('asked'); const t = await d.allow(10e3); await nap(900); await d.shot('after'); return [at, t]; }],
];
