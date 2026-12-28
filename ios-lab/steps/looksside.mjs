// RDR-38 on a tablet held on its side: each look thrown by a thumb, how many frames are late beside «كتاب»'s, and a PDF beside a page of each.
import { nap } from '../tools/drive.mjs';
import { follow } from './look.mjs';
import { flowing, toBook } from './reader.mjs';

const MAIN = '[data-keep=main]';
export default (d) => {
  const put = (v) => d.js(`const { S } = await import('/js/state.js'); S.look = '${v}'; (await import('/js/printpage.js')).lookLetters('${v}'); (await import('/js/app.js')).render(); await new Promise((f) => setTimeout(f, 900)); return document.querySelector('${MAIN} article.paper').className`);
  const flicks = async () => { const [w, h] = await d.js(`const r = document.querySelector('${MAIN}').getBoundingClientRect(); return [r.left + r.width / 2, innerHeight]`); return follow(d, async () => { for (let i = 0; i < 6; i++) { await d.draw([[w, h * 0.78], [w + 4, h * 0.28, 90]]); await nap(240); } }, { css: MAIN, rest: 2900 }); };
  const wide = `const m = document.querySelector('${MAIN}'); return [m.scrollWidth - m.clientWidth, [...m.querySelectorAll('article.paper')].slice(0, 3).map((a) => Math.round(a.getBoundingClientRect().left) + '…' + Math.round(a.getBoundingClientRect().right))]`;
  return [
    ['a book, the tablet on its side', async () => { await toBook(d); await flowing(d); await d.turn('LANDSCAPE'); await nap(1500); await d.js(`const R = await import('/js/reader.js'), { S } = await import('/js/state.js'); await R.gotoPage(S.reader.part, 20, true); return 1`); await nap(2000); return d.js('return [innerWidth, innerHeight, document.body.className]'); }],
    ...['print', 'novel', 'old', 'print'].map((v, i) => [`«${v}» thrown${i > 2 ? ' again' : ''}`, async () => { const c = await put(v), r = await flicks(), w = await d.js(wide); await d.shot(`side-${v}`); if (r.back || w[0] > 0) throw new Error(JSON.stringify([c, r, w])); return [c, r, w]; }]),
    ['at night', async () => { await d.js(`const { S } = await import('/js/state.js'); S.night = true; return 1`); for (const v of ['novel', 'old']) { await put(v); await d.shot(`side-${v}-night`); } await d.js(`const { S } = await import('/js/state.js'); S.night = false; return 1`); await put('print'); return 1; }],
    ['upright again', async () => { await d.turn('PORTRAIT'); return 1; }],
  ];
};
