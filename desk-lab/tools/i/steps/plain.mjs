// The same finger on a page of nothing but words, in the system's own Safari: is what a rest on a handle does the system's own?
import { nap } from '../tools/drive.mjs';
import { WORD, pull, seen, sel } from './sel.mjs';
const T = '.t';
const held = async (d) => { for (let i = 0; i < 3 && (await sel(d)).n; i++) { await d.tap(200, 60); await nap(700); } await nap(600); const p = await d.js(WORD(T, .5, .45)); return seen(d, () => d.press(p.x, p.y, 900)); };
const one = (d, which, rest, dx, dy) => async () => { await held(d); await nap(400); const a = await d.js('return scrollY'), r = await pull(d, which, [[dx, dy, 700]], 250, rest); await d.shot(`plain-${rest}`); return { from: r.from, to: r.to, scrolled: Math.round(await d.js('return scrollY') - a), ev: r.w.ev }; };
export default (d) => [['the page', async () => { await d.session(); await nap(1500); await d.place(); await d.js('scrollTo(0, 900); return 1'); await nap(800); await d.shot('plain'); return d.js('return [innerWidth, innerHeight, navigator.userAgent.slice(0, 60)]'); }],
  ...[20, 90, 150, 220, 350, 700].map((ms) => [`the end, ${ms} ms at rest, down`, one(d, 'end', ms, -40, 90)]),
  ...[20, 150, 300].map((ms) => [`the end, ${ms} ms at rest, along the line`, one(d, 'end', ms, -90, 4)]),
  ...[20, 150, 300].map((ms) => [`the beginning, ${ms} ms at rest, up`, one(d, 'start', ms, 40, -90)])];
