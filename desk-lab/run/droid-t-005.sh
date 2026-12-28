# No edge told to the phone (with one, Android's web view never answers): the edge by the page's own style
until [ -f "$DESK/out/t-004/exit.txt" ]; do sleep 2; done
export OUT; cat > /tmp/t5.mjs <<'JS'
import { execFileSync } from 'node:child_process';
const { start, link, js, soft, nap, say, until, PKG, calm, shot, adb, OUT } = await import(`${process.env.TOOLS}/droid/droid.mjs`);
const run = (c, ...a) => { try { return execFileSync(c, a, { encoding: 'utf8', maxBuffer: 9e7 }); } catch (e) { return `! ${String(e.stderr || e.message).slice(0, 300)}`; } };
const mem = () => +(soft(`dumpsys meminfo ${PKG} | grep -E 'TOTAL PSS'`).match(/PSS:\s*(\d+)/)?.[1] || 0);
soft(`am force-stop ${PKG}`); await nap(1200); start(); await link(); await until('return !!document.querySelector("#app")?.children.length'); await nap(4000); await calm();
const make = (t, name, max) => js(`
  const { api } = await import('/js/api.js'), { paper } = await import('/js/paper.js'), I = window.__TAURI__.core.invoke, st = document.createElement('style'); st.textContent = '@page { margin: 20.066mm }';
  const b = (await api('books')).find((q) => q.title.includes('${t}')), marks = []; let i = 0;
  const t0 = performance.now(), html = await api('export_html', { book: b.id, options: { notes: true, highlights: true, bookmarks: true, part: null } }), t1 = performance.now(), raws = [];
  const work = paper(html, async (w, h) => { document.head.append(st); const path = await I('temp_path', { name: 'try-${name}-' + i++ + '.pdf', kept: true }), a = performance.now(); raws.push(path); await I('plugin:khizana|print_pages', { path, w, h, m: 0 }); marks.push([Math.round(a - t1), Math.round(performance.now() - a)]); }).finally(() => st.remove());
  if (await Promise.race([work.then(() => 0), new Promise((r) => setTimeout(() => r(1), ${max}))])) return 'NOT DONE in ${max} ms: ' + JSON.stringify(marks);
  const t2 = performance.now(), path = await I('temp_path', { name: 'try-${name}.pdf', kept: true }), j = await api('pdf_join', { raws, path });
  return JSON.stringify({ kb: Math.round(html.length / 1024), html: Math.round(t1 - t0), marks: marks.length > 6 ? [...marks.slice(0, 3), '…', ...marks.slice(-2)] : marks, print: Math.round(t2 - t1), join: Math.round(performance.now() - t2), j, path });`, max + 60000).catch((e) => String(e));
const get = (said, name, pages) => { const p = JSON.parse(said).path; soft(`cp ${p} /sdcard/Download/${name}.pdf`); adb('pull', `/sdcard/Download/${name}.pdf`, `/tmp/${name}.pdf`); say(run('pdfinfo', `/tmp/${name}.pdf`).split('\n').filter((l) => /Pages|Page size|File size/.test(l)).join(' · ')); for (const q of pages) run('pdftoppm', '-r', '60', '-f', String(q), '-l', String(q), '-png', `/tmp/${name}.pdf`, `${OUT}/${name}`); };
for (const [t, n, max, pages] of [['كفاية', 'short', 60000, [1, 2, 3, 40]], ['جواهر', 'three', 60000, [1]]]) { const r = await make(t, n, max); say(t, r); if (r[0] === '{') get(r, n, pages); }
let top = 0, on = true; say('memory, KB', mem()); const eye = (async () => { while (on) { top = Math.max(top, mem()); await nap(1200); } })();
const r = await make('طويل', 'long', 280000); say('650 pages', r); on = false; await eye; say('the most it took, KB:', top, 'now', mem()); if (r[0] === '{') get(r, 'long', [1, 600]);
process.exit(0);
JS
node /tmp/t5.mjs
