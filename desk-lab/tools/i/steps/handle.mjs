// The end of a choice taken by its handle: how long the finger may rest on it before it moves, and which way it then goes.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
import { TEXT, book, hold, letGo, pull, sel } from './sel.mjs';
const one = (d, which, rest, dx, dy) => async () => { await letGo(d); await nap(700); await hold(d, TEXT, .5, .45); await nap(400); const a = await d.js('return scrollY'), r = await pull(d, which, [[dx, dy, 700]], 250, rest); return { from: r.from, to: r.to, scrolled: Math.round(await d.js('return scrollY') - a), under: r.w.under, back: r.w.back, bar: r.w.bar, up: r.w.up }; };
export default (d) => [['the book', async () => { await d.open(); await d.place(); await past(d); await book(d, true, 6); return 1; }],
  ...[20, 90, 150, 220, 350, 700].map((ms) => [`the end, ${ms} ms at rest, down`, one(d, 'end', ms, -40, 90)]),
  ...[20, 150, 300].map((ms) => [`the end, ${ms} ms at rest, along the line`, one(d, 'end', ms, -90, 4)]),
  ...[20, 150, 300].map((ms) => [`the beginning, ${ms} ms at rest, up`, one(d, 'start', ms, 40, -90)])];
