// The side menu of the first page, looked at several times as it comes.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
const HOW = `const S = (await import('/js/state.js')).S, e = document.querySelector('.drawer'), r = e?.getBoundingClientRect(); return { drawer: S.drawer, cls: document.body.className, box: r && [r.x, r.y, r.width, r.height].map(Math.round) }`;
export default (d) => [
  ['home', async () => { await d.open(); await d.place(); await past(d); return 1; }],
  ['the menu asked for', async () => { const t = Date.now(); await d.tapOn('[data-act=drawer]'); const said = [];
    for (const [i, ms] of [150, 500, 1200, 3000].entries()) { await nap(Math.max(0, t + ms - Date.now())); await d.shot(`menu-${i}`); said.push([Date.now() - t, await d.js(HOW)]); } return said; }],
  ['its lines', () => d.js(`return [...document.querySelectorAll('.drawer [data-act], .side [data-act]')].map((e) => e.innerText.replace(/\\s+/g, ' ').trim()).slice(0, 30)`)],
  ['away by a tap beside it', async () => { await d.tap(20, 400); await nap(900); await d.shot('menu-gone'); return d.js(HOW); }],
  ['again, and away by a finger', async () => { await d.tapOn('[data-act=drawer]'); await nap(1500); const w = (await d.place()).width; await d.draw([[w - 260, 400], [w - 20, 405, 160]]); await nap(1200); await d.shot('menu-pushed'); return d.js(HOW); }],
  ['twelve times, each by one tap', async () => { const said = [];
    for (let i = 0; i < 12; i++) {
      const p = await d.where('[data-act=drawer]'), t = Date.now(); await d.tap(p.x, p.y); const went = Date.now() - t;
      let ms = -1; try { await d.until(`return document.body.classList.contains('drawer-open')`, 6e3, 40); ms = Date.now() - t; } catch { /* it never came */ }
      await nap(500); await d.tap(20, 400); try { await d.until(`return !document.body.classList.contains('drawer-open')`, 6e3, 40); } catch { said.push('stays'); } await nap(350);
      said.push([went, ms]);
    }
    return said; }],
];
