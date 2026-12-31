// Every main screen of a device held upright and on its side, after the owner's report of 2026-12-30 (landscape differs from portrait, missing
// buttons, empty spaces): pictures of both, and what the program's own check asks (tools/ui-check/same.js: the same buttons in the same order, one
// search box, a bit of what comes next at the foot), here in the device's own WebKit, turned as a hand turns it.
import { createRequire } from 'node:module';
import path from 'node:path';
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const { buttons, goesOn, PLACES } = createRequire(import.meta.url)(path.join(process.env.KZ, 'tools/ui-check/same.js')).look;
const W = 1180;
const put = (d, code, t = 30e3) => d.js(`const { S } = await import('/js/state.js'), { render } = await import('/js/app.js'), { actions } = await import('/js/actions.js'), el = (o = {}) => { const e = document.createElement('button'); Object.assign(e.dataset, o); return e; }; ${code}`, t);
const go = async (d, n, v) => { await put(d, `S.menu = S.dialog = null; actions[${JSON.stringify(n)}](el(${v ? JSON.stringify({ v }) : ''})); return 1`); await settled(d); };
/** Until nothing that is on the screen is on its way: grey rows, covers. */
async function settled(d, most = 9000) {
  await nap(500);
  await d.until(`return ![...document.body.querySelectorAll('main .sk, main .skel, main .hm-wait, .covwait')].some((e) => { const r = e.getBoundingClientRect(); return r.width && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth; })`, most, 150).catch(() => {});
  await nap(500);
}
const look = async (d) => ({ ...await d.js(`return (${buttons})()`), foot: await d.js(`return (${goesOn})()`), size: await d.js('return `${innerWidth}x${innerHeight}`') });
const OWN = ['footpanel', 'foldernew', 'notefolder']; // (a tool's panel at the foot has an arrow more than beside the page, and the folders of the notes come over the list by their button upright: they are there by themselves on its side)
const differ = (a, b) => [...a.filter((x) => !b.includes(x) && !OWN.includes(x)).map((x) => `«${x}» only first`), ...b.filter((x) => !a.includes(x) && !OWN.includes(x)).map((x) => `«${x}» only then`)];
const alike = (how, a, b) => { const o = [...differ(a.bars, b.bars), ...differ(a.page, b.page)]; if (!o.length && a.bars.join() !== b.bars.join()) o.push(`another order: ${a.bars.join(' ')} | ${b.bars.join(' ')}`); return o.length ? [`${how}: ${o.slice(0, 8).join(', ')}`] : []; };
const said = (how, x) => [...(x.boxes > 1 ? [`${how}: ${x.boxes} search boxes`] : []), ...x.foot.map((f) => `${how}: ${f}`)];
const tell = (wrong, more) => { if (wrong.length) throw new Error(`${wrong.join(' ; ')}${more ? ` (${more})` : ''}`); return more; };

/** One screen: upright, turned on its side, opened there, and turned back. */
const place = (d, name, open, { again = true, both = true } = {}) => [name, async () => {
  await d.turn('PORTRAIT'); await open(); const a = await look(d); await d.shot(`${name}-upright`, W); const wrong = both ? said('upright', a) : [];
  await d.turn('LANDSCAPE'); await settled(d); const b = await look(d); await d.shot(`${name}-side`, W); wrong.push(...alike('turned on its side', a, b));
  if (again) { await go(d, name === 'home' ? 'mybooks' : 'drhome'); await open(); const c = await look(d); wrong.push(...alike('opened on its side', a, c), ...said('on its side', c)); if (c.foot.length) await d.shot(`${name}-side-opened`, W); }
  await d.turn('PORTRAIT'); await settled(d); wrong.push(...alike('turned back', a, await look(d)));
  return tell(wrong, `${a.size}, ${b.size}; ${a.bars.length} buttons in the bars`);
}];
const NAMES = { drhome: 'home', mybooks: 'mybooks', klib: 'klib', notes: 'notes', downloads: 'downloads', news: 'news', settings: 'settings', tools: 'tools', speclibs: 'speclibs', risala: 'risala' };
const mid = (d) => d.js('return [innerWidth / 2, innerHeight / 2]');
const book = async (d) => {
  await put(d, `const { openBook } = await import('/js/reader.js'); S.menu = S.dialog = null; S.sideOpen = false; const b = S.books.filter((x) => !x.quran && !x.scanned && !x.pdf_own)[0]; if (!b) throw new Error('no book here'); await openBook(b.id, 0, 12, null, { fresh: true }); return 1`);
  await settled(d); await nap(700);
};
const net = async (d, n, part, idx, more = '{}') => { await put(d, `const { openBook } = await import('/js/reader.js'); S.menu = S.dialog = null; openBook(1e9 + ${n}, ${part}, ${idx}, null, ${more}); return 1`); await d.until(`const { S } = await import('/js/state.js'); return S.view === 'reader' && !!S.reader?.page`, 60e3); await nap(3500); };
const bars = async (d) => { if (!await d.js(`return document.body.matches('.mbars')`)) { const [x, y] = await mid(d); await d.tap(x, y); await nap(800); } };

