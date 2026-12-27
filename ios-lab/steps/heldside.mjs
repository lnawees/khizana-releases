// A finger held (0.8 s) on each kind of thing of an iPad held on its side, where it has the computer's look: what comes, whose it is, and does a
// tap beside it take it away? A picture of each. SIDE=0: upright.
import { nap } from '../tools/drive.mjs';
import { past, toHome } from './look.mjs';

const P = `const { S, home } = await import('/js/state.js'), { actions } = await import('/js/actions.js'), { render } = await import('/js/app.js'); const nap = (ms) => new Promise((r) => setTimeout(r, ms)); const act = (n, x = {}) => { const b = document.createElement('button'); Object.assign(b.dataset, x); return actions[n](b); };`;
const STATE = `const { S } = await import('/js/state.js'); const m = [...document.querySelectorAll('.ctx, .menu, .ptmenu, .overlay > .dialog, .selbar')].filter((e) => e.getClientRects().length && !e.closest('[data-gone]')).at(-1), r = m?.getBoundingClientRect();
  return { view: S.view, menu: m ? (m.className + ' ' + [...m.querySelectorAll('button')].slice(0, 5).map((b) => (b.getAttribute('aria-label') || b.textContent).trim().slice(0, 18)).join(', ')).slice(0, 150) : null, in: r ? r.left >= -1 && r.right <= innerWidth + 1 && r.top >= -1 && r.bottom <= innerHeight + 1 : null, chosen: getSelection().toString().slice(0, 30) }`;
const at = (name, code, css, words = '') => (d) => [name, async () => {
  await d.js(`${P} S.ctx = null; S.menu = null; S.dialog = null; getSelection().removeAllRanges(); ${code}; await nap(900); return S.view`, 40e3); const p = await d.where(css, words), was = await d.js(STATE);
  await d.press(p.x, p.y, 850); await nap(600); const now = await d.js(STATE); await d.shot(`held-${name.replace(/[^\p{L}]+/gu, '-')}`);
  const own = await d.ask('POST', `${d.s}/elements`, { using: 'predicate string', value: 'type IN {"XCUIElementTypeMenuItem","XCUIElementTypeMenu","XCUIElementTypeSheet"} AND visible == 1' }).then((j) => j.value.length).catch(() => -1);
  let left = null; if (now.menu) { const [w, h] = await d.js('return [innerWidth, innerHeight]'); await d.tap(w * 0.5, h - 12); await nap(700); left = (await d.js(STATE)).menu; }
  if (now.view !== was.view) throw new Error(`the page went to ${now.view} ${JSON.stringify(now)}`); if (own > 0) throw new Error(`the system's own menu: ${own} ${JSON.stringify(now)}`); if (now.menu && !now.in) throw new Error(`past the screen: ${JSON.stringify(now)}`); if (left && left === now.menu) throw new Error(`a tap beside it leaves it: ${left}`);
  return now;
}];
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); await toHome(d); if (process.env.SIDE !== '0') { await d.turn('LANDSCAPE'); await nap(1500); await d.place(); } return d.js('return [innerWidth, innerHeight, document.body.className]'); }],
  ...[at('a book on the home page', 'home({ ask: false }); scrollTo(0, 0)', '.hm-cell [data-act], .book'), at('a cover in «كتبي»', `S.libList = false; await act('mybooks')`, 'main .book, main [data-act=open]'), at('a line of «كتبي»', `S.libList = true; render()`, 'main [data-act=open]'),
    at('a cover in «الكتب»', `S.libList = false; await act('klib'); await nap(2500)`, '.kbk, .kcv'), at('a tool', `await act('soon', { v: 'tools' })`, '.tcover[data-act]'), at('a tab', '', '.wstrip .wt-go'), at('a place of the side bar', '', '.rl-item, [data-act=notes]'), at('a note', `await act('notes')`, 'main [data-act=opennote], .ncard, main article'),
    at('a word of a book', `await act('mybooks'); await nap(700); document.querySelector('main [data-act=open]')?.click(); await nap(3500)`, '.paper .text p'), at('a line of its فهرس', `getSelection().removeAllRanges()`, '.toc [data-act], .side [data-act]'), at('a button of its bar', '', 'header button[data-act], .rtop2 button')].map((f) => f(d)),
  ['as it was', async () => { await d.js(`${P} S.ctx = null; S.menu = null; S.dialog = null; getSelection().removeAllRanges(); home({ ask: false }); return 1`); if (process.env.SIDE !== '0') await d.turn('PORTRAIT'); return 1; }],
];
