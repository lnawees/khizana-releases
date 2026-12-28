# How long a PDF takes in the page itself, with nobody looking at the screen meanwhile; and with it
until [ -d "$DESK/k-002" ] && [ -f "$DESK/k-002/exit.txt" ]; do sleep 2; done
export OUT; cat > /tmp/t1.mjs <<'JS'
const { start, link, js, soft, nap, say, until, PKG, calm } = await import(`${process.env.TOOLS}/droid/droid.mjs`);
soft(`am force-stop ${PKG}`); await nap(1500); start(); await link(); await until('return !!document.querySelector("#app")?.children.length'); await nap(4000); await calm();
const make = (t, x = '') => js(`
  const { api } = await import('/js/api.js'), { paper } = await import('/js/paper.js'), I = window.__TAURI__.core.invoke;
  const b = (await api('books')).find((q) => q.title.includes('${t}')), marks = []; let i = 0; ${x}
  const t0 = performance.now(), html = await api('export_html', { book: b.id, options: { notes: true, highlights: true, bookmarks: true, part: null } }), t1 = performance.now(), raws = [];
  await paper(html, async (w, h, m) => { const path = await I('temp_path', { name: 'try-' + i++ + '.pdf', kept: true }), a = performance.now(); raws.push(path); await I('plugin:khizana|print_pages', { path, w, h, m }); marks.push([Math.round(a - t1), Math.round(performance.now() - a)]); });
  const t2 = performance.now(), j = await api('pdf_join', { raws, path: await I('temp_path', { name: 'try-all.pdf', kept: true }) });
  return JSON.stringify({ kb: Math.round(html.length / 1024), html: Math.round(t1 - t0), marks, print: Math.round(t2 - t1), join: Math.round(performance.now() - t2), j });`, 600000);
const mem = () => soft(`dumpsys meminfo ${PKG} | grep -E 'TOTAL PSS'`).trim().replace(/\s+/g, ' ');
say('nproc and load', soft('cat /proc/loadavg; getprop ro.hardware.egl; dumpsys webviewupdate | grep -m1 -i "current webview"'));
for (let i = 0; i < 2; i++) say('40 pages, nobody looking:', await make('كفاية'));
say('36 pages in 3 volumes:', await make('جواهر'));
say(mem()); const t = Date.now(); say('650 pages, nobody looking:', await make('طويل')); say(`${Date.now() - t} ms`, mem());
// (the same with the screen being read all the while, as the walk does)
let on = true; const eye = (async () => { let n = 0; while (on) { const a = Date.now(); const s = soft('uiautomator dump /sdcard/u.xml'); say(`  looked in ${Date.now() - a} ms: ${s.trim().slice(0, 60)}`); n++; await nap(300); } return n; })();
say('40 pages, the screen read meanwhile:', await make('كفاية')); on = false; await eye;
say('40 pages after it:', await make('كفاية'));
process.exit(0);
JS
node /tmp/t1.mjs
