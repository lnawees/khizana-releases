// PERF-4: what the page does after «النوافذ» goes, piece by piece, in the real WebKit: the sheet's leaving alone, the drawing of the page
// alone, its layout and its frame; beside «Aa», which costs little.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const J = JSON.stringify;
const DO = (code) => `const { S } = await import('/js/state.js'), app = await import('/js/app.js'), { render } = app, { actions } = await import('/js/actions.js'), sh = await import('/js/sheets.js'); const act = (n, d = {}) => { const b = document.createElement('b'); Object.assign(b.dataset, d); return actions[n](b, {}); };
  const nap = (ms) => new Promise((r) => setTimeout(r, ms)), now = () => performance.now(), r1 = (x) => Math.round(x * 10) / 10;
  const gaps = (n) => new Promise((done) => { const o = []; let t = now(); const f = () => { const x = now(); o.push(Math.round(x - t)); t = x; if (o.length < n) requestAnimationFrame(f); else done(o); }; requestAnimationFrame(f); }); ${code}`;
const BOOK = (id, i) => `const { openBook } = await import('/js/reader.js'); await openBook(${id}, 0, ${i}, null, { fresh: true })`;
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); await d.turn('PORTRAIT'); await nap(1500); return d.js('return [innerWidth, innerHeight, document.body.className]'); }],
  ['three books in three windows', async () => {
    await d.js(DO(`S.dialog = null; S.menu = null; S.scroll = true; const W = await import('/js/windows.js'); if ((W.W.list?.length || 0) < 3) { ${BOOK('1e9 + 8990', 6)} }`)); await nap(4000);
    for (const [id, i] of [['1e9 + 8984', 9], ['1e9 + 1506', 12]]) { await d.js(DO(`const { openInWindow, W } = await import('/js/windows.js'); if (W.list.length < 3) await openInWindow({ title: 'ن', book: ${id}, open: async () => { ${BOOK(id, i)} } })`)); await nap(4000); }
    return d.js(`const W = await import('/js/windows.js'); return [W.W.list?.length, document.querySelector('main')?.innerText.length, document.querySelectorAll('main *').length]`);
  }],
  ['the page drawn, nothing new', () => d.js(DO(`const o = []; for (let i = 0; i < 4; i++) { let t = now(); render(); const a = now() - t; t = now(); void document.body.offsetHeight; const b = now() - t; o.push([r1(a), r1(b), await gaps(4)]); await nap(300); } return o;`))],
  ['«Aa»: it goes alone, then the page is drawn', () => d.js(DO(`const o = []; for (let i = 0; i < 2; i++) { S.menu = 'raa'; render(); await nap(1200); S.menu = null; let t = now(); const ok = sh.sheetsGo(); const a = now() - t, g = await gaps(6); await nap(900); t = now(); render(); const b = now() - t; t = now(); void document.body.offsetHeight; o.push({ ok, go: r1(a), after: g, render: r1(b), layout: r1(now() - t), frames: await gaps(4) }); await nap(500); } return o;`))],
  ['«النوافذ»: it goes alone, then the page is drawn', () => d.js(DO(`const o = []; for (let i = 0; i < 3; i++) { act('wins'); await nap(1800); const n = document.querySelectorAll('.wsheet *').length; S.menu = null; S.wgShow = null; let t = now(); const ok = sh.sheetsGo(); const a = now() - t, g = await gaps(6); await nap(900); t = now(); render(); const b = now() - t; t = now(); void document.body.offsetHeight; o.push({ n, ok, go: r1(a), after: g, render: r1(b), layout: r1(now() - t), frames: await gaps(4) }); await nap(500); } return o;`))],
  ['«النوافذ»: the page drawn while it goes', () => d.js(DO(`const o = []; for (let i = 0; i < 3; i++) { act('wins'); await nap(1800); S.menu = null; S.wgShow = null; let t = now(); sh.sheetsGo(); const a = now() - t; const f1 = await gaps(2); t = now(); render(); const b = now() - t; t = now(); void document.body.offsetHeight; o.push({ go: r1(a), f1, render: r1(b), layout: r1(now() - t), frames: await gaps(6) }); await nap(900); } return o;`))],
  ['«النوافذ» opens', () => d.js(DO(`const o = []; for (let i = 0; i < 2; i++) { let t = now(); act('wins'); const a = now() - t; t = now(); void document.body.offsetHeight; o.push([r1(a), r1(now() - t), await gaps(6)]); await nap(1200); S.menu = null; S.wgShow = null; render(); await nap(1200); } return o;`))],
].map(([n, f]) => [n, () => f(d)]);
