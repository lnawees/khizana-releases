// (the lab's build only: never in the repository of the app)
(() => {
  const d = Math.min(screen.width, screen.height) < 600 ? 'phone' : 'pad', H = 'http://127.0.0.1:9200', nap = (ms) => new Promise((r) => { setTimeout(r, ms); });
  const send = (p, b) => fetch(`${H}${p}?d=${d}`, { method: 'POST', body: JSON.stringify(b) }).catch(() => {});
  window.__t0 = performance.now();
  // (LIVE: the page's files as they are now in the Mac's copy of khizana, in place of those built into the app: serve.mjs `/ui/`. The app is built
  // anew only for its Swift and its Rust)
  try {
    const q = new XMLHttpRequest(); q.open('GET', `${H}/live`, false); q.send();
    if (q.status === 200 && q.responseText === 'yes') {
      // (written into the page, as if they were its own: the program reads its own rules, which it may not in a file of another place)
      for (const l of document.querySelectorAll('link[rel="stylesheet"]')) { const c = new XMLHttpRequest(); c.open('GET', `${H}/ui/${l.getAttribute('href')}`, false); c.send(); const st = document.createElement('style'); st.textContent = c.responseText; l.replaceWith(st); }
      document.write(`<script type="module" crossorigin src="${H}/ui/js/app.js"><\/script><!--`);
      window.__live = true;
    }
  } catch { /* nobody there: the files in the app */ }
  // (every place the page is put at by the program, ios.js's own word to the browser too: told among what the step `opening` writes down)
  { const own = window.scrollTo; window.scrollTo = function (...a) { const y = Math.round(scrollY), r = own.apply(window, a); if (window.__op) window.__op.push(`${Math.round(performance.now() - (window.__op0 || 0))} PUT ${y}>${Math.round(scrollY)}`); return r; }; }
  // (the first page, drawing by drawing in its first four seconds: when, whether the letters are here, where each of its parts stands)
  { const L = window.__first = []; let last = ''; const look = () => { const m = document.querySelector('main'), at = m ? [...m.children].map((e) => Math.round(e.getBoundingClientRect().top + scrollY)).join(' ') : ''; if (at && at !== last) { last = at; L.push([Math.round(performance.now()), document.fonts.check('600 16px "IBM Plex Sans Arabic"', 'ا'), m.className, at]); } if (performance.now() < 4000) requestAnimationFrame(look); }; requestAnimationFrame(look); }
  // (USE-2: a copy under test is nobody's: it reports nothing)
  try { const u = JSON.parse(localStorage.getItem('khizana.usage') || '{}'); u.off = true; localStorage.setItem('khizana.usage', JSON.stringify(u)); } catch { /* storage off */ }
  for (const k of ['log', 'info', 'warn', 'error']) { const was = console[k]; console[k] = (...a) => { was.apply(console, a); send('/log', [k, ...a.map((x) => String(x?.stack || x).slice(0, 1500))]); }; }
  addEventListener('error', (e) => send('/log', ['ERROR', e.message, `${e.filename}:${e.lineno}`, String(e.error?.stack || '').slice(0, 1500)]));
  addEventListener('unhandledrejection', (e) => send('/log', ['REJECTED', String(e.reason?.stack || e.reason?.message || e.reason).slice(0, 1500)]));
  send('/log', ['page began', location.href, navigator.userAgent, `${innerWidth}x${innerHeight} screen ${screen.width}x${screen.height} dpr ${devicePixelRatio} vv ${visualViewport.scale}`, document.visibilityState, String(localStorage.getItem('khizana.places')).slice(0, 400)]);
  document.addEventListener('visibilitychange', () => setTimeout(() => send('/log', [document.visibilityState, `${innerWidth}x${innerHeight}`, String(localStorage.getItem('khizana.places')).slice(0, 400)])));
  addEventListener('resize', () => send('/log', ['resize', `${innerWidth}x${innerHeight}`]));
  (async () => {
    for (;;) {
      try {
        const r = await fetch(`${H}/next?d=${d}`);
        if (r.status !== 200) { if (r.status !== 204) await nap(500); continue; }
        const j = await r.json(), id = j.id, code = window.__live ? j.code.replace(/import\((['"`])\/js\//g, `import($1${H}/ui/js/`) : j.code; // (the very files the page itself has)
        let out;
        try { out = { id, ok: true, v: await (0, eval)(`(async () => { ${code}\n })()`) }; } catch (e) { out = { id, ok: false, e: `${e?.message || e} ${String(e?.stack || '').slice(0, 600)}` }; }
        await fetch(`${H}/done?d=${d}`, { method: 'POST', body: JSON.stringify(out) });
      } catch { await nap(700); }
    }
  })();
})();
