// Khizana itself ended by the system while it is out of sight, or its page alone (PLAT-17): all comes back as it stood, «رجوع» with it, what a list was
// narrowed to, a note half written and the form of a book. Put away by the reader in the list of open apps, it begins at the home page.
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const APP = 'org.khizanalibrary.app';
const DOC = process.env.DOC || `${process.env.KZ || '/home/user/khizana'}/core/tests/fixtures/press/plain.txt`;
const act = (d, name, ds = {}) => d.js(`const { actions } = await import('/js/actions.js'); const el = document.createElement('button'); Object.assign(el.dataset, ${JSON.stringify(ds)}); await actions[${JSON.stringify(name)}](el); return 1`);
const AT = `const { S } = await import('/js/state.js'), { W } = await import('/js/windows.js'), P = S.press, O = S.online; return { born: Math.round(performance.timeOrigin), run: window.KHIZANA_RUN, view: S.view, list: S.view === 'library' && S.libList, author: S.libAuthor || '', by: S.view === 'online' ? [O.by, O.sort, O.results?.total] : null,
  q: S.view === 'results' ? [S.results?.q, S.results.tab] : S.view === 'lexicon' ? document.querySelector('[data-in=lexq]')?.value : '', book: S.view === 'reader' ? [S.reader?.detail?.summary?.id, S.reader?.idx, !!S.reader?.qt, document.body.classList.contains('pdf-open')] : null,
  press: S.view === 'press' && P?.doc ? [P.step, P.full, P.piece, P.meta.title, P.at] : null, add: S.view === 'addfiles' ? [S.add.name, S.add.authors, S.add.files.length] : null, over: S.dialog && [S.dialog.kind, document.querySelector('.dialog textarea, .sheet textarea')?.value], wins: W.list.length, trail: S.history.map((h) => h.label), y: Math.round(scrollY) }`;
