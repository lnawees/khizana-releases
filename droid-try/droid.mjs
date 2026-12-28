// A finger and an eye on an emulator, and questions put to Khizana's page (the web view's own devtools, open on such a system).
import { execFileSync, execSync } from 'node:child_process';
import fs from 'node:fs';
export const PKG = 'org.khizanalibrary.app.test', OUT = process.env.OUT || '/tmp';
const ADB = `${process.env.ANDROID_HOME}/platform-tools/adb`;
export const adb = (...a) => execFileSync(ADB, a, { encoding: 'utf8', timeout: 240000, maxBuffer: 9e7 });
export const sh = (c) => adb('shell', c);
export const soft = (c) => { try { return sh(c); } catch (e) { return `! ${String(e.stderr || e.message).slice(0, 300)}`; } };
export const nap = (ms) => new Promise((r) => { setTimeout(r, ms); });
export const say = (...a) => console.log(new Date().toISOString().slice(11, 19), ...a);
let n = 0;
export const shot = (name) => { const f = `${OUT}/${String(++n).padStart(2, '0')}-${name}.png`; fs.writeFileSync(f, execFileSync(ADB, ['exec-out', 'screencap', '-p'], { maxBuffer: 9e7, timeout: 60000 })); };
export const step = async (name, f) => { const t = Date.now(); try { const v = await f(); say(`ok   ${name}${v === undefined ? '' : `: ${typeof v === 'string' ? v : JSON.stringify(v)}`} (${Date.now() - t} ms)`); return true; } catch (e) { say(`FAIL ${name}: ${String(e.stack || e).slice(0, 700)}`); try { shot(`fail-${name.replace(/[^\w]+/g, '-').slice(0, 30)}`); } catch { /* no picture */ } return false; } };

