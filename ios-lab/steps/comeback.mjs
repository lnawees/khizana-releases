// NAV-2, RDR-11, RDR-20: a book left for another page or another book and come back to by a finger from the edge stands where it
// was read, the same letter at the same height; and so when the way of reading is changed, or a tablet with «صفحة كاملة» is turned.
import { nap } from '../tools/drive.mjs';
import { finger } from './edge.mjs';
import { flowing, toBook } from './reader.mjs';

const SPOT = `const { S } = await import('/js/state.js'), { readSpot, mainPlace } = await import('/js/reader.js'), m = document.querySelector('[data-keep=main]'), w = S.view === 'reader' && m ? readSpot(m) : null, into = S.view === 'reader' && m ? mainPlace()?.into : null;
  return { view: S.view, into: into == null ? null : Math.round(into), id: S.reader?.detail?.summary?.id, read: S.reader?.idx, page: w && +w.idx, o: w?.o, y: w && Math.round(w.y), flow: !!S.reader?.flow, n: document.querySelectorAll('[data-keep=main] article').length, w: innerWidth, whole: document.body.classList.contains('mfull') }`;
// (another book of the simulator's own, or one of «مكتبة خزانة» read online)
const OVER = `const { S } = await import('/js/state.js'), { openBook } = await import('/js/reader.js'), o = S.books.find((b) => b.id !== S.reader.detail.summary.id); await openBook(o?.id ?? 1e9 + 8990, 0, 12); return 1`;
const act = (d, a) => d.js(`const { actions } = await import('/js/actions.js'); await actions[${JSON.stringify(a)}](document.createElement('b')); return 1`);
export default (d) => {
  // (at rest: the same four times over. A busy Mac tells the page of a glide in jumps, with nothing for a quarter of a second between them)
  const rest = async () => { let a = await d.js(SPOT), n = 0; for (let i = 0; i < 60; i++) { await nap(250); const b = await d.js(SPOT); n = JSON.stringify(a) === JSON.stringify(b) ? n + 1 : 0; if (n > 3) return b; a = b; } return a; };
  const flick = async (n = 3) => { const W = await d.js('return [innerWidth, innerHeight]'); for (let i = 0; i < n; i++) { await d.draw([[W[0] / 2, W[1] * 0.72], [W[0] / 2 + 4, W[1] * 0.3, 120]]); await nap(350); } return rest(); };
  const back = async () => { const W = await d.js('return [innerWidth, innerHeight]'); await d.draw(finger(W[0] - 2, W[0] - 260, W[1] * 0.5, W[1] * 0.52, 260), 0, 8); await nap(1300); return rest(); };
  // (how much of its page is over the screen; the words at its head tell it wrong: once back the bars lie over the first line, and `readSpot` takes the next)
  const same = (a, b, off = 3) => a.view === b.view && a.id === b.id && a.read === b.read && a.into !== null && Math.abs(a.into - b.into) <= off;
  const told = (a, b, ok) => { const t = `${JSON.stringify(a)}\n     ${JSON.stringify(b)}`; if (!ok) throw new Error(t); return t; };
  return [
    ['a book', async () => { await toBook(d); await flowing(d); await d.js(`const { gotoPage } = await import('/js/reader.js'); await gotoPage(0, 30, true); return 1`); await nap(1800); return d.js(SPOT); }],
    ...[true, false].flatMap((flow) => [
      [`${flow ? 'one long page' : 'page by page'}: «التنزيلات», and back`, async () => {
        if ((await d.js(SPOT)).flow !== flow) { await act(d, 'scrollmode'); await nap(1200); }
        const a = await flick(flow ? 3 : 1); await act(d, 'downloads'); await nap(1200); const mid = await d.js(SPOT); const b = await back(); return told({ ...a, mid: mid.view }, b, mid.view !== 'reader' && same(a, b)); }],
      ['another book over it, and back', async () => { const a = await flick(flow ? 2 : 0); await d.js(OVER); await nap(1500); const mid = await flick(flow ? 2 : 1); const b = await back(); return told({ ...a, mid: mid.id }, b, mid.id !== a.id && same(a, b)); }],
      ['the other way chosen in the book over it, and back', async () => { const a = await rest(); await d.js(OVER); await nap(1500); await act(d, 'scrollmode'); await nap(1200); const b = await back(); return told(a, b, b.flow !== flow && a.id === b.id && a.read === b.read && Math.abs(a.page - b.page) <= 1); }],
      ['chosen again in it: the words stay', async () => { const a = await rest(); await act(d, 'scrollmode'); await nap(1500); const b = await rest(); return told(a, b, b.flow === flow && a.read === b.read && Math.abs(a.page - b.page) <= 1); }],
    ]),
    ['«صفحة كاملة», and the screen turned', async () => {
      const pad = (await d.js('return screen.width')) > 700, out = [];
      if (!(await d.js(SPOT)).flow) { await act(d, 'scrollmode'); await nap(1200); } // (read as one long page: so again on its side)
      await d.js(`const { gotoPage } = await import('/js/reader.js'); await gotoPage(0, 33, true); return 1`); await nap(1500);
      await act(d, 'fitpage'); await nap(1500); const a = await rest(); out.push(a);
      if (!pad) { await act(d, 'fitpage'); await nap(1500); const b = await rest(); out.push(b); if (a.flow || b.read !== a.read) throw new Error(JSON.stringify(out)); return '\n     ' + out.map((x) => JSON.stringify(x)).join('\n     '); }
      for (const o of ['LANDSCAPE', 'PORTRAIT', 'LANDSCAPE', 'PORTRAIT']) { await d.turn(o); await nap(2200); const b = await rest(); out.push({ o, ...b }); if (b.read !== a.read || b.flow !== (o === 'LANDSCAPE')) throw new Error(`${o}: ` + out.map((x) => JSON.stringify(x)).join('\n     ')); if (o === 'LANDSCAPE') await d.shot('side'); }
      await act(d, 'fitpage'); await nap(1500); out.push(await rest()); return '\n     ' + out.map((x) => JSON.stringify(x)).join('\n     ');
    }],
    ['home', async () => { await d.js(`const s = await import('/js/state.js'); s.home({ ask: false }); return 1`); await nap(900); return d.js(SPOT); }],
  ];
};