export default (d) => [
  ['the app', async () => { await d.open(); await d.place(); await past(d); await d.turn('PORTRAIT'); return d.js('return document.body.className'); }],
  ...['PORTRAIT', 'LANDSCAPE'].map((o) => [`two books chosen in «الكتب» and downloaded, ${o.toLowerCase()}`, async () => {
    await d.turn(o); await go(d, 'klib');
    await d.tapOn('main .pickbtn'); await nap(700);
    const free = await d.js(`return [...document.body.querySelectorAll('[data-act="nettick"]:not([disabled])')].map((e) => e.getBoundingClientRect()).map((r) => ({ r, a: Math.max(r.top, 110), b: Math.min(r.bottom, innerHeight - 90) })).filter((x) => x.r.width && x.b - x.a > 60).slice(0, 2).map((x) => [x.r.x + x.r.width / 2, (x.a + x.b) / 2])`);
    if (free.length < 2) { await d.js('window.scrollBy(0, 420); return 1'); await nap(700); free.splice(0, 9, ...await d.js(`return [...document.body.querySelectorAll('[data-act="nettick"]:not([disabled])')].map((e) => e.getBoundingClientRect()).map((r) => ({ r, a: Math.max(r.top, 110), b: Math.min(r.bottom, innerHeight - 90) })).filter((x) => x.r.width && x.b - x.a > 60).slice(0, 2).map((x) => [x.r.x + x.r.width / 2, (x.a + x.b) / 2])`)); }
    for (const p of free) { await d.tap(...p); await nap(500); }
    await d.shot(`picking-${o.toLowerCase()}`, W); const n = await d.js(`return new Set([...document.body.querySelectorAll('[data-act="nettick"][aria-pressed="true"]')].map((e) => e.dataset.id)).size`);
    await d.tapOn('.npickbar [data-act="netaddmany"]'); await nap(1800); await d.shot(`picked-${o.toLowerCase()}`, W);
    const q = await d.js(`return { bar: !!document.body.querySelector('.npickbar'), toast: document.body.querySelector('.toast')?.innerText || '', downloads: document.body.querySelector('[data-act="downloads"]')?.innerText || '' }`);
    if (n < 2) throw new Error(`${n} chosen: ${JSON.stringify(q)}`); return { chosen: n, ...q }; }]),
  ['until they are here', async () => { const t = Date.now(); await go(d, 'mybooks'); await d.until(`const { S } = await import('/js/state.js'); return S.books.filter((b) => !b.quran && !b.scanned && !b.pdf_own).length >= 3`, 40e3, 1000); return `${Math.round((Date.now() - t) / 1000)} s, ${await put(d, 'return S.books.length')} books`; }], // (its books are read again as «كتبي» stands)
  ...PLACES.map(([n, v]) => place(d, NAMES[v || n], async () => { if (n === 'news') await go(d, 'drhome'); await go(d, n, v); })), // (the notices are a panel over the page that was there)
  place(d, 'mybooks-menu', async () => { await go(d, 'mybooks'); await d.tapOn('main [data-act="menu"][data-menu^="book-"]'); await nap(900); }, { again: false, both: false }), // (a book's «⋯», at its button)
  place(d, 'book', () => book(d), { again: false, both: false }),
  place(d, 'book-bars', async () => { await book(d); await bars(d); }, { again: false, both: false }),
  place(d, 'book-letters', async () => { await book(d); await bars(d); await d.tapOn('[data-act="menu"][data-menu="raa"]'); await nap(900); }, { again: false, both: false }),
  place(d, 'book-index', async () => { await book(d); await bars(d); await d.tapOn('.rtools [data-act="sidedrawer"], .side-toggle'); await nap(1000); }, { again: false, both: false }),
  place(d, 'book-search', async () => { await book(d); await put(d, `const { searchInBook } = await import('/js/reader.js'); await searchInBook('الحسين'); return 1`); await nap(1500); }, { again: false, both: false }),
  place(d, 'results', async () => { await put(d, `S.menu = S.dialog = null; const m = await import('/js/results.js'); m.searchAll('زيارة عاشوراء'); return 1`); await nap(3000); await settled(d, 15e3); }, { again: false, both: false }),
  place(d, 'quran', async () => { await net(d, 3442, 0, 3); }, { again: false, both: false }),
  place(d, 'readings', async () => {
    await net(d, 3442, 0, 3, '{ qt: true }');
    const w = await d.js(`const e = document.body.querySelectorAll('.mushaf .mtext .mw[data-v]')[25], r = e?.getBoundingClientRect(); return r ? [r.x + r.width / 2, r.y + r.height / 2] : null`); if (w) { await d.tap(...w); await nap(3500); }
  }, { again: false, both: false }),
  place(d, 'kifaya', async () => {
    await put(d, `S.menu = S.dialog = null; actions.shuruh(el({ v: '194' })); return 1`); await nap(3000);
    await put(d, `const t = S.shr; if (![...t.on].length) for (const b of t.info.books.slice(0, 4)) t.on.add(b.lib); t.mode = 'start'; actions.shrtoc({ dataset: { v: '9' } }); return 1`); await nap(4000);
    const w = await d.js(`const e = [...document.body.querySelectorAll('.shr-pg .shr-lk')].filter((x) => { const r = x.getClientRects()[0]; return r && r.top > 160 && r.bottom < innerHeight * .5; })[3], r = e?.getClientRects()[0]; return r ? [r.right - 14, r.top + r.height / 2] : null`); if (w) { await d.tap(...w); await nap(3000); }
  }, { again: false, both: false }),
  place(d, 'press', async () => { await go(d, 'press'); }, { again: false }),
  // --- by a finger
  ['the panel at the foot is pulled up and down by its head', async () => {
    await d.turn('PORTRAIT');
    const head = () => d.js(`const h = document.body.querySelector('.shr-panel.foot > .shr-phead'), r = h?.getBoundingClientRect(); return r ? { x: r.x + r.width * .4, y: r.y + r.height / 2, up: document.body.classList.contains('foot-up'), h: innerHeight } : null`);
    await put(d, `S.menu = S.dialog = null; actions.shuruh(el({ v: '194' })); return 1`); await nap(3000);
    await put(d, `const t = S.shr; t.mode = 'start'; actions.shrtoc({ dataset: { v: '9' } }); return 1`); await nap(3500);
    const a = await head(); if (!a) return 'no panel at the foot on this device';
    const pull = async (to) => { const p = await head(); await d.draw([[p.x, p.y], [p.x, to, 260]], 80); await nap(900); return head(); };
    const up = a.up ? a : await pull(a.h * .4), down = await pull(a.h - 30), again = await pull(a.h * .4);
    await d.shot('panel-pulled', W);
    if (!up.up || down.up || !again.up) throw new Error(JSON.stringify([a, up, down, again]));
    return [up.y, down.y, again.y].map(Math.round); }],
  ['a row of the home page goes sideways by a finger', async () => {
    await go(d, 'drhome');
    const r = await d.js(`const e = [...document.body.querySelectorAll('main .hrow')].find((x) => x.scrollWidth > x.clientWidth + 40), b = e?.getBoundingClientRect(); if (!b) return null; e.id = 'kzrow'; return [b.x + b.width / 2, b.y + b.height / 2, e.scrollLeft]`);
    if (!r) return 'every row fits'; await d.draw([[r[0] - 120, r[1]], [r[0] + 160, r[1] + 3, 220]]); await nap(1500);
    const s = await d.js(`return document.getElementById('kzrow').scrollLeft`); if (Math.abs(s - r[2]) < 60) throw new Error(`it stood still: ${r[2]} → ${s}`); return `${Math.round(r[2])} → ${Math.round(s)}`; }],
  ['a book turned on the page keeps its place', async () => {
    await d.turn('PORTRAIT'); await book(d); await d.draw([[300, 700], [300, 330, 500]], 250); await nap(1500);
    const at = `const { S } = await import('/js/state.js'); const m = document.body.querySelector('[data-keep=main]'); for (const p of m.querySelectorAll('.paper p, .paper h3, .paper .pl')) { const r = p.getBoundingClientRect(); if (r.height && r.bottom > 120) return { page: S.reader.idx, words: p.innerText.replace(/\\s+/g, ' ').slice(0, 40), y: Math.round(r.top) }; }`;
    const a = await d.js(at); await d.turn('LANDSCAPE'); await nap(1200); const b = await d.js(at); await d.shot('kept-side', W); await d.turn('PORTRAIT'); await nap(1200); const c = await d.js(at);
    if (a.page !== b.page || a.page !== c.page) throw new Error(JSON.stringify([a, b, c])); return [a, b, c]; }],
  ['home again', async () => { await d.turn('PORTRAIT'); await go(d, 'drhome'); }],
];
