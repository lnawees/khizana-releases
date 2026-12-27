// WIN-7, KLIB-15: an iPad on its side, a book with its PDF beside it: left for another window and come back to, three times, the other window closed,
// the iPad turned upright and back, larger letters chosen in the other window, the PDF closed: the same words at the same height, every time.
import fs from 'node:fs';
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
import { letters } from './fine.mjs';

const NOW = `const { S } = await import('/js/state.js'), { readSpot } = await import('/js/reader.js'), m = document.querySelector('[data-keep="main"]'), w = S.view === 'reader' && m ? readSpot(m) : null, i = [...document.querySelectorAll('[data-p="jump"]')].find((x) => x.offsetParent);
  return { read: S.reader?.idx, page: w ? +w.idx : null, o: w?.o ?? null, k: w?.k, exact: w ? w.y - m.getBoundingClientRect().top : null, y: w ? Math.round(w.y - m.getBoundingClientRect().top) : null, pdf: i ? +i.value.replace(/[٠-٩]/g, (c) => c.charCodeAt(0) - 0x660) : 0, w: m?.clientWidth, n: m?.querySelectorAll('article[data-pidx]').length }`;
/** How far (px) the letter marked in `a` stands from where it stood, however the lines fall now. */
const MOVED = (a) => `const { spotMoved } = await import('/js/reader.js'), m = document.querySelector('[data-keep="main"]'); return Math.round(10 * spotMoved(m, { idx: '${a.page}', o: ${a.o}, k: '${a.k}', y: ${a.exact} + m.getBoundingClientRect().top })) / 10`;
const book = (title, f, more = '') => `const { api } = await import('/js/api.js'); const s = await api('add_book', { book: { title: '${title}', authors: ['مؤلف'], editors: [], category: 'العقائد', also: [], publisher: null, year: null, edition: null, remarks: null, cover: null }, paths: ['${f}']${more} }); return s.book ?? s.id`;
let P, B;
export default (d) => {
  const was = []; // (every place told at the end)
  const other = () => d.js(`const { W, show, openInWindow } = await import('/js/windows.js'), { openBook } = await import('/js/reader.js'); if (W.list.length > 1) show(W.list[1].id); else await openInWindow({ title: '…', book: ${B}, open: () => openBook(${B}, 0, 5, null, { fresh: true }) }); return W.list.length`).then(() => nap(900));
  const home = (shut = false) => d.js(`const { W, show, closeWin } = await import('/js/windows.js'), o = W.list[1]; show(W.list[0].id); if (${shut}) closeWin(o); return 1`).then(() => nap(1500));
  const letter = (v) => d.js(`const e = document.createElement('b'); e.dataset.v = ${v}; (await import('/js/actions.js')).actions.size(e); return 1`).then(() => nap(700));
  // (looked at once it rests: a lab's Mac may be so busy that a second and a half are not enough for a window to be drawn)
  const rested = async () => { let l = null, same = 0; for (let i = 0; i < 40 && same < 4; i++) { const t = JSON.stringify(await d.js(NOW)); same = t === l ? same + 1 : 0; l = t; await nap(220); } return JSON.parse(l); };
  const same = async (what, a, off = 3, pdf = true) => { const b = await rested(), by = await d.js(MOVED(a)); was.push([what, b.page, b.o, b.y, `by ${by}`, b.pdf]); if (b.read !== a.read || Math.abs(by) > off || (pdf && b.pdf !== b.read + 1)) { await d.shot('beside-bad'); throw new Error(`${what}, moved by ${by}: ${JSON.stringify(a)} then ${JSON.stringify(b)}`); } return b; };
  const walk = async (flow, by) => {
    await d.js(`const { S } = await import('/js/state.js'), { actions } = await import('/js/actions.js'), { openBook } = await import('/js/reader.js'); S.dialog = null; if (S.scroll !== ${flow}) await actions.scrollmode(document.createElement('b')); await openBook(${P}, 0, 12, null, { fresh: true }); return 1`); await nap(1500);
    // (read on by a finger, and rested)
    if (by) { await d.draw([[700, 560], [700, 560 - by, 260]], 220); await nap(2900); } // (the tail of a glide goes on for two seconds, a px at a time)
    if ((await d.js(NOW)).pdf) { await d.tapOn('[data-act=pdf]'); await nap(1800); } // (left open by the walk before)
    const first = await rested(); was.push([`${flow ? 'flow' : 'page'} ${by}`, first.page, first.o, first.y]);
    await d.tapOn('[data-act=pdf]'); await nap(2600);
    const a = await same('the PDF opened', first, flow ? 4 : 40);
    for (const k of [1, 2, 3]) { await other(); await home(); await same(`another window and back, ${k}`, a); }
    if (flow) { await d.turn('PORTRAIT'); await nap(1800); await d.turn('LANDSCAPE'); await nap(2200); await same('turned upright and back', a, 6); }
    await other(); await letter(6); await home(); await same('larger letters chosen in the other', a, flow ? 5 : 40); await other(); await letter(-6); await home(); await same('and the size before', a, 5);
    // (RDR-11: chosen in the book itself)
    await letter(4); await same('larger letters chosen here', a, flow ? 5 : 60); await letter(4); await same('and larger', a, flow ? 5 : 60); await letter(-8); await same('and the size before', a, 5);
    await other(); await home(true); await same('the other closed', a, 5);
    await d.tapOn('[data-act=pdf]'); await nap(1500); await same('the PDF closed', first, 5, false);
    return was.splice(0).map((x) => x.join(' ')).join(' | ');
  };
  return [
    ['Khizana, on its side', async () => { await d.open(); await d.turn('LANDSCAPE'); await nap(1800); await d.place(); await past(d); return d.js('return [innerWidth, innerHeight, devicePixelRatio]'); }],
    ['two books', async () => { fs.writeFileSync('/tmp/letters40.pdf', letters(40)); P = await d.js(book('كتاب معه نسخته', '/tmp/letters40.pdf', ', keep_pdf: true')); B = await d.js(book('كتاب آخر', '/tmp/letters40.pdf')); return [P, B]; }],
    ...[[true, 0], [true, 260], [false, 0], [false, 120]].map(([flow, by]) => [`read ${flow ? 'by scrolling' : 'page by page'}, ${by} px on`, () => walk(flow, by)]),
    ['left upright', async () => { await d.shot('beside'); await d.js(`const { S } = await import('/js/state.js'), { actions } = await import('/js/actions.js'); if (!S.scroll) await actions.scrollmode(document.createElement('b')); return 1`); await d.turn('PORTRAIT'); await nap(1500); return 1; }],
    // (a walk that opens «a book» after this one finds the library's, not these)
    ['their books taken out', () => d.js(`const { S, home, refreshLibrary } = await import('/js/state.js'), { api } = await import('/js/api.js'); home({ ask: false }); for (const id of [${P}, ${B}]) await api('delete_book', { id, marks: true }); await refreshLibrary(); return S.books.length`)],
  ];
};
