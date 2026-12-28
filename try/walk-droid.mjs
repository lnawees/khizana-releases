import { execFileSync } from 'node:child_process'; import fs from 'node:fs';
const d = await import('./droid.mjs'), q = await import('./both.mjs'); const { OUT, PKG, adb, sh, soft, nap, say, shot, step, link, js, until, touch, press, start, calm } = d;
const run = (c, ...a) => { try { return execFileSync(c, a, { encoding: 'utf8', maxBuffer: 9e7 }); } catch (e) { return `! ${String(e.stderr || e.message).slice(0, 300)}`; } };
const mem = () => soft(`dumpsys meminfo ${PKG} | grep -E 'TOTAL PSS'`).match(/TOTAL PSS:\s*(\d+)/)?.[1] || '?';
const saved = () => soft('find /sdcard/Download /sdcard/Documents -type f -newer /data/local/tmp/mark').trim().split('\n').filter(Boolean);
const done = (t) => until(`const { S } = await import('/js/state.js'); const D = S.dialog; return D && !D.busy && (D.done || D.text) ? JSON.stringify([D.kind, D.done || D.text]) : null`, t);
adb('install', '-r', '-g', '/tmp/khizana.apk'); soft(`pm grant ${PKG} android.permission.POST_NOTIFICATIONS`); sh('mkdir -p /sdcard/Download');
await step('opens', async () => { start(); await link(); await until('return !!document.querySelector("#app, .app, main")'); await calm(); await js('location.reload(); return 1').catch(() => 0); await nap(3000); await link(); await until('return !!document.querySelector("[data-act]")'); return js('return navigator.userAgent'); });
let own, lib;
await step('a long book of one\'s own', async () => { const to = `/data/data/${PKG}/cache/long.txt`; adb('push', '/tmp/seed/long.txt', '/data/local/tmp/long.txt'); sh(`cp /data/local/tmp/long.txt ${to}; chmod 666 ${to}; chown $(stat -c %u:%g /data/data/${PKG}) ${to}; restorecon ${to}`); const r = await js(q.book(to), 120000); own = JSON.parse(r)[0]; return r; });
await step('a book of the library', async () => js(q.fetched, 120000));
await step('marks', async () => { lib = await js(q.marks); return lib; });
await js(q.redraw);
const make = async (name, id, kind, pages) => step(name, async () => {
  sh('touch /data/local/tmp/mark'); await js(q.ask(id, kind)); await nap(700); shot(`${name}-window`); const m0 = mem(), t = Date.now(); let seen = ''; await press('[data-act="doexport"]');
  const eye = setInterval(() => { seen += `${Math.round((Date.now() - t) / 1000)}s ${mem()} · `; }, 5000); await nap(4000); shot(`${name}-at-work`);
  let how; try { await touch(/^save$/i, 400000); how = `the save screen came after ${Date.now() - t} ms`; } finally { clearInterval(eye); say(`memory (KB) before ${m0}: ${seen}`); }
  say(how); const r = await done(120000); await nap(400); shot(`${name}-done`); const f = saved(); if (!f.length) throw new Error('no file');
  const to = `/tmp/${name}.${kind}`; adb('pull', f[0], to);
  if (kind === 'pdf') { say(run('pdfinfo', to).split('\n').filter((l) => /Title|Author|Pages|Page size|File size/.test(l)).join(' · ')); for (const p of pages) run('pdftoppm', '-r', '80', '-png', '-f', String(p), '-l', String(p), to, `${OUT}/${name}`); say(run('pdffonts', to).split('\n').slice(2, 8).map((l) => l.split(' ')[0]).join(' ')); } else say(run('unzip', '-l', to).split('\n').slice(3, -3).map((l) => l.trim().split(/\s+/).filter((_, i) => i === 0 || i === 3).join(':')).join(' '));
  return { r, f, size: fs.statSync(to).size };
});
await make('library-pdf', lib, 'pdf', [1, 2, 3, 8, 11, 12, 200, 540]);
await make('library-word', lib, 'docx');
await make('own-pdf', own, 'pdf', [1, 2, 3, 300]);
await step('the reader after it', async () => { await js(`const { openBook } = await import('/js/reader.js'), { S } = await import('/js/state.js'), { render } = await import('/js/app.js'); S.dialog = null; await openBook(${lib}, 0, 5, null, { fresh: true }); render(); return 1`); await nap(2500); shot('reader-after'); });
await step('nothing is left behind', () => soft(`ls -la /data/data/${PKG}/cache /data/data/${PKG}/files 2>&1 | tail -30`));
process.exit(0);
