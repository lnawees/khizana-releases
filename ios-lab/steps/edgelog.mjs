// What the page hears of a finger drawn in from the edge.
import { nap } from '../tools/drive.mjs';
import { EAR, past, toHome } from './look.mjs';
import { finger } from './edge.mjs';

const V = `return document.querySelector('main')?.className`;
const there = async (d) => { await toHome(d); await nap(300); await d.tapOn('[data-act=allbooks]'); await nap(1900); return d.js(V); };
const one = (d, name, path, rest = 0, first = 8) => [name, async () => { await there(d); await d.js(EAR); await d.draw(path, rest, first); await nap(1000); return [await d.js(V), await d.js('return __ev.filter((e) => !e.startsWith("dom"))')]; }];
export default (d) => [
  ['home', async () => { await d.open(); await d.place(); await past(d); return 1; }],
  one(d, 'held 8', finger(401, 200, 400, 410, 300)),
  one(d, 'held 60', finger(401, 200, 400, 410, 300), 0, 60),
  one(d, 'held 150', finger(401, 200, 400, 410, 300), 0, 150),
  one(d, 'three points, held 60', [[401.5, 400], [396, 400, 60], [380, 400, 60], [140, 404, 300]], 80, 60),
  one(d, 'three points, held 8', [[401.5, 400], [396, 400, 60], [380, 400, 60], [140, 404, 300]], 80, 8),
  one(d, 'from the middle', finger(300, 100, 400, 410, 300)),
];
