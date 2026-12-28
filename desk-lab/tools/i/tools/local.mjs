// The same finger and eye (drive.mjs) on a browser here, to write the steps with before a Mac runs them:
//   node local.mjs <steps.mjs> [phone|pad|wide]      against a devserver on 8765 with «?ios»
import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const { chromium } = createRequire(process.env.NODE_MODULES_AT || '/opt/node-tools/node_modules/')('playwright');
import { steps } from './drive.mjs';

const nap = (ms) => new Promise((r) => { setTimeout(r, ms); });
const kind = process.argv[3] || 'phone';
const VP = { phone: { width: 402, height: 778 }, pad: { width: 820, height: 1136 }, wide: { width: 1180, height: 776 } }[kind];
const b = await chromium.launch();
const c = await b.newContext({ viewport: VP, hasTouch: true, isMobile: true, deviceScaleFactor: 1 });
await c.addInitScript(() => { const u = JSON.parse(localStorage.getItem('khizana.usage') || '{}'); u.off = true; localStorage.setItem('khizana.usage', JSON.stringify(u)); });
const p = await c.newPage(), cdp = await c.newCDPSession(p);
// (LATE=1: as an older iPhone: the pages move, and say so, before the page hears of a turn)
if (process.env.LATE) await p.addInitScript(() => window.addEventListener('resize', () => document.querySelector('.reader [data-keep=main]')?.dispatchEvent(new Event('scroll')), true));
// (WITH=a file whose default gets the browser's page before it opens the app: to change or follow a script of it)
if (process.env.WITH) await (await import(path.resolve(process.env.WITH))).default(p);
p.on('pageerror', (e) => console.log('PAGE ERROR', e.message, String(e.stack).split('\n').slice(0, 3).join(' | ')));
class Local {
  constructor() { this.kind = kind === 'wide' ? 'pad' : kind; this.n = 0; this.off = { x: 0, y: 0 }; this.local = true; this.out = process.env.OUT || '/tmp/lab-local'; }
  async open() { await p.goto(`http://127.0.0.1:${process.env.AT_PORT || 8765}/?ios`); await nap(900); }
  async place() { return { x: 0, y: 0, width: VP.width, height: VP.height }; }
  js(code) { return p.evaluate(async (k) => (0, eval)(`(async () => { ${k}\n })()`), code); }
  touch(type, pts) { return cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y], i) => ({ x, y, id: i })) }); }
  async draw(points, rest = 0, first = 20) {
    const [a, ...q] = points; let [x, y] = a;
    await this.touch('touchStart', [[x, y]]); await nap(first);
    for (const [tx, ty, ms] of q) { const n = Math.max(1, Math.round(ms / 16)); for (let i = 1; i <= n; i++) { await this.touch('touchMove', [[x + ((tx - x) * i) / n, y + ((ty - y) * i) / n]]); await nap(ms / n); } x = tx; y = ty; }
    if (rest) await nap(rest);
    await this.touch('touchEnd', []);
  }
  async pinch(x, y, from, to, ms = 400) {
    const at = (d) => [[x + d, y], [x - d, y]];
    await this.touch('touchStart', at(from)); const n = Math.round(ms / 16);
    for (let i = 1; i <= n; i++) { await this.touch('touchMove', at(from + ((to - from) * i) / n)); await nap(16); }
    await this.touch('touchEnd', []);
  }
  tap(x, y) { return p.touchscreen.tap(x, y); }
  async double(x, y) { await this.press(x, y, 50); await nap(90); await this.press(x, y, 50); }
  at(x, y, ms = 0) { return { type: 'pointerMove', duration: ms, x, y }; }
  /** One finger's path, or several of as many moments, each as long for all of them. */
  async fingers(...paths) {
    const at = paths.map(() => ({ x: 0, y: 0, on: false })), down = () => at.map((f, i) => ({ ...f, id: i })).filter((f) => f.on).map(({ x, y, id }) => ({ x, y, id }));
    const send = (type, points) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: points });
    for (let k = 0; k < paths[0].length; k++) {
      const now = paths.map((p) => p[k] || { type: 'pause', duration: 0 }), ms = Math.max(...now.map((a) => a.duration || 0)), from = at.map((f) => [f.x, f.y]), n = Math.max(1, Math.round(ms / 16));
      for (let s = 1; s <= n; s++) {
        let moved = false;
        now.forEach((a, i) => { if (a.type !== 'pointerMove') return; at[i].x = from[i][0] + ((a.x - from[i][0]) * s) / n; at[i].y = from[i][1] + ((a.y - from[i][1]) * s) / n; moved ||= at[i].on; });
        if (moved) await send('touchMove', down()); if (ms) await nap(ms / n);
      }
      for (const [i, a] of now.entries()) { if (a.type === 'pointerDown') { at[i].on = true; await send('touchStart', down()); } else if (a.type === 'pointerUp') { const p = { x: at[i].x, y: at[i].y, id: i }; at[i].on = false; await send('touchEnd', down().length ? [p] : []); } }
    }
  }
  async press(x, y, ms) { await this.touch('touchStart', [[x, y]]); await nap(ms); await this.touch('touchEnd', []); }
  async type(t) { await p.keyboard.type(t); }
  async shot(name) { const f = path.join(this.out, `${this.kind}-${String(++this.n).padStart(2, '0')}-${name}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 70 }); return f; }
  async session() {} async allow() { return null; } async home() {} front() {} async turn(o) { await p.setViewportSize(o === 'LANDSCAPE' ? { width: VP.height + 40, height: VP.width - 40 } : VP); }
  sim() { return ''; }
}
const { Device } = await import('./drive.mjs');
for (const k of ['until', 'where', 'tapOn', 'pressOn']) Local.prototype[k] = Device.prototype[k];
(await import('node:fs')).mkdirSync(process.env.OUT || '/tmp/lab-local', { recursive: true });
const d = new Local();
const m = await import(pathToFileURL(path.resolve(process.argv[2])));
await steps(d, m.default(d));
await b.close();
