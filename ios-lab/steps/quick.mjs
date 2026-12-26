// A quick hand: a window opened and its button touched W ms after the finger left what opened it, both in one movement of the driver's (so W is
// true). Every touch must be heard to its end: none called off by the system, a click for each; what it hit is told.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
import { flowing, toBook } from './reader.mjs';

const WAITS = (process.env.WAITS || '60,120,170,210,250,290,330,380,450,600').split(',').map(Number), TIMES = +(process.env.TIMES || 2);
const EARS = `if (!window.__q) { window.__q = []; for (const k of ['touchstart', 'touchend', 'touchcancel', 'click', 'focusin']) window.addEventListener(k, (e) => { const b = e.target?.closest?.('[data-act],[data-in]') || e.target; __q.push([Math.round(performance.now()), k, b?.dataset?.act || b?.dataset?.in || b?.className || b?.nodeName || '']); }, true); } __q.length = 0; return 1`;
const SHUT = `const { S, live } = await import('/js/state.js'); document.activeElement?.blur(); S.dialog = null; S.menu = null; S.drawer = false; S.netCard = null; (await import('/js/app.js')).render(); getSelection().removeAllRanges(); return 1`;
const down = (d, p) => [d.at(p.x, p.y), { type: 'pointerDown', button: 0 }, { type: 'pause', duration: 60 }, { type: 'pointerUp', button: 0 }];
let told = 0;
async function quick(d, a, b, back) {
  const A = await d.where(a[0], a[1]); await d.tap(A.x, A.y); await nap(1300); const B = await d.where(b[0], b[1]); await d.shot('open'); await back(); await nap(900);
  const out = [], bad = [];
  for (let i = 0; i < TIMES; i++) for (const w of WAITS) {
    const from = await d.where(a[0], a[1]); await d.js(EARS);
    // (two fingers, each with its own clock: a pause after a finger has left is not kept in one)
    if (d.local) await d.fingers([...down(d, from), { type: 'pause', duration: w }, ...down(d, B)]); else await d.fingers(down(d, from), [{ type: 'pause', duration: 60 + w }, ...down(d, B)]);
    await nap(1100);
    const l = await d.js('return __q'), t0 = l.find((x) => x[1] === 'touchend')?.[0] || l[0]?.[0] || 0, two = l.slice(l.findIndex((x) => x[1] === 'touchend') + 1).filter((x, k, all) => !(x[1] === 'click' && k < all.findIndex((y) => y[1] === 'touchstart')));
    const s = two.find((x) => x[1] === 'touchstart'), c = two.find((x) => x[1] === 'click'), off = l.some((x) => x[1] === 'touchcancel');
    const say = `${w}:${s ? `down ${s[0] - t0} on ${s[2]}` : 'NO TOUCH'}${off ? ' CALLED OFF' : ''}${c ? `, click ${c[2]}` : ', no click'}`;
    out.push(say); if (told++ < 3) console.log(`  -- ${say}: ${l.map((x) => `${x[0] - t0} ${x[1]} ${x[2]}`).join(' | ')}`);
    if (!s || off || (!c && !two.some((x) => x[1] === 'focusin'))) { bad.push(say + ' ' + l.map((x) => `${x[0] - t0} ${x[1]} ${x[2]}`).join(' | ')); }
    await back(); await nap(800);
  }
  return `${bad.length ? `NOT WELL ${bad.length}\n     ` + bad.join('\n     ') : 'all heard'}\n     ${out.join('; ')}`;
}
const shut = (d) => () => d.js(SHUT);
export default (d) => [
  ['home', async () => { await d.open(); await d.place(); await past(d); await nap(1200); return 1; }],
  ['a book of the library’s: its window, and close', () => quick(d, ['main [data-act=homeklib]'], ['.overlay [data-act=netcardclose]'], shut(d))],
  ['the side menu, and a place in it', async () => { if (!(await d.js(`return innerWidth < 840 || innerHeight > innerWidth`))) return 'none here'; return quick(d, ['[data-act=drawer]'], ['[data-act=notes]'], async () => { await d.js(SHUT); await d.js(`const { actions } = await import('/js/actions.js'); await actions.home(document.createElement('b')); return 1`); await nap(500); }); }],
  ['a book, at a page of text', async () => { await toBook(d); await flowing(d); await d.js(`const { gotoPage } = await import('/js/reader.js'), { S } = await import('/js/state.js'); await gotoPage(S.reader.part, 11, true); return 1`); await nap(2000); if (!(await d.js(`return document.body.classList.contains('mbars')`))) { await d.tap(200, 420); await nap(700); } return 1; }],
  ['a page gone to, and close', () => quick(d, ['[data-act=gotodlg]'], ['.overlay [data-act=dogoto]'], shut(d))],
  ['about the book, and close', () => quick(d, ['[data-act=aboutbook]'], ['.overlay [data-act=closedialog]'], shut(d))],
];
