// Long presses: a book's cover, an online book, the mushaf's verse; what they open stays when the finger leaves.
import { nap } from '../tools/drive.mjs';
import { LOOK, follow, past } from './look.mjs';

const SHOWN = `return { menus: [...document.querySelectorAll('.menu, .ctx, .overlay, .sheet')].filter((e) => e.getClientRects().length).map((e) => e.className + ': ' + e.innerText.replace(/\\s+/g, ' ').slice(0, 160)), sel: String(getSelection()).slice(0, 40), ticks: document.querySelectorAll('.on, [aria-pressed=true]').length }`;
export default (d) => [
  ['my books', async () => { await d.open(); await d.place(); await past(d); await d.tapOn('[data-act=drawer]'); await nap(800); await d.tapOn('[data-act=mybooks]'); await nap(1300); return d.js(SHOWN); }],
  ['hold a cover', async () => { await d.pressOn('main [data-act=open]', '', 800); await nap(900); await d.shot('cover-held'); return d.js(SHOWN); }],
  ['put it back', async () => { await d.js(`return document.body.className`); const x = await d.js(LOOK); return x.acts; }],
  ['home, the mushaf', async () => { await d.open(); await d.place(); await past(d); await d.tapOn('[data-act=homeklib]', 'القرآن'); await nap(2500); await d.shot('mushaf'); return d.js(LOOK); }],
];
