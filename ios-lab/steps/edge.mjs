// «رجوع» by a finger drawn in from the screen's right edge: which movements bring it, and that a small one does not.
import { nap } from '../tools/drive.mjs';
import { past, toHome } from './look.mjs';

const V = `return document.querySelector('main')?.className`;
const there = async (d) => { await toHome(d); await nap(300); await d.tapOn('[data-act=allbooks]'); await nap(1900); return d.js(V); };
const one = (d, name, path, rest = 0, first = 20) => [name, async () => { const a = await there(d); await d.draw(path, rest, first); await nap(1100); return [a, await d.js(V)]; }];
export default (d) => [
  ['home', async () => { await d.open(); const r = await d.place(); await past(d); return r; }],
  ['the page’s own way', async () => { const a = await there(d); await d.js(`window.dispatchEvent(new Event('khizanaback')); return 1`); await nap(900); return [a, await d.js(V)]; }],
  one(d, 'from w-2, 200 ms', [[400, 400], [140, 404, 200]]),
  one(d, 'from w-0.5, 300 ms', [[401.5, 400], [140, 404, 300]]),
  one(d, 'from w-0.5, held first', [[401.5, 400], [396, 400, 60], [380, 400, 60], [140, 404, 300]], 80, 60),
  ['seen half way', async () => { const a = await there(d); const p = d.draw([[401.5, 400], [330, 402, 300]], 1500); await nap(1100); await d.shot('half'); await p; await nap(900); return [a, await d.js(V)]; }],
];
