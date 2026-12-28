# Chromium loads every picture that waits to be scrolled to before it prints, and may wait for them for good: with them kept back
sleep 5; cat > /tmp/t3.mjs <<'JS'
const { start, link, js, soft, nap, say, until, PKG, calm, shot } = await import(`${process.env.TOOLS}/droid/droid.mjs`);
const fresh = async () => { soft(`am force-stop ${PKG}`); await nap(1500); start(); await link(); await until('return !!document.querySelector("#app")?.children.length'); await nap(3500); await calm(); };
const waits = () => js(`return JSON.stringify([...document.querySelectorAll('img')].filter((m) => m.loading === 'lazy').map((m) => [m.complete, m.naturalWidth, (m.getAttribute('src') || '').slice(0, 60)]))`);
const make = (t, hold, max) => js(`
  const { api } = await import('/js/api.js'), { paper } = await import('/js/paper.js'), I = window.__TAURI__.core.invoke;
  const b = (await api('books')).find((q) => q.title.includes('${t}')), marks = []; let i = 0;
  const t0 = performance.now(), html = await api('export_html', { book: b.id, options: { notes: true, highlights: true, bookmarks: true, part: null } }), t1 = performance.now(), raws = [];
  const work = paper(html, async (w, h, m) => {
    const late = ${hold} ? [...document.querySelectorAll('img')].filter((x) => x.loading === 'lazy' && !x.naturalWidth && x.getAttribute('src')).map((x) => [x, x.getAttribute('src')]) : []; for (const [x] of late) x.removeAttribute('src');
    const path = await I('temp_path', { name: 'try-' + i++ + '.pdf', kept: true }), a = performance.now(); raws.push(path); await I('plugin:khizana|print_pages', { path, w, h, m }); marks.push([Math.round(a - t1), Math.round(performance.now() - a), late.length]); for (const [x, s] of late) x.src = s; });
  if (await Promise.race([work.then(() => 0), new Promise((r) => setTimeout(() => r(1), ${max}))])) return 'NOT DONE in ${max} ms: ' + JSON.stringify(marks);
  const t2 = performance.now(), j = await api('pdf_join', { raws, path: await I('temp_path', { name: 'try-all.pdf', kept: true }) });
  return JSON.stringify({ kb: Math.round(html.length / 1024), html: Math.round(t1 - t0), marks, print: Math.round(t2 - t1), join: Math.round(performance.now() - t2), j });`, 600000);
const mem = () => soft(`dumpsys meminfo ${PKG} | grep -E 'TOTAL PSS'`).trim().replace(/\s+/g, ' ');
await fresh(); say('waiting to be scrolled to:', await waits()); say('as it is:', await make('كفاية', false, 12000));
await fresh(); say('kept back:', await make('كفاية', true, 60000)); say('after it:', await waits()); say('again:', await make('كفاية', true, 60000));
say('3 volumes:', await make('جواهر', true, 60000)); say(mem()); let top = 0, on = true; const eye = (async () => { while (on) { top = Math.max(top, +(mem().match(/PSS: (\d+)/)?.[1] || 0)); await nap(1500); } })();
say('650 pages:', await make('طويل', true, 300000)); on = false; await eye; say('the most it took, KB:', top, '| now', mem()); await nap(3000); say('later', mem()); shot('home');
process.exit(0);
JS
node /tmp/t3.mjs 2>&1 | grep -vE '^ arg|^data|^args'
