// The ear of the page under test (hook.js puts it there, in the lab's build only): what the driver asks is run in the page
// of the device it names («phone», «pad»), and what the page says in its console is kept in /tmp/page-<device>.log.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const UI = process.env.KZ && path.join(process.env.KZ, 'app/ui'), KINDS = { js: 'text/javascript', mjs: 'text/javascript', css: 'text/css', json: 'application/json', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp', woff2: 'font/woff2', html: 'text/html', wasm: 'application/wasm' };

const asks = new Map(), waits = new Map(), done = new Map();
let n = 0;
const list = (m, k) => { if (!m.has(k)) m.set(k, []); return m.get(k); };
const body = (q) => new Promise((r) => { const b = []; q.on('data', (c) => b.push(c)); q.on('end', () => r(Buffer.concat(b).toString())); });

const server = http.createServer(async (q, s) => {
  const u = new URL(q.url, 'http://x'), d = u.searchParams.get('d') || 'phone';
  s.setHeader('Access-Control-Allow-Origin', '*');
  s.setHeader('Access-Control-Allow-Headers', '*');
  if (q.method === 'OPTIONS') return s.end();
  // (the page's files as they are now, hook.js; not where /tmp/not-live is)
  if (u.pathname === '/live') return s.end(UI && !fs.existsSync('/tmp/not-live') ? 'yes' : 'no');
  if (u.pathname.startsWith('/ui/') && UI) {
    const f = path.join(UI, path.normalize(decodeURIComponent(u.pathname.slice(4))));
    if (!f.startsWith(UI) || !fs.existsSync(f)) { s.statusCode = 404; return s.end(); }
    s.setHeader('Content-Type', `${KINDS[f.split('.').pop()] || 'application/octet-stream'}`); s.setHeader('Cache-Control', 'no-store');
    return s.end(fs.readFileSync(f));
  }
  if (u.pathname === '/next') {
    const give = (a) => { s.setHeader('Content-Type', 'application/json'); s.end(JSON.stringify(a)); };
    const a = list(asks, d).shift();
    if (a) return give(a);
    const w = { give, dead: false };
    list(waits, d).push(w);
    const end = () => { if (!w.dead) { w.dead = true; s.statusCode = 204; s.end(); } };
    setTimeout(end, 20e3);
    q.on('close', () => { w.dead = true; });
    return undefined;
  }
  if (u.pathname === '/done') { const j = JSON.parse(await body(q)); done.get(j.id)?.(j); done.delete(j.id); return s.end(); }
  if (u.pathname === '/log') { fs.appendFileSync(`/tmp/page-${d}.log`, `${new Date().toISOString().slice(11, 23)} ${await body(q)}\n`); return s.end(); }
  if (u.pathname === '/eval') {
    const code = await body(q), id = ++n;
    const answer = new Promise((r) => { done.set(id, r); setTimeout(() => { if (done.delete(id)) r({ id, ok: false, e: 'no answer from the page' }); }, +(u.searchParams.get('t') || 30e3)); });
    const w = list(waits, d);
    let one;
    while ((one = w.shift())) if (!one.dead) { one.dead = true; one.give({ id, code }); break; }
    if (!one) list(asks, d).push({ id, code });
    return s.end(JSON.stringify(await answer));
  }
  s.statusCode = 404; return s.end();
});
server.keepAliveTimeout = 300e3; // (else a question sent on a line just closed is lost)
server.listen(9200, '127.0.0.1', () => console.log('ear on 9200'));