let ws = null, seq = 0; const wait = new Map();
/** Khizana's page, once it is there. */
export async function link() {
  try { ws?.close(); } catch { /* gone */ }
  for (let i = 0; i < 60; i++) {
    const pid = soft(`pidof ${PKG}`).trim();
    if (/^\d+$/.test(pid)) {
      try {
        execSync(`${ADB} forward --remove-all; ${ADB} forward tcp:9222 localabstract:webview_devtools_remote_${pid}`, { stdio: 'ignore' });
        const p = (await (await fetch('http://127.0.0.1:9222/json')).json()).find((x) => x.type === 'page');
        if (p) {
          ws = new WebSocket(p.webSocketDebuggerUrl.replace(/localhost|127\.0\.0\.1:?\d*/, '127.0.0.1:9222'));
          await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = () => no(new Error('ws')); });
          ws.onmessage = (m) => { const j = JSON.parse(m.data); if (j.method === 'Runtime.exceptionThrown') say('PAGE ERROR', JSON.stringify(j.params.exceptionDetails).slice(0, 400)); if (j.method === 'Runtime.consoleAPICalled' && j.params.type === 'error') say('PAGE SAYS', j.params.args.map((x) => x.value || x.description).join(' ').slice(0, 400)); wait.get(j.id)?.(j); wait.delete(j.id); };
          ws.send(JSON.stringify({ id: ++seq, method: 'Runtime.enable' }));
          return pid;
        }
      } catch { /* not yet */ }
    }
    await nap(1000);
  }
  throw new Error('no page to talk to');
}
/** Runs `code` (the body of an async function) in the page. */
export async function js(code, t = 60000) {
  const id = ++seq;
  const r = await Promise.race([new Promise((ok) => { wait.set(id, ok); ws.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression: `(async()=>{${code}})()`, awaitPromise: true, returnByValue: true } })); }), nap(t).then(() => { throw new Error(`the page did not answer: ${code.slice(0, 120)}`); })]);
  if (r.result?.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description || 'js');
  return r.result?.result?.value;
}
export async function until(code, t = 30000) { for (const end = Date.now() + t; ; await nap(200)) { const v = await js(code).catch(() => null); if (v) return v; if (Date.now() > end) throw new Error(`waited ${t} ms: ${code.slice(0, 160)}`); } }
/** The screen's own parts, Khizana's or the system's: { text, desc, id, x, y }. */
export function parts() {
  const all = dump(), slow = all.find((q) => /isn't responding|keeps stopping/.test(q.text));
  if (!slow) return all;
  // (a slow machine: the system asks what to do with one of its own programs)
  const b = all.find((q) => /^Close app$/.test(q.text) && !/Khizana/.test(slow.text)) || all.find((q) => /^Wait$/.test(q.text));
  say(`(${slow.text}: ${b?.text})`);
  if (b) sh(`input tap ${Math.round(b.x)} ${Math.round(b.y)}`);
  return dump();
}
function dump() {
  for (let i = 0; i < 4; i++) {
    const said = soft('uiautomator dump /sdcard/u.xml');
    if (/dumped/.test(said)) {
      const x = sh('cat /sdcard/u.xml'), un = (s) => s.replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
      return [...x.matchAll(/<node ([^>]*)>/g)].map(([, a]) => { const g = (k) => un(a.match(new RegExp(`(?:^| )${k}="([^"]*)"`))?.[1] || ''), b = g('bounds').match(/\d+/g).map(Number); return { text: g('text'), desc: g('content-desc'), id: g('resource-id'), cls: g('class'), pkg: g('package'), on: g('enabled') === 'true', x: (b[0] + b[2]) / 2, y: (b[1] + b[3]) / 2, b }; });
    }
  }
  return [];
}
/** Touches the first part whose words or id fit, once it is there. */
export async function touch(what, t = 15000) {
  const re = what instanceof RegExp ? what : new RegExp(what);
  for (const end = Date.now() + t; ; await nap(300)) {
    const p = parts().find((q) => q.on && (re.test(q.text) || re.test(q.desc) || re.test(q.id)));
    if (p) { sh(`input tap ${Math.round(p.x)} ${Math.round(p.y)}`); return p.text || p.desc || p.id; }
    if (Date.now() > end) throw new Error(`not on the screen: ${re}; there is: ${parts().map((q) => q.text || q.desc).filter(Boolean).join(' | ').slice(0, 500)}`);
  }
}
/** A button of the page pressed by a real finger. */
export async function press(css, words = '') {
  const p = await until(`const e = [...document.querySelectorAll(${JSON.stringify(css)})].find((x) => x.getClientRects().length && x.textContent.includes(${JSON.stringify(words)})); if (!e) return null; e.scrollIntoView({ block: 'nearest' }); await new Promise((r) => setTimeout(r, 120)); const r = e.getBoundingClientRect(); return { x: (r.x + r.width / 2) * devicePixelRatio, y: (r.y + r.height / 2) * devicePixelRatio, t: e.textContent.trim().slice(0, 50) };`, 12000).catch((e) => { throw new Error(`not on the page: ${css} «${words}» (${e.message.slice(0, 60)})`); });
  const w = webTop(); sh(`input tap ${Math.round(p.x)} ${Math.round(p.y + w)}`); return p.t;
}
let top = null;
/** How far down the page begins on the screen. */
export function webTop() { if (top == null) { const p = parts().find((q) => q.cls === 'android.webkit.WebView'); top = p ? p.b[1] : 0; } return top; }
export const start = () => soft(`monkey -p ${PKG} -c android.intent.category.LAUNCHER 1`);
export const pid = () => soft(`pidof ${PKG}`).trim();
/** The first questions of a new copy answered, and nothing told of its use. */
export const calm = () => js(`const { GUIDE_ID } = await import('/js/guide.js'); for (const [k, v] of Object.entries({ usage: { off: true }, welcomed: true, firsts: { off: true }, guide: GUIDE_ID })) localStorage.setItem('khizana.' + k, JSON.stringify(v)); return 1`);