const pids = (what) => execSync(`pgrep -f "${what}" || true`, { encoding: 'utf8' }).trim().split('\n').filter(Boolean);
const ended = { program: (d) => { d.sim('terminate', '$', APP); return 1; }, page: () => { const p = pids('com.apple.WebKit.WebContent'); if (p.length) execSync(`kill -9 ${p.join(' ')}`); return p.length; } };
const BEGUN = `return (document.querySelector('main')?.innerText || '').trim().length > 5`;
/** Out of sight, ended (`what`: the program, or its page), seen again: as it stood. */
async function away(d, name, what = 'program', by = 2) {
  let was = await d.js(AT); for (let i = 0; i < 12; i++) { await nap(400); const at = await d.js(AT), rests = at.y === was.y; was = at; if (rests) break; }
  await d.home(); await nap(1800); const n = ended[what](d); await nap(1200); d.front(); const t = Date.now(); let at = null;
  await nap(250); await d.shot(`front-${name}`); await d.until(BEGUN, 40e3, 60);
  const bare = (a) => JSON.stringify({ ...a, born: 0, run: 0, y: 0 }), same = (a) => a && a.born !== was.born && bare(a) === bare(was) && Math.abs(a.y - was.y) <= by;
  for (; Date.now() - t < 25e3;) { at = await d.js(AT, 6e3).catch(() => null); if (same(at)) break; await nap(150); }
  const ms = Date.now() - t; await nap(900); await d.shot(`again-${name}`); at = await d.js(AT);
  if (!n || at.born === was.born) throw new Error('it was not ended');
  if (what === 'program' && at.run === was.run) throw new Error('the program is the same one');
  if (!same(at)) throw new Error(`not as it was: ${JSON.stringify({ was, at })}`);
  return { ms, at };
}
const swipe = async (d, n = 1) => { const [w, h] = await d.js('return [innerWidth, innerHeight]'); for (let i = 0; i < n; i++) { await d.draw([[w / 2, h * 0.75], [w / 2 + 3, h * 0.3, 130]]); await nap(1900); } };
const homePage = (d) => d.js(`const s = await import('/js/state.js'); s.S.dialog = null; s.home({ ask: false }); s.S.history = []; s.S.libAuthor = ''; return 1`);
const book = async (d) => { await act(d, 'mybooks'); await nap(900); await d.tapOn('main [data-act=open]'); await nap(2500); await swipe(d, 1); };
export default (d) => [
  ['a book, from كتبي', async () => { await d.open(); console.log(`     asked: ${await d.allow(6e3)}`); await d.place(); await past(d); await homePage(d); await book(d); return away(d, 'book'); }],
  ['and «رجوع» from it', async () => { await d.place(); await d.js(`const s = await import('/js/state.js'); s.back({ ask: false }); return 1`); await nap(1200); const at = await d.js(AT); await d.shot('back'); if (at.view !== 'library' || !at.list) throw new Error(JSON.stringify(at)); return at; }],
  ['the settings over a book over كتبي', async () => { await homePage(d); await book(d); await act(d, 'settings'); await nap(1000); await swipe(d, 1); return away(d, 'settings'); }],
  ['«رجوع» twice', async () => { const go = async () => { await d.js(`const s = await import('/js/state.js'); s.back({ ask: false }); return 1`); await nap(1500); return d.js(AT); }; const a = await go(); await d.shot('back-book'); const b = await go(); if (a.view !== 'reader' || b.view !== 'library' || !b.list) throw new Error(JSON.stringify([a, b])); return [a, b]; }],
  ['a note half written', async () => {
    await homePage(d); await book(d); await d.js(`const { S } = await import('/js/state.js'), { drawLayers } = await import('/js/app.js'); S.dialog = { kind: 'note', sel: { start: 5, end: 20, idx: S.reader.idx, quote: 'كلمات' }, segs: null, value: 'ملاحظة لم تكتمل' }; drawLayers(); return 1`); await nap(900); return away(d, 'note');
  }],
  ['its page alone ended, the note there', () => away(d, 'note-page', 'page')],
  ['the form of a book', async () => {
    await homePage(d); const data = d.local ? '/tmp' : d.sim('get_app_container', '$', APP, 'data').trim(), f = path.join(data, 'Library/Caches/picked', path.basename(DOC)); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.copyFileSync(DOC, f);
    await d.js(`const { S } = await import('/js/state.js'), { actions } = await import('/js/actions.js'), { addPaths, render } = await import('/js/app.js'); await actions.addfiles(document.createElement('button')); Object.assign(S.add, { name: 'كتاب جديد', authors: ['فلان', 'آخر'] }); await addPaths([${JSON.stringify(f)}]); render(); return 1`, 40e3); await nap(900); return away(d, 'form');
  }],
  ['«الكتب» of one author, down them', async () => { await homePage(d); await act(d, 'klib'); await nap(2500); await d.js(`const { S } = await import('/js/state.js'), O = await import('/js/online.js'); Object.assign(S.online, { by: 'الطوسي', sort: 'title' }); O.netSearch(); return 1`); await nap(3500); await swipe(d, 1); return away(d, 'books', 'program', 80); }],
  ['the mushaf', async () => { await homePage(d); await d.js(`const s = await import('/js/state.js'); await s.live.again.mushaf.open(24); return 1`, 40e3); await nap(2500); return away(d, 'mushaf'); }],
  ['put away by the reader: the home page', async () => {
    await homePage(d); await book(d); const [w, h] = await d.js('return [screen.width, screen.height]'), was = await d.js(AT); d.off = { x: 0, y: 0 };
    await d.home(); await nap(1500);
    await d.draw([[w / 2, h - 2], [w / 2, h * 0.75, 250], [w / 2, h * 0.52, 350]], 1300, 0); await nap(1200); await d.shot('switcher');
    // (its card: in the middle of an iPhone, at the upper right of an iPad with few apps open)
    const [x, y] = d.kind === 'pad' ? [w * 0.79, h * 0.34] : [w / 2, h * 0.5];
    for (let i = 0; i < 3 && pids('Khizana.app/Khizana').length; i++) { await d.draw([[x, y], [x, h * 0.02, 140]]); await nap(1500); await d.shot('put-away'); }
    if (pids('Khizana.app/Khizana').length) throw new Error('it was not put away');
    await d.home(); await nap(900); d.front(); await d.until(BEGUN, 40e3, 60); await nap(3000); await d.shot('from-anew'); const at = await d.js(AT); await d.place();
    if (at.view !== 'library' || at.list || at.wins !== 1 || at.trail.length || at.run === was.run) throw new Error(JSON.stringify(at)); return at;
  }],
];
