// A quick hand: a window's button touched while the window is still coming, or has just come. The driver cannot say when its finger will land (a
// pause between two taps is not kept), so the page opens the window at a time of its own and writes down when it was touched: many tries, each at
// another moment. Every touch must be heard to its end: none called off by the system, a click for each; what it hit is told.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
import { flowing, toBook } from './reader.mjs';

const TIMES = +(process.env.TIMES || 26), LAST = +(process.env.LAST || 650); // (how many tries, and how long after the opening the last lands)
const EARS = `if (!window.__q) { window.__q = []; for (const k of ['touchstart', 'touchend', 'touchcancel', 'click', 'focusin']) window.addEventListener(k, (e) => { if (window.__mute) return; const b = e.target?.closest?.('[data-act],[data-in]') || e.target; __q.push([Math.round(performance.now()), k, b?.dataset?.act || b?.dataset?.in || b?.className || b?.nodeName || '']); }, true);
  // (what the button does is not done: it is only heard)
  window.addEventListener('click', (e) => { if (window.__hush) { e.stopPropagation(); e.preventDefault(); } }, true); } return 1`;
const SHUT = `const { S } = await import('/js/state.js'); window.__hush = false; document.activeElement?.blur(); S.dialog = null; S.menu = null; S.drawer = false; S.netCard = null; (await import('/js/app.js')).render(); getSelection().removeAllRanges(); return 1`;
async function quick(d, open, target) {
  const go = `const b = [...document.querySelectorAll(${JSON.stringify(open)})].find((x) => x.getClientRects().length); if (!b) throw new Error('nothing to open it with'); `;
  await d.where(open, '', 25e3); await d.js(EARS); await d.js(`${go} b.click(); return 1`); await nap(1500); const B = await d.where(target); await d.shot('open'); await d.js(SHUT); await nap(900);
  const out = [], bad = []; let lead = 300, late = [];
  for (let i = 0; i < TIMES; i++) {
    const want = Math.round((LAST * i) / (TIMES - 1)), wait = Math.max(0, lead - want); // (`lead`: how long the finger takes to land, learnt as we go)
    await d.js(`${go} __q.length = 0; window.__hush = false; window.__at = 0; setTimeout(() => { __at = Math.round(performance.now()); window.__mute = true; b.click(); window.__mute = false; window.__hush = true; }, ${wait}); window.__asked = Math.round(performance.now()); return 1`);
    await d.tap(B.x, B.y); await nap(900);
    const r = await d.js('return { l: __q, at: __at, asked: __asked }'), s = r.l.find((x) => x[1] === 'touchstart');
    if (s) { late.push(s[0] - r.asked); lead = Math.round(late.slice(-5).reduce((x, y) => x + y, 0) / Math.min(5, late.length)); }
    const after = s ? s[0] - r.at : NaN, off = r.l.some((x) => x[1] === 'touchcancel'), c = r.l.find((x) => x[1] === 'click'), f = r.l.find((x) => x[1] === 'focusin' && s && x[0] > s[0]);
    const say = `${after}:${s ? s[2] : 'NO TOUCH'}${off ? ' CALLED OFF' : ''}${c ? (c[2] === s?.[2] ? '' : ` click ${c[2]}`) : ' no click'}`;
    out.push([after, say]); if (!s || off || (!c && !f && after > 0)) { bad.push(say + ' ' + r.l.map((x) => `${x[0] - r.at} ${x[1]} ${x[2]}`).join(' | ')); }
    await d.js(SHUT); await nap(700);
  }
  out.sort((x, y) => x[0] - y[0]);
  return `${bad.length ? `NOT WELL ${bad.length}\n     ` + bad.join('\n     ') : 'all heard'}\n     (ms after the opening) ${out.map((x) => x[1]).join('; ')}`;
}
export default (d) => [
  ['home', async () => { await d.open(); await d.place(); await past(d); await nap(1200); return 1; }],
  // (not «القرآن الكريم», which opens a page of its own)
  ['a book of the library’s: its window, and close', () => quick(d, 'main .hm-tile[data-act=homeklib]:not([data-id="3442"])', '.overlay [data-act=netcardclose]')],
  ['the side menu, and a place in it', async () => { await d.js(`const s = await import('/js/state.js'); s.home({ ask: false }); return 1`); await nap(900); if (!(await d.js(`return !!document.querySelector('[data-act=drawer]')?.getClientRects().length`))) return 'none here'; return quick(d, '[data-act=drawer]', '.drawer [data-act=notes]'); }],
  ['a book, at a page of text', async () => { await toBook(d); await flowing(d); await d.js(`const { gotoPage } = await import('/js/reader.js'), { S } = await import('/js/state.js'); await gotoPage(S.reader.part, 11, true); return 1`); await nap(2000); if (!(await d.js(`return document.body.classList.contains('mbars')`))) { await d.tap(200, 420); await nap(700); } return 1; }],
  ['a page gone to, and its button', () => quick(d, '[data-act=gotodlg]', '.overlay [data-act=dogoto]')],
  ['about the book, and close', async () => (await d.js(`return ![...document.querySelectorAll('[data-act=aboutbook]')].some((e) => e.getClientRects().length)`)) ? 'none here' : quick(d, '[data-act=aboutbook]', '.overlay [data-act=closedialog]')],
];
