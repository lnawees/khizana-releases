# What a print waits for: the page as it is, a small page of its own, the book's; each from a fresh start, ten seconds at most
cat > /tmp/t4.mjs <<'JS'
const { start, link, js, soft, nap, say, until, PKG, calm, shot } = await import(`${process.env.TOOLS}/droid/droid.mjs`);
const fresh = async () => { soft(`logcat -c; am force-stop ${PKG}`); await nap(1200); start(); await link(); await until('return !!document.querySelector("#app")?.children.length'); await nap(5000); await calm(); };
const state = () => js(`const n = performance.getEntriesByType('navigation')[0]; return JSON.stringify({ ready: document.readyState, load: Math.round(n?.loadEventEnd || 0), open: performance.getEntriesByType('resource').filter((r) => !r.responseEnd).map((r) => r.name).slice(0, 8), n: document.images.length, wait: [...document.images].filter((m) => !m.complete).map((m) => m.src.slice(0, 80)) })`);
const one = (body, max = 10000) => js(`
  const I = window.__TAURI__.core.invoke, t = performance.now(), file = (n) => I('temp_path', { name: n + '.pdf', kept: true });
  const print = async (n, x = {}) => { const a = performance.now(); await I('plugin:khizana|print_pages', { path: await file(n), w: 8270, h: 11690, m: 790, ...x }); return Math.round(performance.now() - a); };
  const { paper } = await import('/js/paper.js'), { api } = await import('/js/api.js');
  const r = await Promise.race([(async () => { ${body} })(), new Promise((r) => setTimeout(() => r('NOT DONE in ${max} ms'), ${max}))]); return JSON.stringify(r);`, max + 20000).catch((e) => String(e));
const logs = () => soft(`logcat -d | grep -iE 'chromium|print|pdf' | grep -viE 'variations|cr_WV|cr_Lib|cr_Pol|cr_Comb|cr_App|cr_Cach|cr_media|footprint|fingerprint|cr_Child|Bluetooth|Connectiv' | tail -8`).slice(0, 1500);
const html = `'<!doctype html><html lang="ar" dir="rtl"><head><style>.page { break-after: page }</style></head><body><div class="page">صفحة أولى</div><div class="page">صفحة ثانية</div></body></html>'`;
const tries = [
  ['the page as it is, no edge', `return await print('a', { m: 0 })`],
  ['the page as it is, an edge', `return await print('b')`],
  ['two small pages', `const o = []; await paper(${html}, async (w, h, m) => { o.push(await print('c', { m })); }); return o;`],
  ['the book', `const b = (await api('books')).find((q) => q.title.includes('كفاية')), h = await api('export_html', { book: b.id, options: { notes: true, highlights: true, bookmarks: true, part: null } }), o = []; await paper(h, async (w, tall, m) => { o.push(await print('d' + o.length, { m })); }); return o;`],
];
for (const [name, body] of tries) { await fresh(); say(name, await state()); say('   →', await one(body)); say('   ', await state()); const l = logs(); if (l.trim()) say(l); }
process.exit(0);
JS
node /tmp/t4.mjs
