// The first start, as a new reader meets it.
import { nap } from '../tools/drive.mjs';

/** What stands on the screen now: the page's words, and what can be pressed. */
export const LOOK = `const vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 2 && r.height > 2 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth; };
  return { cls: document.body.className, size: innerWidth + 'x' + innerHeight, zoom: visualViewport.scale, top: scrollY, acts: [...document.querySelectorAll('[data-act],[data-menu],button,a')].filter(vis).slice(0, 60).map((e) => (e.dataset.act || e.dataset.menu || e.tagName) + ':' + (e.innerText || e.getAttribute('aria-label') || '').replace(/\\s+/g, ' ').slice(0, 30)) };`;

export default (d) => [
  ['opens', async () => { await d.open(); await d.until('return document.body?.innerText.length > 20'); return d.js(LOOK); }],
  ['place', () => d.place()],
  ['first screen', async () => { await d.shot('first'); }],
  ['name box', async () => { await d.tapOn('input'); await nap(1200); await d.shot('keyboard'); return d.js('return { h: innerHeight, zoom: visualViewport.scale, active: document.activeElement?.tagName, top: scrollY, box: document.activeElement?.getBoundingClientRect().toJSON() }'); }],
  ['type', async () => { await d.type('قارئ'); await nap(300); await d.shot('typed'); return d.js('return document.activeElement?.value'); }],
  ['go on', async () => { await d.tapOn('button', 'متابعة'); await nap(1500); await d.shot('after-name'); return d.js(LOOK); }],
];
