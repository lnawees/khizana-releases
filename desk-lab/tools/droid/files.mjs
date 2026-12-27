// The walk through what a phone saves and adds (LIB-34, EXP-6, EXP-9, EXP-14), after files.sh put the books on it
import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
const d = await import('./droid.mjs'); const { OUT, PKG, adb, sh, soft, nap, say, shot, step, link, js, until, parts, touch, press, start, pid, calm } = d;
const run = (c, ...a) => { try { return execFileSync(c, a, { encoding: 'utf8', maxBuffer: 9e7 }); } catch (e) { return `! ${String(e.stderr || e.message).slice(0, 300)}`; } };
const mem = () => soft(`dumpsys meminfo ${PKG} | grep -E 'TOTAL PSS|TOTAL RSS'`).trim().replace(/\s+/g, ' ');
const saved = () => soft('find /sdcard/Download /sdcard/Documents -type f -newer /data/local/tmp/mark').trim().split('\n').filter(Boolean);
const mark = () => { sh('touch /data/local/tmp/mark'); };
/** The phone's own chooser of a folder: down to it, and «use this folder», «allow». */
const folder = async (...way) => { for (const w of way) { await touch(new RegExp(`^${w}$`), 12000); await nap(700); } shot('folder'); await touch(/^use this folder$/i); await nap(600); shot('allow'); await touch(/^allow$/i); };
const look = (f, name, pages) => { const to = `/tmp/${name}.pdf`; adb('pull', f, to); say(run('pdfinfo', to).split('\n').filter((l) => /Title|Creator|Producer|Pages|Page size|File size/.test(l)).join(' · ')); for (const p of pages) run('pdftoppm', '-r', '70', '-png', '-f', String(p), '-l', String(p), to, `${OUT}/${name}`); return to; };
const done = (t = 60000) => until(`const { S } = await import('/js/state.js'); const D = S.dialog; return D && !D.busy && (D.done || D.files) ? JSON.stringify({ done: D.done, files: D.files, ms: Date.now() }) : null`, t);

