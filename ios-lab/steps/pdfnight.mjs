// A PDF thrown by day and by night («الوضع الليلي» turns its pages' colours over by a filter): whether the night costs frames.
import fs from 'node:fs';
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
import { letters } from './fine.mjs';

const thrown = async (d) => {
  await d.js(`document.querySelector('.pdfbody').scrollTop = 0; return 1`); await nap(900);
  await d.js(`const F = window.__f = { on: true, a: [] }; const s = () => { F.a.push([Math.round(performance.now()), Math.round(document.querySelector('.pdfbody').scrollTop)]); if (F.on) requestAnimationFrame(s); }; s(); return 1;`);
  const [w, h] = await d.js('return [innerWidth, innerHeight]');
  for (let i = 0; i < 5; i++) { await d.draw([[w / 2, h * 0.8], [w / 2 + 5, h * 0.25, 80]]); await nap(500); }
  await nap(2200);
  const a = await d.js('__f.on = false; return __f.a'), gaps = a.slice(1).map((x, i) => x[0] - a[i][0]);
  return { to: a.at(-1)[1], frames: a.length, over34: gaps.filter((x) => x > 34).length, over100: gaps.filter((x) => x > 100).length, longest: Math.max(...gaps) };
};
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); return d.js('return [innerWidth, innerHeight, devicePixelRatio]'); }],
  ['a PDF of sixty pages', async () => {
    fs.writeFileSync('/tmp/letters60.pdf', letters(60));
    const book = { title: 'كتاب من ستين صفحة', authors: ['مؤلف'], editors: [], category: 'العقائد', also: [], publisher: null, year: null, edition: null, remarks: null, cover: null };
    const id = await d.js(`const { api } = await import('/js/api.js'); const s = await api('add_book', { book: ${JSON.stringify(book)}, paths: ['/tmp/letters60.pdf'], keep_pdf: true }); return s.book ?? s.id`);
    await d.js(`const { S } = await import('/js/state.js'); S.dialog = null; const pdf = await import('/js/pdfview.js'); pdf.close(); const { openBook } = await import('/js/reader.js'); await openBook(${id}, 0, 0, null, { fresh: true }); pdf.open(S.reader); return 1`);
    await nap(3000); return id;
  }],
  ['by day', () => thrown(d)],
  ['by day again', () => thrown(d)],
  ['by night', async () => { await d.js(`const { actions } = await import('/js/actions.js'); actions.night(document.createElement('b'), {}); return 1`); await nap(1500); const r = await thrown(d); await d.shot('pdfnight'); return [await d.js('return document.body.className'), r]; }],
  ['by night again', () => thrown(d)],
  ['made bigger by night', async () => { const [w, h] = await d.js('return [innerWidth, innerHeight]'); await d.double(w * 0.6, h * 0.3); await nap(1600); await d.shot('pdfnight-big'); return d.js(`const f = document.querySelector('canvas.fine'); return f && [f.width, f.height]`); }],
  ['day again', () => d.js(`const { actions } = await import('/js/actions.js'); actions.night(document.createElement('b'), {}); return document.body.className`)],
];
