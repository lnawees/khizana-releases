// RDR-11: what the program marks as the words being read, frame by frame, while a finger scrolls a book and its PDF is opened and shut:
// where one letter stands, and what is marked, whenever either changes.
import fs from 'node:fs';
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
import { letters } from './fine.mjs';

const BYS = (process.env.BYS || '260,180,320,90').split(',').map(Number);
const book = (title, f) => `const { api } = await import('/js/api.js'); const s = await api('add_book', { book: { title: '${title}', authors: ['مؤلف'], editors: [], category: 'العقائد', also: [], publisher: null, year: null, edition: null, remarks: null, cover: null }, paths: ['${f}'], keep_pdf: true }); return s.book ?? s.id`;
export default (d) => {
  let P;
  const watch = (o) => d.js(`const { spotMoved, wordsHeld } = await import('/js/reader.js'), { S } = await import('/js/state.js'); const l = window.kzM = [], t0 = performance.now(); window.kzMon = true; let last = '';
    (function look() { if (!window.kzMon) return; const m = document.querySelector('[data-keep="main"]'); if (m) { const top = m.getBoundingClientRect().top, w = wordsHeld(), f = S.reader?.flow, now = [Math.round(m.scrollTop * 10) / 10, Math.round(10 * (spotMoved(m, { idx: '12', o: ${o}, k: 'o', y: 0 }) - top)) / 10, w ? w.page + ':' + w.o + '@' + Math.round(w.y * 10) / 10 : '-', m.clientWidth, f ? f.from + '-' + f.to : '']; const s = JSON.stringify(now); if (s !== last) { last = s; l.push([Math.round(performance.now() - t0), ...now]); } } requestAnimationFrame(look); })(); return 1`);
  const told = () => d.js(`window.kzMon = false; return window.kzM`);
  // (a glide is told by its first and last frames)
  const say = (l) => l.filter((x, i) => i < 2 || i > l.length - 26).map((x) => x.join(' ')).join('\n       ');
  return [
    ['Khizana, on its side', async () => { await d.open(); await d.turn('LANDSCAPE'); await nap(1800); await d.place(); await past(d); return d.js('return [innerWidth, innerHeight, devicePixelRatio]'); }],
    ['a book', async () => { fs.writeFileSync('/tmp/letters40.pdf', letters(40)); P = await d.js(book('كتاب معه نسخته', '/tmp/letters40.pdf')); return P; }],
    ...BYS.map((by) => [`scrolled ${by} px, its PDF opened and shut`, async () => {
      await d.js(`const { S } = await import('/js/state.js'), { actions } = await import('/js/actions.js'), { openBook } = await import('/js/reader.js'); S.dialog = null; if (!S.scroll) await actions.scrollmode(document.createElement('b')); await openBook(${P}, 0, 12, null, { fresh: true }); return 1`); await nap(1500);
      await watch(540); await d.draw([[700, 560], [700, 560 - by, 260]], 220); await nap(2200); const a = await told();
      await watch(540); await d.tapOn('[data-act=pdf]'); await nap(2600); const b = await told();
      await watch(540); await d.tapOn('[data-act=pdf]'); await nap(2000); const c = await told();
      return `\n  ms scrollTop y540 marked width pages\n  the finger:\n       ${say(a)}\n  the PDF opened:\n       ${say(b)}\n  shut:\n       ${say(c)}`;
    }]),
  ];
};
