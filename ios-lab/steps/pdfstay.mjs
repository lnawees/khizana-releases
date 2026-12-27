// A PDF of forty pages on an iPad: after the arrow of the next page, a double tap in and back stays at its page, every time.   ROUNDS=8
import fs from 'node:fs';
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
import { letters } from './fine.mjs';

const ROUNDS = +(process.env.ROUNDS || 8);
const TAP = (x = 0.6, y = 0.35) => `document.querySelector('.pdfpages').dispatchEvent(new MouseEvent('dblclick', { bubbles: true, clientX: innerWidth * ${x}, clientY: innerHeight * ${y} })); return 1`;
const AT = `const r = document.querySelector('.pdfbody').getBoundingClientRect(), y = r.top + r.height * 0.35, g = [...document.querySelectorAll('.pdfpages .pg')].find((p) => { const q = p.getBoundingClientRect(); return q.top <= y && q.bottom + 14 > y; }); const q = g?.getBoundingClientRect(); return g ? [+g.querySelector('.pgn').textContent.replace(/[٠-٩]/g, (c) => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)), Math.round(q.top), Math.round(q.left), Math.round(q.width), g.querySelector('img, canvas') ? 1 : 0, Math.round(document.querySelector('.pdfbody').scrollTop)] : [0, 0, 0, 0, 0, Math.round(document.querySelector('.pdfbody').scrollTop)]`;
const ARROW = `const b = document.querySelector('.pdfbar [data-p="next"], .pdfbar [data-p="fwd"]') || [...document.querySelectorAll('.pdfbar button')].find((x) => /التالية/.test(x.getAttribute('aria-label') || x.title || '')); if (!b) return 'no arrow'; b.click(); return 1`;
let id;
const openAt = (d, n) => d.js(`const { S } = await import('/js/state.js'); S.dialog = null; const pdf = await import('/js/pdfview.js'); pdf.close(); const { openBook } = await import('/js/reader.js'); await openBook(${id}, 0, ${n}, null, { fresh: true }); pdf.open(S.reader); return 1`);
const round = async (d, i, quick) => {
  await openAt(d, 6 + 3 * i); await nap(1800);
  const arrow = await d.js(ARROW); await nap(quick ? 120 : 1100);
  const a = await d.js(AT); await d.js(TAP()); await nap(1000);
  const b = await d.js(AT);
  // (how long until it is at its size again, told by the page itself)
  await d.js(`const b = document.querySelector('.pdfbody'), y = b.scrollTop, t0 = performance.now(); window.__back = 0; const f = () => { if (!document.querySelector('.pdfpages').style.transform && b.scrollTop !== y) window.__back = Math.round(performance.now() - t0); else if (performance.now() - t0 < 4000) setTimeout(f, 10); }; setTimeout(f, 30); ${TAP()}`);
  for (let i = 0; i < 30 && !(await d.js('return window.__back')); i++) await nap(100);
  await nap(400); const c = await d.js(AT), back = await d.js('return window.__back'); c.push(back);
  return { arrow, a, b, c, stays: back > 0 && (quick ? b[0] === c[0] : a[0] === c[0] && Math.abs(a[1] - c[1]) < 40) };
};
export default (d) => [
  ['Khizana', async () => { await d.open(); if (process.env.WIDE) { await d.turn('LANDSCAPE'); await nap(1800); } await d.place(); await past(d); return d.js('return [innerWidth, innerHeight, devicePixelRatio]'); }],
  ['a PDF of forty pages', async () => {
    fs.writeFileSync('/tmp/letters40.pdf', letters(40));
    const book = { title: 'كتاب من أربعين صفحة', authors: ['مؤلف'], editors: [], category: 'العقائد', also: [], publisher: null, year: null, edition: null, remarks: null, cover: null };
    id = await d.js(`const { api } = await import('/js/api.js'); const s = await api('add_book', { book: ${JSON.stringify(book)}, paths: ['/tmp/letters40.pdf'], keep_pdf: true }); return s.book ?? s.id`); return id;
  }],
  ...[false, true].map((quick) => [`${quick ? 'a double tap while the arrow still leads' : 'the arrow, then a double tap in and back'}, ${ROUNDS} times`, async () => {
    const all = []; for (let i = 0; i < ROUNDS; i++) all.push(await round(d, i, quick));
    const bad = all.filter((x) => !x.stays); if (bad.length) await d.shot('stay-bad');
    const out = JSON.stringify({ stays: all.length - bad.length, of: all.length, all: all.map((x) => [x.arrow, x.a, x.b, x.c]) });
    if (bad.length) throw new Error(out); return out;
  }]),
  ...(process.env.WIDE ? [['left upright', async () => { await d.shot('stay-wide'); await d.turn('PORTRAIT'); await nap(1500); return 1; }]] : []),
];
