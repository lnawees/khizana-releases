// A book opened, and gone to, at its last pages: each stands where it was asked for, at rest and after a finger.
import { nap } from '../tools/drive.mjs';
import { follow } from './look.mjs';
import { toBook } from './reader.mjs';

const MAIN = '[data-keep=main]';
const AT = (i) => `const { S } = await import('/js/state.js'); const m = document.querySelector('${MAIN}'), a = m?.querySelector('article[data-pidx="${i}"]'), f = S.reader.flow, n = Math.round, r = a?.getBoundingClientRect(), t = m.getBoundingClientRect();
  return { asked: ${i}, idx: S.reader.idx, page: r && [n(r.top - t.top), n(r.height)], top: n(m.scrollTop), left: n(m.scrollHeight - m.clientHeight - m.scrollTop), over: n(f?.over ?? -1), under: n(f?.under ?? -1), pages: f?.from + '-' + f?.to, says: document.querySelector('.pgwhere')?.innerText || '' };`;
const OPEN = (i) => `const R = await import('/js/reader.js'), { S } = await import('/js/state.js'); const id = S.reader.detail.summary.id; await R.openBook(id, 0, ${i}); return id`;
export default (d) => {
  let n = 0;
  const each = async (code) => { const o = []; for (const k of [1, 2, 4, 9, 30]) { const i = n - k; await d.js(code(i), 20e3); await nap(2300); o.push(await d.js(AT(i))); } return '\n  ' + o.map((x) => JSON.stringify(x)).join('\n  '); };
  return [
    ['a book', async () => { await toBook(d); n = await d.js(`const { S } = await import('/js/state.js'); S.scroll = true; (await import('/js/app.js')).render(); return S.reader.detail.parts[0].pages`); return n; }],
    ['opened at its last pages', () => each(OPEN)],
    ['gone to them', () => each((i) => `const R = await import('/js/reader.js'), { S } = await import('/js/state.js'); await R.gotoPage(S.reader.part, ${i}); return 1`)],
    ['to the very end by flicks', async () => { const f = await follow(d, async () => { for (let i = 0; i < 7; i++) { await d.draw([[200, 620], [205, 200, 90]]); await nap(250); } }, { css: MAIN, rest: 3500 }); await d.shot('end'); return [f, await d.js(AT(0))]; }],
    ['pulled past the end and let go', async () => { const f = await follow(d, () => d.draw([[200, 600], [203, 300, 400]], 200), { css: MAIN, rest: 1800 }); return [f, await d.js(AT(0))]; }],
    ['and up again', async () => { const f = await follow(d, async () => { for (let i = 0; i < 4; i++) { await d.draw([[200, 220], [205, 640, 90]]); await nap(250); } }, { css: MAIN, rest: 3000 }); await d.shot('up'); return [f, await d.js(AT(0))]; }],
  ];
};
