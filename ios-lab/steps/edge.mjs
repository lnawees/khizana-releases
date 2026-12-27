// «رجوع» by a finger drawn in from the screen's right edge: which movements bring it, and that a small one does not.
import { nap } from '../tools/drive.mjs';
import { past, toHome } from './look.mjs';

const V = `return document.querySelector('main')?.className`;
const there = async (d) => { await toHome(d); await nap(300); await d.tapOn('[data-act=allbooks]'); await nap(1900); return d.js(V); };
/** A finger as a screen tells of one: a point every 16 ms, slower as it begins. */
export const finger = (x0, x1, y0, y1, ms, bend = 1.6) => { const n = Math.max(2, Math.round(ms / 16)), p = [[x0, y0]]; for (let i = 1; i <= n; i++) { const s = (i / n) ** bend; p.push([x0 + (x1 - x0) * s, y0 + (y1 - y0) * (i / n), 16]); } return p; };
const one = (d, name, path, rest = 0) => [name, async () => { const a = await there(d); await d.draw(path, rest, 8); await nap(1100); const b = await d.js(V); return [a === b ? 'STAYS' : 'back', a, b]; }];
export default (d) => {
  const W = 402;
  return [
    ['home', async () => { await d.open(); const r = await d.place(); await past(d); return r; }],
    one(d, 'a quick flick from the edge, 130 ms', finger(W - 1, W - 170, 400, 420, 130)),
    one(d, 'an easy one, 260 ms', finger(W - 3, W - 220, 400, 430, 260)),
    one(d, 'slow and far, 700 ms', finger(W - 1, W - 200, 400, 440, 700)),
    one(d, 'bowed down', finger(W - 2, W - 180, 400, 480, 300)),
    one(d, 'from 8 px inside', finger(W - 8, W - 200, 400, 410, 240)),
    one(d, 'from 16 px inside', finger(W - 16, W - 200, 400, 410, 240)),
    one(d, 'a little and let go: stays', finger(W - 1, W - 40, 400, 404, 260), 250),
    ['seen half way', async () => { const a = await there(d); const p = d.draw(finger(W - 1, W - 90, 400, 402, 350), 1500, 8); await nap(1200); await d.shot('half'); await p; await nap(900); return [a, await d.js(V)]; }],
  ];
};
