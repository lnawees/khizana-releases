// The PDF of a print: brought, read by a finger, made bigger by two, by a double tap; the page of the text beside it.
import { nap } from '../tools/drive.mjs';
import { LOOK, follow, past } from './look.mjs';
import { toBook } from './reader.mjs';

const BODY = '.pdfbody';
const P = `const b = document.querySelector('.pdfbody'), p = document.querySelector('.pdfpages'); return { bar: document.querySelector('.pdfbar')?.innerText.replace(/\\s+/g, ' ').slice(0, 80), top: b && Math.round(b.scrollTop), left: b && Math.round(b.scrollLeft), h: b && b.scrollHeight, w: b && [b.clientWidth, b.scrollWidth], msg: document.querySelector('.pdfmsg')?.innerText.slice(0, 100), pics: [...document.querySelectorAll('.pdfpages img, .pdfpages canvas')].map((i) => [i.tagName, i.naturalWidth || i.width, Math.round(i.getBoundingClientRect().width)]).slice(0, 5), zoom: visualViewport.scale }`;
const OV = `return [...document.querySelectorAll('.overlay')].map((e) => e.innerText.replace(/\\s+/g, ' ').slice(0, 200)).join(' | ')`;
/** What the words of `code` say, each time they change, until `done` says so. */
async function telling(d, code, done, most = 90e3) {
  const t = Date.now(), way = [];
  for (;;) { const s = await d.js(code); if (s !== way.at(-1)?.[1]) way.push([Date.now() - t, s]); if (done(s) || Date.now() - t > most) return way; await nap(250); }
}
export default (d) => [
  ['a link opens the book’s window', async () => { await d.open(); await d.place(); await past(d); d.sim('openurl', '$', 'khizana://book/10004'); console.log(`     asked: ${await d.allow(6e3)}`); const t = Date.now(); await d.until(`return document.querySelector('.overlay')?.innerText.includes('البحث')`, 20e3); const ms = Date.now() - t; await nap(900); await d.shot('link'); return [ms, await d.js(OV)]; }],
  ['the book brought', async () => { await d.tapOn('[data-act=netaddall]'); const w = await telling(d, OV, (s) => /اقرأ|افتح الكتاب|اكتمل/.test(s), 60e3); await d.shot('brought'); return w.slice(-4); }],
  ['opened', async () => { const ms = await toBook(d, 'البحث'); return ms; }],
  ['its PDF', async () => { if (!(await d.js(`return document.body.classList.contains('mbars')`))) { await d.tap(200, 420); await nap(700); } await d.tapOn('[data-act=rpdf]'); await nap(1500); await d.shot('sheet'); return d.js(LOOK); }],
  ['brought', async () => { await d.tapOn('[data-act=rpdfdl]'); await nap(900); await d.shot('coming'); const w = await telling(d, OV, (s) => !/٪|%|جار|بانتظار|ينتظر/.test(s), 100e3); await d.shot('here'); return [w.length, ...w.slice(0, 3), ...w.slice(-3)]; }],
  ['the reader with it', async () => { await d.tap(200, 30); await nap(900); if (!(await d.js(`return document.body.classList.contains('mbars')`))) { await d.tap(200, 420); await nap(700); } await d.tapOn('[data-act=rpdf]'); await nap(1200); await d.shot('sheet-2'); const l = await d.js(LOOK); await d.tapOn('.rpdfsheet [data-act]'); await nap(3000); await d.shot('pdf'); return [l.acts, await d.js(P)]; }],
  ['down slowly', () => follow(d, () => d.draw([[200, 600], [205, 300, 600]], 200), { css: BODY, rest: 700 })],
  ['flicks down', () => follow(d, async () => { for (let i = 0; i < 6; i++) { await d.draw([[200, 620], [205, 200, 90]]); await nap(250); } }, { css: BODY, rest: 3000 })],
  ['sharp again', async () => { await nap(800); await d.shot('far'); return d.js(P); }],
  ['bigger by two fingers', async () => { await d.pinch(200, 400, 40, 130, 500); await nap(1500); await d.shot('pinched'); return d.js(P); }],
  ['moved about', () => follow(d, () => d.draw([[200, 500], [280, 300, 300]]), { css: BODY, rest: 1500 })],
  ['smaller by two fingers', async () => { await d.pinch(200, 400, 140, 40, 500); await nap(1500); await d.shot('back'); return d.js(P); }],
  ['a double tap', async () => { const a = await d.js(P); await d.double(200, 400); await nap(1300); await d.shot('double'); const b = await d.js(P); await d.double(200, 400); await nap(1300); return [a, b, await d.js(P)]; }],
];
