// What an iPhone saves and adds (LIB-34, EXP-6, EXP-9, EXP-14): a folder chosen in the system's own window, a book, a long one, the results and the
// sources as PDF, a book as text; each file as it stands in Files afterwards, copied to $OUT.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { nap } from '../drive.mjs';
import { past } from './look.mjs';

const OUT = process.env.OUT || '/tmp', say = (...a) => console.log('    ', ...a);
const run = (c, ...a) => { try { return execFileSync(c, a, { encoding: 'utf8', maxBuffer: 9e7 }); } catch (e) { return `! ${String(e.stderr || e.message).slice(0, 300)}`; } };
/** What stands on the screen, the system's own windows too: [{ kind, words, x, y }] in points of the screen. */
async function parts(d) {
  const out = [], go = (n) => { const r = n.rect || {}; if ((n.label || n.name) && r.width > 0 && r.height > 0) out.push({ kind: n.type, words: n.label || '', id: n.rawIdentifier || n.name || '', x: r.x + r.width / 2, y: r.y + r.height / 2, seen: n.isVisible !== '0', on: n.isEnabled !== '0' }); for (const c of n.children || []) go(c); };
  go((await d.ask('GET', `${d.s}/source?format=json`)).value); return out;
}
const told = (l) => l.filter((p) => p.seen && /Button|Cell|StaticText|TextField|NavigationBar/.test(p.kind)).map((p) => `${p.kind}:${p.words || p.id}`).join(' | ').slice(0, 1200);
async function touch(d, re, wait = 20000, kinds = /Button|Cell|StaticText|Image|Icon/) {
  for (const end = Date.now() + wait; ; await nap(500)) {
    const l = await parts(d).catch(() => []), e = l.find((p) => p.seen && p.on && kinds.test(p.kind) && (re.test(p.words) || re.test(p.id)));
    if (e) { await d.tap(e.x - d.off.x, e.y - d.off.y); return e.words || e.id; }
    if (Date.now() > end) throw new Error(`not seen: ${re}; there is: ${told(l)}`);
  }
}
let STORE = '';
const files = (dir) => fs.existsSync(dir) ? fs.readdirSync(dir, { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? files(path.join(dir, f.name)) : [path.join(dir, f.name)])) : [];
let had = new Set();
const mark = () => { had = new Set(files(STORE)); };
const saved = (name) => files(STORE).filter((f) => !had.has(f) && !f.includes('/.Trash')).map((f, i) => { const to = path.join(OUT, `${name}${i || ''}${path.extname(f)}`); fs.copyFileSync(f, to); return `${f.slice(STORE.length + 1)} ${fs.statSync(f).size} b`; });
const mem = () => run('bash', '-c', 'for p in $(pgrep -f "Khizana.app/Khizana") $(pgrep -f com.apple.WebKit.WebContent); do ps -o rss=,comm= -p $p; done').trim().split('\n').map((l) => l.trim().replace(/(\d+)\s+.*\/(.*)$/, '$2 $1')).join(' · ');
const act = (d, a, arg = {}) => d.js(`const { actions } = await import('/js/actions.js'); const b = document.createElement('button'); Object.assign(b.dataset, ${JSON.stringify(arg)}); await actions.${a}(b); return 1`);
const show = (d, g) => d.js(`const { S } = await import('/js/state.js'), { render } = await import('/js/app.js'); S.dialog = ${JSON.stringify(g)}; render(); return 1`);
const done = (d, t = 60000) => d.until(`const { S } = await import('/js/state.js'); const D = S.dialog; return D && !D.busy && (D.done || D.files || D.error) ? JSON.stringify({ done: D.done, files: D.files, error: D.error }) : null`, t);
const SAVE = /^(save|حفظ)$/i, OPEN = /^(open|فتح)$/i;
let ids = []; const of = (t) => ids.find((b) => b[1].includes(t))?.[0];
/** «حفظ» in the system's window, once it stands there; how long it took to come. */
const keep = async (d, name, wait = 60000) => { const t = Date.now(); let n = 0; for (;;) { const l = await parts(d).catch(() => []); if (l.some((p) => p.seen && SAVE.test(p.words))) break; if (Date.now() - t > wait) throw new Error(`no window to save in: ${told(l)}`); await nap(300); n++; } const ms = Date.now() - t; await nap(2500); await d.shot(name); await touch(d, SAVE); return ms; };

