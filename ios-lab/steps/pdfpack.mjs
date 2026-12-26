// PERF-4: every page of a PDF that is drawn is kept as a picture (pdfview.js keepPic). What that costs the page here: how long the canvas' own
// `toBlob` holds it, how large the pictures are, and the same page packed by a worker instead.
import { nap } from '../tools/drive.mjs';
import { past, toHome } from './look.mjs';
import { toBook } from './reader.mjs';

const PATCH = `const W = new Worker(URL.createObjectURL(new Blob(['onmessage = async ({ data: [k, b, t, q] }) => { let o = null, e = ""; const t0 = performance.now(); try { const c = new OffscreenCanvas(b.width, b.height); c.getContext("2d").drawImage(b, 0, 0); o = await c.convertToBlob({ type: t, quality: q }); } catch (x) { e = String(x); } b.close(); postMessage([k, o, Math.round(performance.now() - t0), e]); }'], { type: 'text/javascript' })));
  const L = window.__pp = [], wait = new Map(); let n = 0; W.onmessage = ({ data }) => { wait.get(data[0])?.(data); wait.delete(data[0]); };
  const beside = (c, t, q) => { const t0 = performance.now(); return createImageBitmap(c).then((b) => { const t1 = performance.now(); return new Promise((ok) => { wait.set(++n, (d) => ok([t, Math.round(t1 - t0), d[2], Math.round((d[1]?.size || 0) / 1024), d[1]?.type, d[3]])); W.postMessage([n, b, t, q], [b]); }); }, (e) => ['bitmap: ' + e]); };
  const was = HTMLCanvasElement.prototype.toBlob;
  HTMLCanvasElement.prototype.toBlob = function (f, t, q) { const o = [this.width + '×' + this.height, t]; L.push(o); const c = this; (async () => { if (L.length <= 6) { o.push(await beside(c, 'image/jpeg', 0.9), await beside(c, 'image/png')); } const t0 = performance.now(); was.call(c, (b) => { o.push('own: held ' + o.held + ' ms, came after ' + Math.round(performance.now() - t0) + ', ' + Math.round((b?.size || 0) / 1024) + ' KB ' + b?.type); f(b); }, t, q); o.held = Math.round(performance.now() - t0); })(); }; return 1`;
export default (d) => [
  ['the book', async () => { await d.open(); await d.place(); await past(d); await toHome(d); return toBook(d, 'البحث'); }],
  ['its PDF', async () => { if (!(await d.js(`return document.body.classList.contains('mbars')`))) { await d.tap(200, 420); await nap(700); } await d.js(PATCH); await d.tapOn('[data-act=rpdf]'); await nap(1500); await d.shot('pdf'); return d.js(`return [!!document.querySelector('.pdfbody'), document.querySelector('.overlay')?.innerText.slice(0, 80)]`); }],
  ['opened', async () => { if (!(await d.js(`return !!document.querySelector('.pdfbody')`))) { await d.tapOn('.rpdfsheet [data-act]'); await nap(3000); } await d.shot('pdf-2'); return d.js('return JSON.stringify(window.__pp)'); }],
  ['four flicks', async () => { for (let i = 0; i < 4; i++) { await d.draw([[300, 820], [305, 300, 90]]); await nap(900); } await nap(5000); return d.js('return JSON.stringify(window.__pp)'); }],
];
