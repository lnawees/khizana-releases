// PERF-4: which part of «النوافذ» costs the frames it opens and closes with, in the real WebKit: the same with one thing changed at a time
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const DO = (code) => `const { S } = await import('/js/state.js'), app = await import('/js/app.js'), { render } = app, { actions } = await import('/js/actions.js'), sh = await import('/js/sheets.js'); const act = (n, d = {}) => { const b = document.createElement('b'); Object.assign(b.dataset, d); return actions[n](b, {}); };
  const nap = (ms) => new Promise((r) => setTimeout(r, ms)), now = () => performance.now(), r1 = (x) => Math.round(x * 10) / 10;
  const gaps = (n) => new Promise((done) => { const o = []; let t = now(); const f = () => { const x = now(); o.push(Math.round(x - t)); t = x; if (o.length < n) requestAnimationFrame(f); else done(o); }; requestAnimationFrame(f); }); ${code}`;
const BOOK = (id, i) => `const { openBook } = await import('/js/reader.js'); await openBook(${id}, 0, ${i}, null, { fresh: true })`;
const WAYS = {
  'as it is': '',
  'the sheet on a layer of its own': '.wsheet { will-change: transform; }',
  'the sheet and the dark on layers of their own': '.wsheet { will-change: transform; } .menu-scrim { will-change: opacity; }',
  'the pages in the cards not painted': '.wsn-in { visibility: hidden; }',
  'no pages in the cards': '.wsn { display: none !important; }',
  'no shadows': '.wsheet, .wsheet * { box-shadow: none !important; }',
  'no round corners': '.wsheet, .wsheet * { border-radius: 0 !important; }',
  'each page on a layer of its own': '.wsheet { will-change: transform; } .wsn { will-change: transform; }',
  'only each page on a layer of its own': '.wsn { will-change: transform; }',
  'quick letters': '.wsn-in { text-rendering: optimizeSpeed; }',
  'no justifying': '.wsn-in p { text-align: right !important; }',
  'the page under it hidden': 'main.main { visibility: hidden; }',
};
const ONLY = (process.env.WAYS || '').split('|').filter(Boolean);
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); await d.turn('PORTRAIT'); await nap(1500); return d.js('return [innerWidth, innerHeight, document.body.className]'); }],
  ['three books in three windows', async () => {
    await d.js(DO(`S.dialog = null; S.menu = null; S.scroll = true; const W = await import('/js/windows.js'); if ((W.W.list?.length || 0) < 3) { ${BOOK('1e9 + 8990', 6)} }`)); await nap(4000);
    for (const [id, i] of [['1e9 + 8984', 9], ['1e9 + 1506', 12]]) { await d.js(DO(`const { openInWindow, W } = await import('/js/windows.js'); if (W.list.length < 3) await openInWindow({ title: 'ن', book: ${id}, open: async () => { ${BOOK(id, i)} } })`)); await nap(4000); }
    return d.js(`const W = await import('/js/windows.js'); return [W.W.list?.length, document.querySelector('main')?.innerText.length, document.querySelectorAll('main *').length]`);
  }],
  ...Object.entries(WAYS).filter(([n]) => !ONLY.length || ONLY.includes(n)).map(([n, css]) => [n, () => d.js(DO(`document.querySelector('#labcss')?.remove(); const st = document.createElement('style'); st.id = 'labcss'; st.textContent = ${JSON.stringify(css)}; document.head.append(st); await nap(700);
    const o = []; for (let i = 0; i < 3; i++) { const t = now(); act('wins'); const js = Math.round(now() - t), opens = await gaps(6); await nap(900); S.menu = null; S.wgShow = null; sh.sheetsGo(); const goes = await gaps(6); await nap(600); render(); await nap(400); o.push([js, 'opens ' + opens.join(' '), 'goes ' + goes.join(' ')]); } st.remove(); return o;`))]),
].map(([n, f]) => [n, () => f(d)]);
