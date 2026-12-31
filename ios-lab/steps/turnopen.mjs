// What is open while an iPad or an iPhone is turned (a small window over its button, a menu, a sheet): is it drawn where the page says it stands?
// Each is seen twice after the turn: as it came, and once more after it was taken out and put back; the two pictures must be alike.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const W = 1180;
const put = (d, code, t = 30e3) => d.js(`const { S } = await import('/js/state.js'), { render } = await import('/js/app.js'), { actions } = await import('/js/actions.js'), el = (o = {}) => { const e = document.createElement('button'); Object.assign(e.dataset, o); return e; }; ${code}`, t);
const go = async (d, n, v) => { await put(d, `S.menu = S.dialog = null; actions[${JSON.stringify(n)}](el(${v ? JSON.stringify({ v }) : ''})); return 1`); await nap(1800); };
const PANEL = '.menu, .ctx, .overlay > .dialog, .npanel, .newspanel, .fnpop, .side';
const at = (d) => d.js(`const v = visualViewport, r = (e) => { const b = e.getBoundingClientRect(); return [b.x, b.y, b.width, b.height].map(Math.round); };
  return { size: innerWidth + 'x' + innerHeight, scroll: Math.round(scrollY), vv: [v.offsetTop, v.pageTop, v.height].map(Math.round), open: [...document.body.querySelectorAll('${PANEL}')].filter((e) => e.getClientRects().length && !e.closest('[data-gone]')).map((e) => ({ c: e.className.slice(0, 40), r: r(e), up: e.offsetParent ? [e.offsetParent.className.slice(0, 20), r(e.offsetParent)] : null, tr: getComputedStyle(e).transform, tl: getComputedStyle(e).translate, wc: getComputedStyle(e).willChange, an: e.getAnimations().length, st: (e.getAttribute('style') || '').slice(0, 80) })) }`);
const again = (d) => d.js(`for (const e of document.body.querySelectorAll('${PANEL}')) { const s = e.style.display; e.style.display = 'none'; void e.offsetHeight; e.style.display = s; void e.offsetHeight; } return 1`);
const book = async (d) => {
  await put(d, `const { openBook } = await import('/js/reader.js'); S.menu = S.dialog = null; S.sideOpen = false; const b = S.books.filter((x) => !x.quran && !x.scanned && !x.pdf_own)[0]; if (b) await openBook(b.id, 0, 12, null, { fresh: true }); else openBook(1e9 + 1, 0, 12, null, {}); return 1`);
  await nap(3500);
  if (!await d.js(`return document.body.matches('.mbars')`)) { const [x, y] = await d.js('return [innerWidth / 2, innerHeight / 2]'); await d.tap(x, y); await nap(900); }
};
const one = (d, name, open) => [name, async () => {
  const say = [];
  for (const [a, b] of [['PORTRAIT', 'LANDSCAPE'], ['LANDSCAPE', 'PORTRAIT']]) {
    await d.turn(a); await open(); const was = await at(d);
    await d.turn(b); const soon = await at(d); await nap(1500); const now = await at(d);
    const n = b === 'LANDSCAPE' ? 'side' : 'up';
    await d.shot(`${name}-${n}-came`, W); await again(d); await nap(400); await d.shot(`${name}-${n}-again`, W); const then = await at(d);
    say.push({ to: n, was, soon: soon.open.map((o) => o.r), now, then: then.open.map((o) => o.r) });
    await put(d, 'S.menu = S.dialog = S.ctx = null; S.sideOpen = false; render(); return 1'); await nap(500);
  }
  return say;
}];

export default (d) => [
  ['the app', async () => { await d.open(); await d.place(); await past(d); await d.turn('PORTRAIT'); return d.js('return document.body.className'); }],
  one(d, 'letters', async () => { await book(d); await d.tapOn('[data-act="menu"][data-menu="raa"]'); await nap(900); }),
  one(d, 'pdf', async () => { await book(d); await d.tapOn('[data-act="rpdf"]'); await nap(1500); }),
  one(d, 'index', async () => { await book(d); await d.tapOn('.rtools [data-act="sidedrawer"], .side-toggle'); await nap(1000); }),
  one(d, 'sort', async () => { await go(d, 'mybooks'); await d.tapOn('main [data-act="menu"][data-menu="sort"], .sortbtn, main [aria-haspopup="menu"]'); await nap(900); }),
  one(d, 'more', async () => { await go(d, 'drhome'); await d.tapOn('.top [data-act="menu"], header [aria-haspopup="menu"]'); await nap(900); }),
  one(d, 'filter', async () => { await go(d, 'klib'); await d.tapOn('main [data-menu="netfilter"], main [data-act*="filter"]'); await nap(1200); }),
  one(d, 'window', async () => { await go(d, 'klib'); await put(d, `const { openCard } = await import('/js/online.js'); openCard('1', 'khizana'); return 1`); await nap(2500); }),
  ['home again', async () => { await d.turn('PORTRAIT'); await go(d, 'drhome'); }],
];
