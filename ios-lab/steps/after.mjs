// The first flick after a window, a menu or the side menu was closed as a reader closes it (a tap on the dim beside it): the page goes with it.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const act = (d, a, arg = '{}') => d.js(`const { actions } = await import('/js/actions.js'); const b = document.createElement('b'); Object.assign(b.dataset, ${arg}); await actions.${a}(b); return 1`);
const Y = 'return Math.round(scrollY)', OPEN = `const { S } = await import('/js/state.js'); return !!(S.dialog || S.menu || S.ctx || S.drawer)`;
const box = (d, css) => d.js(`const e = [...document.querySelectorAll(${JSON.stringify(css)})].find((x) => { const r = x.getBoundingClientRect(); return r.width > 4 && r.height > 4 && r.top > 120 && r.bottom < innerHeight - 90 && getComputedStyle(x).visibility !== 'hidden'; }); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }`);
const home = async (d) => { await d.js(`const { S } = await import('/js/state.js'); const { render } = await import('/js/app.js'); const { setDrawer } = await import('/js/pieces.js'); S.dialog = null; S.menu = null; S.ctx = null; setDrawer(false); render(); return 1`); await nap(600); await act(d, 'home'); await nap(700); await d.js('scrollTo(0, 150)'); await nap(500); };
const KINDS = {
  'a window': async (d) => act(d, 'backupdlg'),
  'a notice': async (d) => d.js(`const { S } = await import('/js/state.js'); const { render } = await import('/js/app.js'); S.dialog = { kind: 'notice', text: 'كلمة قصيرة' }; render(); return 1`),
  'a held book’s menu': async (d) => { const b = await box(d, '.shelfbook, .card, [data-act=open], [data-ctx]'); await d.press(b.x + b.w / 2, b.y + Math.min(40, b.h / 2), 800); },
  'the side menu': async (d) => act(d, 'drawer'),
};
export default (d) => [
  ['home', async () => { await d.open(); await d.place(); await past(d); return d.js(`window.flicks = []; const t0 = performance.now(); for (const k of ['touchstart', 'touchend', 'touchcancel', 'scroll']) addEventListener(k, () => { if (k !== 'scroll' || flicks.at(-1)?.[1] !== k) flicks.push([Math.round(performance.now() - t0), k]); }, true); return [innerWidth, innerHeight, document.documentElement.scrollHeight]`); }],
  ...Object.entries(KINDS).map(([name, open]) => [name, async () => {
    const out = [], [w, h] = await d.js('return [innerWidth, innerHeight]');
    for (const ms of [0, 500, 1500]) {
      await home(d); await open(d); await nap(1100); if (!await d.js(OPEN)) { out.push([ms, 'did not open']); continue; }
      if (name === 'the side menu') await d.tap(40, h * 0.6); else await d.tap(w / 2, 24);
      if (process.env.SHOTS) { await nap(400); await d.shot(`${name.replace(/[^a-z]+/g, '-')}-${ms}`); }
      await nap(ms); const open2 = await d.js(OPEN), a = await d.js(Y); await d.js('window.flicks.length = 0');
      const x = w / 2; await d.draw([[x, h * 0.72], [x + 2, h * 0.3, 130]]); await nap(1500); const one = await d.js(Y) - a, log = await d.js('return window.flicks.splice(0)');
      await d.draw([[x, h * 0.72], [x + 2, h * 0.3, 130]]); await nap(1500); const two = await d.js(Y) - a;
      out.push({ after: ms, open: open2, first: one, second: two, log: log.map((q) => q.join(' ')).join(' | ') });
    }
    if (out.some((o) => !o.open && Math.abs(o.first) < 40)) throw new Error(JSON.stringify(out)); return out;
  }]),
];
