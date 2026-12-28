import { spawn, execFileSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path';
const q = await import('./both.mjs'), OUT = process.env.OUT, TMP = process.env.RUNNER_TEMP;
const nap = (ms) => new Promise((r) => setTimeout(r, ms)), say = (...a) => console.log(new Date().toISOString().slice(11, 19), ...a);
const step = async (name, f) => { const t = Date.now(); try { const v = await f(); say(`ok   ${name}: ${typeof v === 'string' ? v : JSON.stringify(v)} (${Date.now() - t} ms)`); } catch (e) { say(`FAIL ${name}: ${String(e.stack || e).slice(0, 700)}`); } };
spawn(process.env.EXE, [], { detached: true, stdio: 'ignore', env: { ...process.env, WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS: '--remote-debugging-port=9222' } }).unref();
let ws, seq = 0; const wait = new Map();
const link = async () => { for (let i = 0; i < 90; i++) { try { const p = (await (await fetch('http://127.0.0.1:9222/json')).json()).find((x) => x.type === 'page'); if (p) { ws = new WebSocket(p.webSocketDebuggerUrl); await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = no; }); ws.onmessage = (m) => { const j = JSON.parse(m.data); wait.get(j.id)?.(j); wait.delete(j.id); }; return p.url; } } catch { /* not yet */ } await nap(1000); } throw new Error('no page'); };
const send = (method, params) => new Promise((ok) => { const id = ++seq; wait.set(id, ok); ws.send(JSON.stringify({ id, method, params })); });
const js = async (code) => { const r = await send('Runtime.evaluate', { expression: `(async()=>{${code}})()`, awaitPromise: true, returnByValue: true }); if (r.result?.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description || 'js'); return r.result?.result?.value; };
const shot = async (n) => fs.writeFileSync(path.join(OUT, `${n}.png`), Buffer.from((await send('Page.captureScreenshot', {})).result.data, 'base64'));
const mem = () => { try { return execFileSync('powershell', ['-NoProfile', '-Command', `$all = Get-CimInstance Win32_Process; $ids = @(($all | ? Name -eq 'KhizanaTest.exe').ProcessId); do { $n = $ids.Count; $ids = @($ids + ($all | ? { $ids -contains $_.ParentProcessId }).ProcessId | select -Unique) } while ($ids.Count -ne $n); [math]::Round((Get-Process -Id $ids -ErrorAction SilentlyContinue | Measure-Object PrivateMemorySize64 -Sum).Sum / 1MB)`], { encoding: 'utf8' }).trim(); } catch { return '?'; } };
let own, lib;
await step('opens', async () => { const u = await link(); await nap(3000); await js(`const { GUIDE_ID } = await import('/js/guide.js'); for (const [k, v] of Object.entries({ usage: { off: true }, welcomed: true, firsts: { off: true }, guide: GUIDE_ID })) localStorage.setItem('khizana.' + k, JSON.stringify(v)); setTimeout(() => location.reload(), 100); return 1`); await nap(5000); await link(); return u; });
await step('a long book of one\'s own', async () => { const r = await js(q.book(path.join(process.env.SEED, 'long.txt'))); own = JSON.parse(r)[0]; return r; });
await step('a book of the library', () => js(q.fetched));
await step('marks', async () => { lib = await js(q.marks); return lib; });
await step('the list', () => js(q.redraw));
const make = (name, id, kind, pages) => step(name, async () => {
  const to = path.join(TMP, `${name}.${kind}`), m0 = mem(); await js(q.ask(id, kind)); await nap(400); if (name === 'library-pdf') await shot('window');
  // (the window that asks for a place is the system's own: its answer is given for it)
  const t = Date.now(); await js(`window.__TAURI__.dialog.save = async () => ${JSON.stringify(to)}; const { actions } = await import('/js/actions.js'); window.at = actions.doexport(document.createElement('button')); return 1`);
  let seen = '', r; for (let i = 0; !r && Date.now() - t < 6e5; i++) { await nap(1000); if (i % 4 === 1) seen += `${Math.round((Date.now() - t) / 1000)}s ${mem()} · `; if (i === 3 && kind === 'pdf') await shot(`${name}-at-work`); r = await js(`const { S } = await import('/js/state.js'); const D = S.dialog; return D && !D.busy && (D.done || D.text) ? JSON.stringify([D.kind, D.done || D.text]) : null`); }
  say(`${Date.now() - t} ms; memory (MB) before ${m0}: ${seen}`); if (kind === 'pdf') say(execFileSync('python', [path.join(import.meta.dirname, 'pages.py'), to, path.join(OUT, name), ...pages.map(String)], { encoding: 'utf8' })); return { r, size: fs.statSync(to).size };
});
await make('library-pdf', lib, 'pdf', [1, 2, 3, 8, 11, 12, 200, 540]); await make('library-word', lib, 'docx'); await make('own-pdf', own, 'pdf', [1, 2, 3, 300]);
await step('left behind', () => fs.readdirSync(process.env.TEMP).filter((n) => /book-\d|press/.test(n)).join(' '));
process.exit(0);
