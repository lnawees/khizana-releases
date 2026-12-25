// The PDF of a print: brought, read by a finger, made bigger by two, by a double tap; the page of the text beside it.
import { nap } from '../tools/drive.mjs';
import { LOOK, follow } from './look.mjs';
import { toBook } from './reader.mjs';

const BODY = '.pdfbody';
const P = `const b = document.querySelector('.pdfbody'), p = document.querySelector('.pdfpages'); return { bar: document.querySelector('.pdfbar')?.innerText.replace(/\\s+/g, ' ').slice(0, 80), top: b && Math.round(b.scrollTop), left: b && Math.round(b.scrollLeft), h: b && b.scrollHeight, w: b && [b.clientWidth, b.scrollWidth], msg: document.querySelector('.pdfmsg')?.innerText.slice(0, 100), pics: [...document.querySelectorAll('.pdfpages img, .pdfpages canvas')].map((i) => [i.tagName, i.naturalWidth || i.width, Math.round(i.getBoundingClientRect().width)]).slice(0, 5), zoom: visualViewport.scale }`;
export default (d) => [
  ['a book', async () => { const ms = await toBook(d); return ms; }],
  ['its PDF', async () => { if (!(await d.js(`return document.body.classList.contains('mbars')`))) { await d.tap(200, 420); await nap(700); } await d.tapOn('[data-act=rpdf]'); await nap(1500); await d.shot('sheet'); return d.js(LOOK); }],
  ['brought', async () => { const t = Date.now(); await d.tapOn('[data-act=rpdfdl], [data-act=pdf], [data-act=pdftoggle], [data-act=pdfopen]'); await nap(1200); await d.shot('coming'); const way = []; for (;;) { const s = await d.js(`return [...document.querySelectorAll('.overlay')].map((e) => e.innerText.replace(/\\s+/g, ' ').slice(0, 160)).join(' | ')`); if (s !== way.at(-1)?.[1]) way.push([Date.now() - t, s]); if (!/%|جار|يُنزَّل|م\\.ب من/.test(s) && Date.now() - t > 5e3 || Date.now() - t > 100e3) break; await nap(400); } await d.shot('here'); return [way.length, way.at(0), way.at(-1)]; }],
  ['opened', async () => { const l = await d.js(LOOK); await d.tapOn('.overlay [data-act=pdfopen], .overlay [data-act=pdfmatch], .overlay [data-act=pdfshow], .overlay [data-act=rpdfopen]').catch(() => {}); await nap(2500); await d.shot('pdf'); return [l.acts, await d.js(P)]; }],
  ['down slowly', () => follow(d, () => d.draw([[200, 600], [205, 300, 600]], 200), { css: BODY, rest: 700 })],
  ['flicks down', () => follow(d, async () => { for (let i = 0; i < 6; i++) { await d.draw([[200, 620], [205, 200, 90]]); await nap(250); } }, { css: BODY, rest: 3000 })],
  ['sharp again', async () => { await nap(800); await d.shot('far'); return d.js(P); }],
  ['bigger by two fingers', async () => { await d.pinch(200, 400, 40, 130, 500); await nap(1500); await d.shot('pinched'); return d.js(P); }],
  ['moved about', () => follow(d, () => d.draw([[200, 500], [280, 300, 300]]), { css: BODY, rest: 1500 })],
  ['smaller by two fingers', async () => { await d.pinch(200, 400, 140, 40, 500); await nap(1500); await d.shot('back'); return d.js(P); }],
  ['a double tap', async () => { await d.tap(200, 400); await d.tap(200, 400); await nap(1300); await d.shot('double'); return d.js(P); }],
];
