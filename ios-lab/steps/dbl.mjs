// Two quick taps on what opens a window, a menu, the side menu or a book do what one does (PERF-2): the second presses nothing that the first has
// just brought under it. What the page was told of the two is written down with how far apart they came.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const Q = `const { S } = await import('/js/state.js'); return JSON.stringify({ view: S.view, window: S.dialog?.kind, menu: S.menu || undefined, ctx: S.ctx?.kind, side: !!S.drawer, book: S.view === 'reader' ? S.reader?.detail?.summary?.title : undefined, dl: (S.dl?.jobs || []).length })`;
const act = (d, a) => d.js(`const { actions } = await import('/js/actions.js'); await actions.${a}(document.createElement('b')); return 1`);
const CLEAN = `const { S } = await import('/js/state.js'); const { render } = await import('/js/app.js'); const { setDrawer } = await import('/js/pieces.js'); S.dialog = null; S.menu = null; S.ctx = null; S.netCard = null; S.history = []; setDrawer(false); render(); return 1`;
const EARS = `if (!window.__t) { window.__t = []; for (const k of ['touchstart', 'touchend', 'touchcancel', 'click']) window.addEventListener(k, (e) => __t.push(Math.round(performance.now()) + ' ' + k + (k === 'click' ? e.detail : '') + ' ' + (e.target.closest?.('[data-act]')?.dataset.act || e.target.nodeName)), true); } __t.length = 0; return 1`;
const OPENERS = [['a book of the library’s', 'drhome', 'main .hm-tile[data-act=homeklib]:not([data-id="3442"])'], ['the side menu’s button', 'drhome', '[data-act=drawer]'], ['a menu’s button', 'mybooks', 'main [data-act=menu]'], ['the plus', 'mybooks', '.fab[data-act=add], [data-act=add]'], ['the copy to keep', 'settings', '[data-act=backupdlg]'], ['a book of mine', 'mybooks', 'main [data-act=open]']];
export default (d) => {
  const twice = (x, y, gap) => { const one = [{ type: 'pointerDown', button: 0 }, { type: 'pause', duration: 50 }, { type: 'pointerUp', button: 0 }]; return d.fingers([d.at(x, y), ...one, { type: 'pause', duration: gap }, ...one]); };
  const page = async (p) => { await d.js(CLEAN); await nap(500); await act(d, p); await nap(1100); };
  return [
    ['home', async () => { await d.open(); await d.place(); await past(d); await nap(900); return 1; }],
    ...OPENERS.map(([name, where, css]) => [`twice on ${name}`, async () => {
      await page(where); if (!(await d.js(`return [...document.querySelectorAll(${JSON.stringify(css)})].some((e) => e.getClientRects().length)`))) return 'none here';
      let p = await d.where(css); await d.tap(p.x, p.y); await nap(1700); const once = await d.js(Q), out = [];
      for (const gap of [60, 150, 240]) {
        await page(where); p = await d.where(css); await d.js(EARS); await twice(p.x, p.y, gap); await nap(1700); const now = await d.js(Q), t = await d.js('return __t.splice(0)');
        out.push({ gap, same: now === once, now: now === once ? undefined : now, told: t.map((x) => x.replace(/^\d+/, (n) => n - parseInt(t[0], 10))).join(' | ') });
      }
      await d.shot(name.replace(/[^a-z]+/g, '-')); await d.js(CLEAN);
      if (out.some((o) => !o.same)) throw new Error(JSON.stringify([once, out])); return [once, out];
    }]),
  ];
};
