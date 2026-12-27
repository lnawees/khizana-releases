// PERF-4 in the real WebKit: how what closes goes, frame by frame, after a real finger's tap. For each way: `late` the ms from the
// finger's leaving to the page's hearing of it, `first` the first frame, `moves` when the sheet has gone 8 px, `half` when half its
// way, `light` when the darkened page is lighter by a tenth, `day` when it is light, `over` when nothing of it is left, `worst` the
// longest wait between two frames.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const J = JSON.stringify;
const DO = (code) => `const { S } = await import('/js/state.js'), { render } = await import('/js/app.js'), { actions } = await import('/js/actions.js'); const act = (n, d = {}) => { const b = document.createElement('b'); Object.assign(b.dataset, d); return actions[n](b); }; ${code}; return 1`;
const WATCH = (panel) => `
  const P = [...document.querySelectorAll(${J(panel)})].find((x) => x.getClientRects().length && !x.matches('[data-gone]'));
  if (!P) throw new Error('no ' + ${J(panel)});
  const dark = () => Math.max(0, ...[...document.querySelectorAll('.overlay, .menu-scrim, .drawer-scrim, .side-scrim')].filter((e) => e.getClientRects().length).map((e) => { const c = getComputedStyle(e), a = c.backgroundColor.match(/(?:rgba\\([^)]*,\\s*|\\/\\s*)([\\d.]+)\\)/); return (a ? +a[1] : 1) * c.opacity; }));
  const cls = P.className.split(' ')[0], place = () => { const e = P.isConnected && P.getClientRects().length ? P : [...document.querySelectorAll('.sheet-ghosts .' + cls)].find((x) => x.getClientRects().length); const r = e?.getClientRects()[0]; return r ? r.x + r.y : null; };
  const from = place(), night = dark(), size = Math.max(P.offsetHeight, 1); window.__way = null;
  document.addEventListener('click', (ev) => {
    const t0 = performance.now(), w = [], late = Math.round(t0 - ev.timeStamp);
    const look = () => { const t = performance.now() - t0; w.push([t, dark(), place()]); if (t < 900) requestAnimationFrame(look); else done(); };
    const at = (f) => { const x = w.find(f); return x ? Math.round(x[0]) : null; };
    const done = () => { let worst = 0; for (let i = 1; i < w.length; i++) worst = Math.max(worst, w[i][0] - w[i - 1][0]);
      window.__way = { late, first: Math.round(w[0][0]), moves: at(([, , y]) => y === null || Math.abs(y - from) > 8), half: at(([, , y]) => y === null || Math.abs(y - from) > size / 2), light: at(([, d]) => d < night * 0.9), day: at(([, d]) => d < 0.02), over: at(([, , y]) => y === null), frames: w.length, worst: Math.round(worst), seen: w.slice(0, 14).map(([t, d, y]) => [Math.round(t), +d.toFixed(2), y === null ? null : Math.round(y - from)].join('/')).join(' ') }; };
    requestAnimationFrame(look);
  }, { capture: true, once: true });
  return innerWidth`;
/** `show` opens it, a finger at `at` (a selector, or a place) closes it. */
const way = (name, show, panel, at) => [name, async (d) => {
  await d.js(DO(`S.dialog = null; S.menu = null; ${show}`)); await nap(2500);
  await d.js(WATCH(panel));
  // (a tall window: its button is brought into sight; the place beside it is over it, whatever the screen)
  const p = typeof at === 'string' ? await d.js(`const e = [...document.querySelectorAll(${J(at)})].find((x) => x.getClientRects().length); e.scrollIntoView({ block: 'nearest' }); await new Promise((f) => setTimeout(f, 300)); const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]`)
    : await d.js(`const r = [...document.querySelectorAll(${J(panel)})].find((x) => x.getClientRects().length)?.getBoundingClientRect(), [x, y] = [Math.min(${at[0]}, innerWidth - 30), ${at[1]}]; return r && x > r.left && x < r.right && y > r.top && y < r.bottom ? [x, r.top / 2] : [x, y]`);
  await d.tap(...p);
  await d.until('return !!window.__way', 20e3); await nap(600);
  return d.js('return window.__way');
}];
const BOOK = (id, i) => `const { openBook } = await import('/js/reader.js'); await openBook(${id}, 0, ${i}, null, { fresh: true })`;
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); await d.turn('PORTRAIT'); await nap(1500); return d.js('return [innerWidth, innerHeight, document.body.className]'); }],
  ['three books in three windows', async () => {
    await d.js(DO(`S.dialog = null; S.scroll = true; const id = S.books.find((b) => !b.quran)?.id || 1e9 + 8990; ${BOOK('id', 6)}`)); await nap(4000);
    for (const [id, i] of [['1e9 + 8984', 9], ['1e9 + 1506', 12]]) { await d.js(DO(`const { openInWindow } = await import('/js/windows.js'); await openInWindow({ title: 'ن', book: ${id}, open: async () => { ${BOOK(id, i)} } })`)); await nap(4000); }
    return d.js(`const W = await import('/js/windows.js'); return [W.W.list?.length, document.querySelector('main')?.innerText.length]`);
  }],
  way('«النوافذ», a tap beside it', `act('wins')`, '.wsheet', [410, 60]),
  way('«النوافذ», a tap beside it, again', `act('wins')`, '.wsheet', [410, 60]),
  way('«النوافذ», another window', `act('wins')`, '.wsheet', '.wcard:not(.on) .wc-go'),
  way('الفهرس, a tap beside it', `S.sideOpen = true; render()`, '.side', [410, 60]),
  way('«Aa», a tap beside it', `S.menu = 'raa'; render()`, '.rsheet', [410, 60]),
  way('«عن الكتاب», a tap beside it', `act('aboutbook')`, '.dialog', [410, 60]),
  way('«عن الكتاب», its ✕ or «إغلاق»', `act('aboutbook')`, '.dialog', '.dialog [data-act="closedialog"]'),
  way('the side menu, a tap beside it', `(await import('/js/state.js')).home({ ask: false }); await new Promise((r) => setTimeout(r, 900)); act('drawer')`, '.drawer', [60, 600]),
].map(([n, f]) => [n, () => f(d)]);
