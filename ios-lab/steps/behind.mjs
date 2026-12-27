// A finger on what lies over a page (a window, a menu, the side menu, the dim beside them) never moves the page behind it.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const act = (d, a, arg = '{}') => d.js(`const { actions } = await import('/js/actions.js'); const b = document.createElement('b'); Object.assign(b.dataset, ${arg}); await actions.${a}(b); return 1`);
const Y = `const m = document.querySelector('.reader [data-keep=main]'); return Math.round(m ? m.scrollTop : scrollY)`;
/** The box of the first thing seen of `css`. */
const box = (d, css) => d.js(`const e = [...document.querySelectorAll(${JSON.stringify(css)})].find((x) => { const r = x.getBoundingClientRect(); return r.width > 4 && r.height > 4 && getComputedStyle(x).visibility !== 'hidden'; }); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, sh: e.scrollHeight, ch: e.clientHeight }`);
/** Flicks up and down inside `css` and on the dim: how far the page behind went with each. */
async function tries(d, name, css) {
  await nap(1100); await d.shot(name);
  const b = await box(d, css); if (!b) throw new Error(`${css} is not there`);
  const [w, h] = await d.js('return [innerWidth, innerHeight]'), y0 = await d.js(Y);
  const top = Math.max(b.y, 0), bot = Math.min(b.y + b.h, h), x = b.x + b.w / 2, at = (f) => top + (bot - top) * f;
  const go = {};
  const step = async (k, p) => { const a = await d.js(Y); await d.draw(p); await nap(1300); const z = await d.js(Y); go[k] = z - a; };
  await step('up in it', [[x, at(0.8)], [x + 2, at(0.25), 130]]);
  if (await box(d, css)) await step('up again', [[x, at(0.8)], [x + 2, at(0.25), 130]]);
  if (await box(d, css)) await step('a slow one', [[x, at(0.7)], [x + 2, at(0.35), 700]]);
  // beside it: above, or to its left
  const beside = b.y > 90 ? [w / 2, 30 + (b.y - 30) * 0.8, (b.y - 30) * 0.6] : b.x > 60 ? [b.x / 2, h * 0.6, h * 0.35] : null;
  if (beside && await box(d, css)) await step('beside it', [[beside[0], beside[1]], [beside[0] + 2, beside[1] - beside[2], 160]]);
  await d.shot(`${name}-after`);
  // (on a wide page a menu stands in the page, beside what it is of: a finger beside it reads on, and the menu goes with its book)
  const wide = await d.js('return innerWidth >= 840') && ['menu', 'ctx', 'finder'].includes(name);
  const moved = Object.entries(go).filter(([k, v]) => Math.abs(v) > 1 && !(wide && k === 'beside it'));
  const r = { box: b, from: y0, go };
  if (moved.length) throw new Error(`the page behind moved: ${JSON.stringify(r)}`);
  return r;
}
const home = async (d, y = 300) => { await d.js(`const { S } = await import('/js/state.js'); const { render } = await import('/js/app.js'); S.dialog = null; S.menu = null; S.ctx = null; render(); return 1`); await d.js(`const { show } = await import('/js/app.js').catch(() => ({})); return 1`); await nap(500); await d.js(`scrollTo(0, ${y})`); await nap(400); };
export default (d) => [
  ['home', async () => { await d.open(); if (process.env.WIDE && !d.local) { await d.turn('LANDSCAPE'); await nap(1800); } await d.place(); await past(d); return d.js('return [innerWidth, innerHeight, document.documentElement.scrollHeight]'); }],
  ['a short window', async () => { await home(d); await act(d, 'backupdlg'); return tries(d, 'backup', '.overlay > .dialog'); }],
  ['a notice', async () => { await home(d); await d.js(`const { S } = await import('/js/state.js'); const { render } = await import('/js/app.js'); S.dialog = { kind: 'notice', text: 'كلمة قصيرة' }; render(); return 1`); return tries(d, 'notice', '.overlay > .dialog'); }],
  ['a book’s window', async () => { await home(d, 200); await d.tapOn('[data-act=homeklib], [data-act=card]'); await nap(2500); return tries(d, 'book', '.overlay > .dialog'); }],
  ['the side menu', async () => { await home(d); if (await d.js('return innerWidth >= 840')) return 'a wide page has none'; await d.js('scrollTo(0, 60)'); await act(d, 'drawer'); return tries(d, 'drawer', '.drawer'); }],
  ['a menu', async () => { await home(d); await d.js(`const { setDrawer } = await import('/js/pieces.js'); setDrawer(false); return 1`); await nap(500); await act(d, 'mybooks'); await nap(1200); if (!await d.js(`return !!document.querySelector('.ddbtn')`)) return 'no books yet'; await d.js('scrollTo(0, 120)'); await nap(300); await d.tapOn('.ddbtn'); return tries(d, 'menu', '.menu'); }],
  ['a held book’s menu', async () => { await home(d); await d.js('scrollTo(0, 60)'); await nap(300); const b = await box(d, '.shelfbook, .card, [data-act=open], [data-ctx]'); if (!b) return 'no book seen'; await d.press(b.x + b.w / 2, b.y + 40, 800); return tries(d, 'ctx', '.ctx, .menu'); }],
  // (an iPad on its side: what opens beside the page and not over all of it)
  ['the search’s suggestions', async () => { if (await d.js('return innerWidth < 840')) return 'only on a wide page'; await home(d); await d.js('scrollTo(0, 120)'); await d.tapOn('.search input'); await nap(900); await d.type('الاستصحاب'); await nap(2500); return tries(d, 'finder', '.finder, .sugg'); }],
  ['a tap beside it closes it', async () => { if (await d.js('return innerWidth < 840')) return 'only on a wide page'; const open = `return !![...document.querySelectorAll('.finder')].find((x) => !x.hidden && x.getBoundingClientRect().height > 4)`; if (!await d.js(open)) return 'closed already';
    const [w, h] = await d.js('return [innerWidth, innerHeight]'), b = await box(d, '.finder'); await d.tap(b.x > 100 ? b.x / 2 : (b.x + b.w + w) / 2, Math.min(b.y + b.h * 0.6, h - 20)); await nap(1500); await d.shot('finder-closed');
    const r = await d.js(`return [(() => { ${open} })(), innerHeight, document.activeElement?.tagName, (await import('/js/state.js')).S.view]`); if (r[0]) throw new Error(JSON.stringify(r)); return r; }],
  ['a menu closed by a tap beside it', async () => { if (await d.js('return innerWidth < 840')) return 'only on a wide page'; await home(d); await act(d, 'mybooks'); await nap(1200); if (!await d.js(`return !!document.querySelector('.ddbtn')`)) return 'no books yet'; await d.tapOn('.ddbtn'); await nap(600); const b = await box(d, '.menu'); if (!b) throw new Error('no menu'); await d.tap(b.x + b.w + 60, b.y + b.h + 12); await nap(900); await d.shot('menu-closed'); const r = [await box(d, '.menu'), await d.js(`const { S } = await import('/js/state.js'); return [S.view, S.menu, S.reader?.book?.title || S.reader?.detail?.title || null]`)]; if (r[0]) throw new Error(JSON.stringify(r)); return r; }],
  ['the page still moves', async () => { await home(d, 0); await act(d, 'home'); await nap(900); const [w, h] = await d.js('return [innerWidth, innerHeight]'), a = await d.js(Y); await d.draw([[w / 2, h * 0.8], [w / 2, h * 0.3, 130]]); await nap(1300); const b = await d.js(Y); if (b - a < 60) throw new Error(`it stays: ${a} ${b}`); return [a, b]; }],
  ...(process.env.WIDE ? [['left upright', async () => { await d.turn('PORTRAIT'); await nap(1500); return 1; }]] : []),
];
