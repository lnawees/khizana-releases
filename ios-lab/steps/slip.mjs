// A real finger slips a point or more while it presses: how far may it, on a page, in a window, beside it, in the side menu, before
// the press is lost? (WebKit tells the page of every movement, Android only from 8 px on.)
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const BY = [0, 2, 4, 6, 8, 10, 13], WAY = { down: [0, 1], up: [0, -1], left: [-1, 0], right: [1, 0] };
const EAR = `window.__c = []; if (!window.__ear) { window.__ear = 1; window.addEventListener('click', (ev) => { __c.push(ev.target.closest('[data-act]')?.dataset.act || ev.target.className || ev.target.tagName); ev.preventDefault(); ev.stopImmediatePropagation(); }, true); } return 1`;
const shut = `const { S } = await import('/js/state.js'), { render } = await import('/js/app.js'), { setDrawer } = await import('/js/pieces.js'); if (S.drawer) setDrawer(false); S.dialog = null; S.menu = null; S.ctx = null; render(); scrollTo(0, 0); return 1`;
const act = (d, a) => d.js(`const { actions } = await import('/js/actions.js'); await actions.${a}(document.createElement('b')); return 1`);
/** Every slip in every direction on the point `at()` gives: the smallest that lost its press, by direction. */
async function tries(d, at, ways = Object.keys(WAY)) {
  await d.js(EAR); const lost = {}, all = {};
  for (const w of ways) for (const by of BY) {
    const p = await at(); await d.js('window.__c = []; return 1');
    const [x, y] = WAY[w];
    if (by) await d.draw([[p.x, p.y], [p.x + x * by, p.y + y * by, 60]], 25); else await d.press(p.x, p.y, 80);
    await nap(620); const c = await d.js('return __c');
    (all[w] ||= []).push(c.length ? by : -by); if (!c.length && lost[w] === undefined) lost[w] = by;
  }
  return { lost, all };
}
export default (d) => [
  ['home', async () => { await d.open(); await d.place(); await past(d); return 1; }],
  ['on a page', async () => { await d.js(shut); await nap(500); return tries(d, () => d.where('.hm-more, [data-act=allbooks], [data-act=soon]')); }],
  ['in a window', async () => { await d.js(shut); await nap(500); await act(d, 'backupdlg'); await nap(900); return tries(d, () => d.where('.overlay [data-act]', 'ملاحظاتي فقط')); }],
  ['beside a window', async () => tries(d, async () => ({ x: 200, y: 120 }))],
  ['in the side menu', async () => { await d.js(shut); await nap(500); if (await d.js('return innerWidth >= 840')) return 'a wide page has none'; await act(d, 'drawer'); await nap(900); return tries(d, () => d.where('.drawer [data-act=allnotes], .drawer [data-act=mybooks]')); }],
  ['beside the side menu', async () => tries(d, async () => ({ x: 24, y: 300 }))],
  ['as it was', async () => { await d.open(); return 1; }],
];
