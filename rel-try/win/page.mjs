// Something run inside Khizana's page by the web view's port for tools (Windows only, and only where the lab opened it):
//   page.mjs <port> <file.js> [json]   the file's text, an async function's body, with `A` what the json says; what it returns is printed
import fs from 'node:fs';
const [port, file, json = '{}'] = process.argv.slice(2);
let t;
for (let i = 0; i < 40 && !t; i++) {
  try { t = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((x) => x.type === 'page' && !x.url.startsWith('about:') && !/print|press/.test(x.url)); } catch { /* not open yet */ }
  if (!t) await new Promise((r) => setTimeout(r, 500));
}
if (!t) { console.log('no page answers'); process.exit(1); }
const ws = new WebSocket(t.webSocketDebuggerUrl);
await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = () => no(new Error('the port refused')); });
const ask = (method, params) => new Promise((ok) => { ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id === 1) ok(m); }; ws.send(JSON.stringify({ id: 1, method, params })); });
const r = await ask('Runtime.evaluate', { expression: `(async () => { const A = ${json}; try { ${fs.readFileSync(file, 'utf8')} } catch (e) { return 'FAILED ' + (e?.stack || e?.message || JSON.stringify(e)); } })()`, awaitPromise: true, returnByValue: true });
const v = r.result?.result?.value ?? r.result?.exceptionDetails ?? r;
console.log(typeof v === 'string' ? v : JSON.stringify(v, null, 1));
process.exit(String(v).startsWith('FAILED') ? 1 : 0);