/** The system's window drawn down by a finger, as one leaves it from inside a folder, where it has no «Cancel». */
const away = (d) => d.draw([[201 - d.off.x, 88 - d.off.y], [201 - d.off.x, 300 - d.off.y, 120], [201 - d.off.x, 830 - d.off.y, 160]]);

export default (d) => [
  ['home, with a folder of books in Files', async () => {
    const at = d.sim('get_app_container', '$', 'com.apple.DocumentsApp', 'groups').trim(); say(at.replace(/\n/g, ' ; ').slice(0, 600));
    const own = at.split('\n').map((l) => l.trim().split(/\t|\s{2,}/)).find((l) => /FileProvider\.LocalStorage/.test(l[0])); STORE = path.join(own ? own[1] : d.sim('get_app_container', '$', 'com.apple.DocumentsApp', 'group.com.apple.FileProvider.LocalStorage').trim(), 'File Provider Storage');
    fs.rmSync(path.join(STORE, 'كتب'), { recursive: true, force: true }); fs.mkdirSync(path.join(STORE, 'كتب'), { recursive: true }); run('python3', path.join(process.env.TOOLS, '..', 'books.py'), path.join(STORE, 'كتب')); say(files(STORE).map((f) => f.slice(STORE.length + 1)).join(' | '));
    await d.open(); say('asked at once:', await d.allow(6e3)); await d.place(); await past(d); say('asked:', await d.allow(6e3)); await nap(1500); await d.shot('home'); return 1;
  }],
  ['the window that adds books', async () => { await act(d, 'bulk'); await nap(1000); await d.shot('bulk'); return d.js('return [...document.querySelectorAll("[data-act]")].filter((e) => e.getClientRects().length).map((e) => e.dataset.act + ":" + e.textContent.trim().slice(0, 20)).join(" | ")'); }],
  ['the folder: left without one', async () => { await d.tapOn('[data-act="bulkfolder"]'); await nap(3500); await d.shot('folder'); say(told(await parts(d))); await away(d); await nap(1500); return d.js('const { S } = await import("/js/state.js"); return JSON.stringify([S.view, S.bulk.copying, S.bulk.books.length])'); }],
  ['the folder chosen', async () => {
    await d.tapOn('[data-act="bulkfolder"]'); await nap(3000);
    let l = await parts(d); if (!l.some((p) => p.seen && /^كتب/.test(p.words))) { if (l.some((p) => p.seen && /^(browse|تصفح|تصفّح)$/i.test(p.words))) { await touch(d, /^(browse|تصفح|تصفّح)$/i); await nap(1200); } l = await parts(d); if (!l.some((p) => p.seen && /^كتب/.test(p.words))) { say(told(l)); await touch(d, /on my iphone|على الـ? ?iphone/i); await nap(1200); } }
    await touch(d, /^كتب/); await nap(1500); await d.shot('folder-in'); say(told(await parts(d)));
    await d.js('window.seen = []; const { S } = await import("/js/state.js"); window.eye = setInterval(() => { const x = JSON.stringify([!!S.bulk.copying, !!S.bulk.busy, S.bulk.books.length]); if (window.seen.at(-1) !== x) window.seen.push(x); }, 40); return 1');
    await touch(d, OPEN); await d.until('const { S } = await import("/js/state.js"); return window.seen.length > 1 && !S.bulk.busy && !S.bulk.copying && !S.bulk.run', 90000); await nap(900); await d.shot('sorted');
    return d.js('clearInterval(window.eye); const { S } = await import("/js/state.js"); return JSON.stringify({ seen: window.seen, books: S.bulk.books.map((b) => [b.title, b.parts?.length, b.error]), left: S.bulk.left || S.bulk.failed })');
  }],
  ['added', async () => {
    await d.until(`const { api } = await import('/js/api.js'); const { S } = await import('/js/state.js'); return !S.bulk?.run && (await api('books')).length >= 3`, 120000); await nap(1500); await d.shot('added');
    ids = JSON.parse(await d.js(`const { api } = await import('/js/api.js'); const L = await api('books'); return JSON.stringify(L.map((b) => [b.id, b.title, b.pages]))`)); return ids;
  }],
  ['a book with notes, as PDF', async () => {
    await d.js(`const { api } = await import('/js/api.js'); await api('add_annotation', { book: ${of('كفاية')}, part: 0, page: 0, start: 30, end: 90, kind: 'highlight', colour: 'yellow' }); await api('add_annotation', { book: ${of('كفاية')}, part: 0, page: 2, start: 20, end: 60, kind: 'note', note: 'هذه ملاحظة للتجربة\\nسطرها الثاني', colour: 'green' }); return 1`);
    mark(); await show(d, { kind: 'export', id: of('كفاية'), expKind: 'pdf', opts: { notes: true, highlights: true, bookmarks: true }, part: null }); await nap(800); await d.shot('export-window');
    await d.tapOn('[data-act="doexport"]'); const ms = await keep(d, 'export-save'); const r = await done(d); await nap(600); await d.shot('exported'); return { ms, r, f: saved('book') };
  }],
  ['saving left without a place', async () => {
    mark(); await show(d, { kind: 'export', id: of('كفاية'), expKind: 'pdf', opts: { notes: true, highlights: true, bookmarks: true }, part: null }); await nap(600); await d.tapOn('[data-act="doexport"]');
    const t = Date.now(); while (!(await parts(d).catch(() => [])).some((p) => p.seen && SAVE.test(p.words))) { if (Date.now() - t > 40000) throw new Error('no window to save in'); await nap(300); } await nap(1200); await d.shot('to-leave');
    // (its window drawn down by a finger, as one leaves it from inside a folder, where it has no «Close»)
    await away(d); await nap(2500); await d.shot('left'); const l = await parts(d); if (l.some((p) => p.seen && SAVE.test(p.words))) throw new Error(`it stands there still: ${told(l)}`);
    return [await d.js('const { S } = await import("/js/state.js"); return JSON.stringify(S.dialog)'), saved('left')]; }],
  ['a long book as PDF', async () => {
    mark(); await show(d, { kind: 'export', id: of('طويل'), expKind: 'pdf', opts: { notes: true, highlights: true, bookmarks: true }, part: null }); await nap(600); say('before', mem()); let top = '';
    await d.tapOn('[data-act="doexport"]'); const t = Date.now(), eye = setInterval(() => { top += `${Math.round((Date.now() - t) / 1000)}s ${mem()} ; `; }, 4000); await nap(2500); await d.shot('long-at-work'); let ms;
    try { ms = await keep(d, 'long-save', 240000); } finally { clearInterval(eye); } const r = await done(d, 120000); return { ms, top, r, f: saved('long') };
  }],
  ['three volumes as text', async () => { mark(); await show(d, null); await act(d, 'txtdlg', { id: of('جواهر') }); await nap(1000); await d.shot('txt-window'); await d.tapOn('[data-act="dotxt"]'); const ms = await keep(d, 'txt-save'); const r = await done(d); await nap(500); await d.shot('txt-done'); return { ms, r, f: saved('volumes') }; }],
  ['one volume as text', async () => { mark(); await show(d, null); await act(d, 'txtdlg', { id: of('كفاية') }); await nap(1000); await d.tapOn('[data-act="dotxt"]'); const ms = await keep(d, 'txt1-save'); const r = await done(d); return { ms, r, f: saved('volume') }; }],
  ['the results as PDF', async () => {
    mark(); await d.js(`const { S } = await import('/js/state.js'), { render } = await import('/js/app.js'), { searchAll } = await import('/js/results.js'); S.dialog = null; render(); S.q = 'المسألة'; await searchAll('المسألة'); return 1`); await nap(3000); await d.shot('results');
    await act(d, 'resexport'); await nap(900); await d.shot('results-window'); await d.tapOn('[data-act="doresexport"]'); const ms = await keep(d, 'results-save', 90000); const r = await done(d); await nap(500); await d.shot('results-done'); return { ms, r, f: saved('results') };
  }],
  ['the sources as PDF', async () => {
    mark(); await d.js(`const { S } = await import('/js/state.js'), { render } = await import('/js/app.js'), { actions } = await import('/js/actions.js'); S.dialog = null; render(); await actions.sources(); S.src.ids = S.books.map((b) => 'b:' + b.id); render(); await actions.srcnext(); return 1`); await nap(1800);
    await act(d, 'srcsave'); await nap(900); await d.shot('sources-window'); await d.tapOn('[data-act="srcpdf"]'); const ms = await keep(d, 'sources-save'); const r = await done(d); return { ms, r, f: saved('sources') };
  }],
  ['nothing is left behind', async () => { const c = d.sim('get_app_container', '$', 'org.khizanalibrary.app', 'data').trim(); return [run('bash', '-c', `cd '${c}'; find tmp Library/Caches -type f -newer /tmp/phone.udid 2>/dev/null | grep -vE 'WebKit|com.apple|fsCached' | head -40`), mem()].join('\n'); }],
];
