# What the export waits for
cat > /tmp/l3.mjs <<'JS'
const { link, js, soft, say, PKG } = await import(`${process.env.TOOLS}/droid/droid.mjs`);
say(soft(`find /data/data/${PKG} -name 'try-*' -exec ls -la {} \\; 2>/dev/null`));
await link();
say(await js(`const p = document.querySelector('.paperout'), I = [...(p?.shadowRoot.querySelectorAll('img') || [])];
  const o = { paper: !!p, pages: p?.shadowRoot.querySelector('.body')?.children.length, imgs: I.map((m) => [m.complete, m.naturalWidth, m.src.slice(0, 40)]), fonts: document.fonts.status, loading: [...document.fonts].filter((f) => f.status === 'loading').map((f) => f.family + f.weight), vis: document.visibilityState };
  const t = (n, x) => { const a = performance.now(); return Promise.race([x.then(() => { o[n] = Math.round(performance.now() - a); }, (e) => { o[n] = String(e); }), new Promise((r) => setTimeout(() => { o[n] ??= 'no answer in 4 s'; r(); }, 4000))]); };
  await t('fonts ready', document.fonts.ready); await t('a frame', new Promise((r) => requestAnimationFrame(r))); for (const [i, m] of I.entries()) await t('decode ' + i, m.decode()); return JSON.stringify(o);`));
process.exit(0);
JS
timeout 100 node /tmp/l3.mjs
