// A double tap back in a PDF: does it stay at its page? Every place the page sets and every place it is told of, written down; one way of setting it
// after another.   WAYS=as,once,again,first   TAPS=6   PAGE=12
import fs from 'node:fs';
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
import { letters } from './fine.mjs';

const WAYS = (process.env.WAYS || 'as,once,again,first').split(','), TAPS = +(process.env.TAPS || 6), PAGE = +(process.env.PAGE || 12);
const HOOK = (way) => `const b = document.querySelector('.pdfbody'), P = Element.prototype, T = Object.getOwnPropertyDescriptor(P, 'scrollTop'), L = Object.getOwnPropertyDescriptor(P, 'scrollLeft');
  const J = window.__j = { a: [], t0: performance.now() }, at = () => Math.round(performance.now() - J.t0), way = '${way}'; let y = null;
  delete b.scrollTop; delete b.scrollLeft;
  Object.defineProperty(b, 'scrollTop', { configurable: true, get() { return y ?? T.get.call(b); }, set(v) { const was = T.get.call(b);
    if (way === 'once') { y = v; return; }
    T.set.call(b, v); J.a.push([at(), 'top', Math.round(was), Math.round(v), Math.round(T.get.call(b)), b.scrollHeight]);
    if (way === 'again') { let n = 0; const go = () => { const now = T.get.call(b); if (Math.abs(now - v) > 2) { J.a.push([at(), 'again', Math.round(now)]); T.set.call(b, v); } if (++n < 6) requestAnimationFrame(go); }; requestAnimationFrame(go); } } });
  Object.defineProperty(b, 'scrollLeft', { configurable: true, get() { return L.get.call(b); }, set(v) {
    if (way === 'once' && y != null) { const t = y; y = null; P.scrollTo.call(b, { left: v, top: t, behavior: 'instant' }); J.a.push([at(), 'both', Math.round(v), Math.round(t), Math.round(T.get.call(b)), b.scrollHeight]); return; }
    const was = L.get.call(b); L.set.call(b, v); J.a.push([at(), 'left', Math.round(was), Math.round(v), Math.round(L.get.call(b)), Math.round(T.get.call(b))]); } });
  if (!b.__ev) { b.__ev = 1; b.addEventListener('scroll', () => window.__j.a.push([Math.round(performance.now() - window.__j.t0), 'ev', Math.round(T.get.call(b)), Math.round(L.get.call(b))]), { passive: true }); }
  return 1`;
const TAP = `const J = window.__j; J.a.length = 0; J.t0 = performance.now(); document.querySelector('.pdfpages').dispatchEvent(new MouseEvent('dblclick', { bubbles: true, clientX: innerWidth * 0.6, clientY: innerHeight * 0.35 })); return 1`;
const SEE = `const y = innerHeight * 0.35, g = [...document.querySelectorAll('.pdfpages .pg')].filter((p) => { const r = p.getBoundingClientRect(); return r.top < innerHeight - 60 && r.bottom > 120; }).map((p) => p.querySelector('.pgn')?.textContent + ':' + Math.round(p.getBoundingClientRect().top)); return { page: document.querySelector('.pdfbar input, .pdfbar .pdfpg')?.value ?? '', in: g, top: Math.round(document.querySelector('.pdfbody').scrollTop), log: window.__j.a.slice(0, 14) }`;
let id;
const openAt = (d) => d.js(`const { S } = await import('/js/state.js'); S.dialog = null; const pdf = await import('/js/pdfview.js'); pdf.close(); const { openBook } = await import('/js/reader.js'); await openBook(${id}, 0, ${PAGE}, null, { fresh: true }); pdf.open(S.reader); return 1`);
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); return d.js('return [innerWidth, innerHeight, devicePixelRatio]'); }],
  ['a PDF of forty pages', async () => {
    fs.writeFileSync('/tmp/letters40.pdf', letters(40));
    const book = { title: 'كتاب من أربعين صفحة', authors: ['مؤلف'], editors: [], category: 'العقائد', also: [], publisher: null, year: null, edition: null, remarks: null, cover: null };
    id = await d.js(`const { api } = await import('/js/api.js'); const s = await api('add_book', { book: ${JSON.stringify(book)}, paths: ['/tmp/letters40.pdf'], keep_pdf: true }); return s.book ?? s.id`);
    return id;
  }],
  ...WAYS.flatMap((way) => [
    [`${way}: at page ${PAGE}`, async () => { await openAt(d); await nap(2500); await d.js(HOOK(way)); return d.js(SEE); }],
    ...Array.from({ length: TAPS }, (_, i) => [`${way}: tap ${i + 1}, ${i % 2 ? 'back' : 'in'}`, async () => { await d.js(TAP); await nap(1100); const s = await d.js(SEE); if (i % 2) await d.shot(`${way}-${i + 1}`); return s; }]),
  ]),
];
