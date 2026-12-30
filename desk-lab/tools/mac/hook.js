// (the lab's build only: never in the repository of the app)
(() => {
  const H = 'http://127.0.0.1:9200', nap = (ms) => new Promise((r) => { setTimeout(r, ms); });
  const send = (p, b) => fetch(`${H}${p}?d=mac`, { method: 'POST', body: JSON.stringify(b) }).catch(() => {});
  // (for the store's pictures: nothing drawn from outside, so no printed cover of a book shows)
  if (localStorage.getItem('lab.noimg')) { const m = document.createElement('meta'); m.httpEquiv = 'Content-Security-Policy'; m.content = "img-src 'self' data: blob: kzcover: tauri: asset:"; document.head.append(m); }
  // (USE-2: a copy under test is nobody's: it reports nothing)
  try { const u = JSON.parse(localStorage.getItem('khizana.usage') || '{}'); u.off = true; localStorage.setItem('khizana.usage', JSON.stringify(u)); } catch { /* storage off */ }
  for (const k of ['log', 'info', 'warn', 'error']) { const was = console[k]; console[k] = (...a) => { was.apply(console, a); send('/log', [k, ...a.map((x) => String(x?.stack || x).slice(0, 1500))]); }; }
  addEventListener('error', (e) => send('/log', ['ERROR', e.message, `${e.filename}:${e.lineno}`, String(e.error?.stack || '').slice(0, 1500)]));
  addEventListener('unhandledrejection', (e) => send('/log', ['REJECTED', String(e.reason?.stack || e.reason?.message || e.reason).slice(0, 1500)]));
  send('/log', ['page began', location.href, navigator.userAgent, `${innerWidth}x${innerHeight} dpr ${devicePixelRatio}`, `KHIZANA_MAC ${window.KHIZANA_MAC}`, document.visibilityState]);
  document.addEventListener('visibilitychange', () => send('/log', [document.visibilityState, `${innerWidth}x${innerHeight}`]));
  // (a start's own times, ms since the page began: what was asked of the program and when it answered, the first thing drawn, the first words)
  { const t = window.kzT = { hook: Math.round(performance.now()), calls: [] }, c = window.__TAURI__?.core, was = c?.invoke, now = () => Math.round(performance.now());
    if (was) try { c.invoke = function (cmd, a, ...r) { const n = [cmd === 'api' ? a?.cmd : cmd, now()], p = was.call(this, cmd, a, ...r); if (t.calls.length < 90) t.calls.push(n); p?.then?.(() => { n[2] = now(); }, () => { n[2] = -1; }); return p; }; } catch (e) { t.err = String(e); }
    addEventListener('DOMContentLoaded', () => { t.scripts = now(); });
    new MutationObserver((_, o) => {
      const a = document.querySelector('#app');
      if (a?.firstElementChild && !t.first) { t.first = now(); requestAnimationFrame(() => requestAnimationFrame(() => { t.seen = now(); })); }
      const m = document.querySelector('main'); if (m && m.textContent.trim().length > 40) { t.words = now(); requestAnimationFrame(() => requestAnimationFrame(() => { t.read = now(); })); o.disconnect(); }
    }).observe(document, { childList: true, subtree: true }); }
  (async () => {
    for (;;) {
      try {
        const r = await fetch(`${H}/next?d=mac`);
        if (r.status !== 200) { if (r.status !== 204) await nap(500); continue; }
        const { id, code } = await r.json();
        let out;
        try { out = { id, ok: true, v: await (0, eval)(`(async () => { ${code}\n })()`) }; } catch (e) { out = { id, ok: false, e: `${e?.message || e} ${String(e?.stack || '').slice(0, 600)}` }; }
        await fetch(`${H}/done?d=mac`, { method: 'POST', body: JSON.stringify(out) });
      } catch { await nap(700); }
    }
  })();
})();