await step('opens', async () => { start(); const p = await link(); await until('return !!document.querySelector("#app, .app, main")'); await calm(); await js('location.reload(); return 1').catch(() => 0); await nap(3000); await link(); await until('return !!document.querySelector("[data-act]")'); shot('home'); return p; });
await step('the window that adds books', async () => { await js(`const { actions } = await import('/js/actions.js'); actions.bulk(); return 1`); await nap(900); shot('bulk'); return js('return [...document.querySelectorAll("[data-act]")].filter((e) => e.getClientRects().length).map((e) => e.dataset.act + ":" + e.textContent.trim().slice(0, 20)).join(" | ")'); });
await step('the folder: left without one', async () => { await press('[data-act="bulkfolder"]'); await nap(2500); shot('tree'); say(parts().map((p) => p.text || p.desc).filter(Boolean).join(' | ').slice(0, 600)); sh('input keyevent 4'); await nap(1500); return js('const { S } = await import("/js/state.js"); return JSON.stringify([S.view, S.bulk.copying, S.bulk.books.length])'); });
await step('the folder chosen', async () => {
  await press('[data-act="bulkfolder"]'); await nap(2500);
  if (!parts().some((p) => p.text === 'كتب')) { if (!parts().some((p) => p.text === 'Download')) { await touch(/show roots/i); await nap(900); shot('roots'); await touch(/sdk_gphone|Android SDK/); await nap(900); } await touch(/^Download$/); await nap(900); }
  const t = Date.now(); await js('window.seen = []; const { S } = await import("/js/state.js"); window.eye = setInterval(() => { const x = JSON.stringify([!!S.bulk.copying, !!S.bulk.busy, S.bulk.books.length]); if (window.seen.at(-1) !== x) window.seen.push(x); }, 40); return 1');
  await folder('كتب'); shot('taken');
  await until('const { S } = await import("/js/state.js"); return S.bulk.books.length && !S.bulk.busy && !S.bulk.copying && !S.bulk.run', 120000); await nap(800); shot('sorted');
  return js('clearInterval(window.eye); const { S } = await import("/js/state.js"); return JSON.stringify({ seen: window.seen, books: S.bulk.books.map((b) => [b.title, b.parts?.length, b.error]), left: S.bulk.left || S.bulk.failed, words: document.querySelector("main, #app")?.innerText.slice(0, 500) })');
});
const ids = JSON.parse(await js(`const { api } = await import('/js/api.js'); const L = await api('books'); return JSON.stringify(L.map((b) => [b.id, b.title, b.pages]))`).catch((e) => { say('no list', String(e)); return '[]'; }));
say('the library', JSON.stringify(ids)); const of = (t) => ids.find((b) => b[1].includes(t))?.[0];
const show = (d) => js(`const { S } = await import('/js/state.js'), { render } = await import('/js/app.js'); S.dialog = ${JSON.stringify(d)}; render(); return 1`);
await step('notes in the book', () => js(`const { api } = await import('/js/api.js'); await api('add_annotation', { book: ${of('كفاية')}, part: 0, page: 0, start: 30, end: 90, kind: 'highlight', colour: 'yellow' }); await api('add_annotation', { book: ${of('كفاية')}, part: 0, page: 2, start: 20, end: 60, kind: 'note', note: 'هذه ملاحظة للتجربة\\nسطرها الثاني', colour: 'green' }); return 1`));
await step('a book as PDF', async () => {
  mark(); await show({ kind: 'export', id: of('كفاية'), expKind: 'pdf', opts: { notes: true, highlights: true, bookmarks: true }, part: null }); await nap(700); shot('export-window');
  const t = Date.now(); await press('[data-act="doexport"]'); await touch(/^save$/i, 60000); say(`the save screen came after ${Date.now() - t} ms, ${mem()}`); const r = await done(); await nap(500); shot('exported'); const f = saved(); look(f[0], 'book', [1, 3, 40]); return { r, f };
});
await step('saving left without a place', async () => { mark(); await show({ kind: 'export', id: of('كفاية'), expKind: 'pdf', opts: { notes: true, highlights: true, bookmarks: true }, part: null }); await nap(500); await press('[data-act="doexport"]'); for (let i = 0; i < 60 && !parts().some((p) => /^save$/i.test(p.text)); i++) await nap(400); sh('input keyevent 4'); await nap(400); if (parts().some((p) => /^save$/i.test(p.text))) sh('input keyevent 4'); await nap(1500); shot('left'); return [await js('const { S } = await import("/js/state.js"); return JSON.stringify(S.dialog)'), saved()]; });
await step('a long book as PDF', async () => {
  mark(); await show({ kind: 'export', id: of('طويل'), expKind: 'pdf', opts: { notes: true, highlights: true, bookmarks: true }, part: null }); await nap(500); say('before', mem());
  const t = Date.now(); let top = ''; await press('[data-act="doexport"]'); const eye = setInterval(() => { top += `${Math.round((Date.now() - t) / 1000)}s ${mem().match(/TOTAL PSS: (\d+)/)?.[1] || '?'} · `; }, 4000); await nap(2500); shot('long-at-work');
  try { await touch(/^save$/i, 240000); } finally { clearInterval(eye); } say(`the save screen came after ${Date.now() - t} ms; memory (KB): ${top}`); const r = await done(120000); const f = saved(); look(f[0], 'long', [1, 300, 650]); return { r, f };
});
await step('three volumes as text', async () => {
  mark(); await js(`const { S } = await import('/js/state.js'), { render } = await import('/js/app.js'); S.dialog = null; render(); const { actions } = await import('/js/actions.js'); const el = document.createElement('button'); el.dataset.id = ${of('جواهر')}; await actions.txtdlg(el); return 1`); await nap(900); shot('txt-window');
  await press('[data-act="dotxt"]'); await nap(2500); shot('txt-where'); await touch(/^use this folder$/i); await nap(600); await touch(/^allow$/i); const r = await done(); await nap(500); shot('txt-done'); const f = saved(); for (const x of f) say(x, soft(`head -c 300 '${x}'`).replace(/\s+/g, ' ').slice(0, 160)); return { r, f };
});
await step('one volume as text', async () => {
  mark(); await js(`const { S } = await import('/js/state.js'), { render } = await import('/js/app.js'); S.dialog = null; render(); const { actions } = await import('/js/actions.js'); const el = document.createElement('button'); el.dataset.id = ${of('كفاية')}; await actions.txtdlg(el); return 1`); await nap(900); shot('txt1-window');
  await press('[data-act="dotxt"]'); await touch(/^save$/i, 30000); const r = await done(); const f = saved(); return { r, f };
});
await step('the results as PDF', async () => {
  mark(); await js(`const { S } = await import('/js/state.js'), { render } = await import('/js/app.js'), { searchAll } = await import('/js/results.js'); S.dialog = null; render(); S.q = 'المسألة'; await searchAll('المسألة'); return 1`); await nap(3000); shot('results');
  await js(`const { actions } = await import('/js/actions.js'); actions.resexport(document.createElement('button')); return 1`); await nap(700); shot('results-window');
  const t = Date.now(); await press('[data-act="doresexport"]'); await touch(/^save$/i, 90000); say(`the save screen came after ${Date.now() - t} ms`); const r = await done(); await nap(400); shot('results-done'); const f = saved(); const pdf = look(f[0], 'results', [1, 2]); say(run('pdftotext', '-f', '1', '-l', '2', '-layout', pdf, '-').slice(-500)); return { r, f };
});
await step('the sources as PDF', async () => {
  mark(); await js(`const { S } = await import('/js/state.js'), { render } = await import('/js/app.js'), { actions } = await import('/js/actions.js'); S.dialog = null; render(); await actions.sources(); S.src.ids = S.books.map((b) => 'b:' + b.id); render(); await actions.srcnext(); return 1`); await nap(1500);
  await js(`const { actions } = await import('/js/actions.js'); actions.srcsave(); return 1`); await nap(600); shot('sources-window'); await press('[data-act="srcpdf"]'); await touch(/^save$/i, 60000); const r = await done(); const f = saved(); look(f[0], 'sources', [1]); return { r, f };
});
await step('nothing is left behind', () => [soft(`ls -la /data/data/${PKG}/cache /data/data/${PKG}/files 2>&1 | tail -40`), mem(), pid()].join('\n'));
process.exit(0);
