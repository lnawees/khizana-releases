// A finger and an eye on a simulator: real touches (WebDriverAgent), and questions put to the page itself (serve.mjs).
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

export const nap = (ms) => new Promise((r) => { setTimeout(r, ms); });
const APP = 'org.khizanalibrary.app';
const sim = (...a) => execFileSync('xcrun', ['simctl', ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 64e6 });

export class Device {
  /** kind: «phone» | «pad»; /tmp/<kind>.udid was written by boot.sh. */
  constructor(kind) {
    this.kind = kind;
    this.udid = fs.readFileSync(`/tmp/${kind}.udid`, 'utf8').trim();
    this.wda = `http://127.0.0.1:${kind === 'pad' ? 8101 : 8100}`;
    this.out = process.env.OUT || '/tmp';
    this.n = 0;
    this.off = { x: 0, y: 0 };
  }

  async ask(method, url, b) {
    const put = () => fetch(this.wda + url, { method, body: b ? JSON.stringify(b) : undefined, headers: { 'Content-Type': 'application/json' } });
    const r = await put().catch(async (e) => { if (e.cause?.code !== 'ECONNRESET' && !/other side closed/.test(String(e.cause?.message))) throw e; return put(); });
    const j = await r.json();
    if (j.value?.error) throw new Error(`${url}: ${j.value.error}: ${String(j.value.message).slice(0, 300)}`);
    return j;
  }

  /** The app in front, and a session with it. */
  async open({ fresh = true, args = [] } = {}) {
    if (fresh) { try { sim('terminate', this.udid, APP); } catch { /* not on */ } }
    sim('launch', this.udid, APP, ...args);
    await this.session();
  }
  async session() {
    const j = await this.ask('POST', '/session', { capabilities: { alwaysMatch: { shouldWaitForQuiescence: false, waitForIdleTimeout: 0, animationCoolOffTimeout: 0 } } });
    this.s = `/session/${j.value.sessionId || j.sessionId}`;
    await this.ask('POST', `${this.s}/appium/settings`, { settings: { waitForIdleTimeout: 0, animationCoolOffTimeout: 0, snapshotMaxDepth: 60 } }).catch(() => {});
  }
  /** Where the page stands in the window (points). */
  async place() {
    let app;
    for (let i = 0; ; i++) { try { app = await this.ask('POST', `${this.s}/element`, { using: 'class name', value: 'XCUIElementTypeWebView' }); break; } catch (e) { if (i > 40) throw e; await nap(700); } }
    const id = app.value['element-6066-11e4-a52e-4f735466cecf'] || app.value.ELEMENT;
    const r = (await this.ask('GET', `${this.s}/element/${id}/rect`)).value;
    this.off = { x: r.x, y: r.y };
    return r;
  }

  /** Runs `code` (the body of an async function) in the page. */
  async js(code, t = 30e3) {
    const put = () => fetch(`http://127.0.0.1:9200/eval?d=${this.kind}&t=${t}`, { method: 'POST', body: code });
    const r = await put().catch(put);
    const j = await r.json();
    if (!j.ok) throw new Error(`page: ${j.e}`);
    return j.v;
  }
  /** Until `code` answers something true. */
  async until(code, t = 30e3, every = 200) {
    const end = Date.now() + t;
    for (;;) {
      let v; try { v = await this.js(code, 8e3); } catch { v = null; }
      if (v) return v;
      if (Date.now() > end) throw new Error(`waited ${t} ms: ${code.slice(0, 160)}`);
      await nap(every);
    }
  }

  // ---- fingers, in the page's own points
  fingers(...paths) {
    return this.ask('POST', `${this.s}/actions`, { actions: paths.map((p, i) => ({ type: 'pointer', id: `f${i}`, parameters: { pointerType: 'touch' }, actions: p })) });
  }
  at(x, y, ms = 0) { return { type: 'pointerMove', duration: ms, origin: 'viewport', x: Math.round((x + this.off.x) * 10) / 10, y: Math.round((y + this.off.y) * 10) / 10 }; }
  tap(x, y) { return this.press(x, y, 60); }
  /** Twice quickly, in one go (two taps asked for one after the other come half a second apart). */
  double(x, y) { const one = [{ type: 'pointerDown', button: 0 }, { type: 'pause', duration: 50 }, { type: 'pointerUp', button: 0 }]; return this.fingers([this.at(x, y), ...one, { type: 'pause', duration: 90 }, ...one]); }
  /** Two quick taps as the system's own tests make them, at a person's pace (two taps of `fingers` come 2 to 16 ms apart, whatever pause is asked). */
  dtap(x, y) { return this.ask('POST', `${this.s}/wda/doubleTap`, { x: x + this.off.x, y: y + this.off.y }); }
  press(x, y, ms) { return this.fingers([this.at(x, y), { type: 'pointerDown', button: 0 }, { type: 'pause', duration: ms }, { type: 'pointerUp', button: 0 }]); }
  /** points: [[x, y, ms], …]: the finger goes down at the first, passes by each in its time, and leaves at the last after `rest` ms.
   *  (a pause between two places is no rest: the system's finger goes evenly from the one to the other all that time; it rests by «going» to where it is) */
  draw(points, rest = 0, first = 20) {
    const [a, ...b] = points;
    return this.fingers([this.at(a[0], a[1]), { type: 'pointerDown', button: 0 }, ...(first > 100 ? [this.at(a[0], a[1], first)] : [{ type: 'pause', duration: first }]), ...b.map(([x, y, ms]) => this.at(x, y, ms)), ...(rest ? [{ type: 'pause', duration: rest }] : []), { type: 'pointerUp', button: 0 }]);
  }
  pinch(x, y, from, to, ms = 400) {
    const one = (s) => [this.at(x + s * from, y), { type: 'pointerDown', button: 0 }, { type: 'pause', duration: 30 }, this.at(x + s * to, y, ms), { type: 'pause', duration: 60 }, { type: 'pointerUp', button: 0 }];
    return this.fingers(one(1), one(-1));
  }
  /** The middle of the first element `css` (of those whose words hold `words`) a finger would reach, scrolled into sight if it is not. */
  async where(css, words = '', wait = 6e3) {
    let p; const end = Date.now() + wait;
    do { p = await this.js(`const all = [...document.querySelectorAll(${JSON.stringify(css)})].filter((x) => x.getClientRects().length && (x.textContent + ' ' + (x.getAttribute('aria-label') || '')).includes(${JSON.stringify(words)}));
      const at = (el) => { const r = el.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2, r]; };
      const hit = (el) => { const [x, y] = at(el), t = document.elementFromPoint(x, y); return !!t && (el === t || el.contains(t) || t.contains(el)); };
      let el = all.find(hit);
      if (!el) for (const x of all) { x.scrollIntoView({ block: 'center' }); await new Promise((f) => setTimeout(f, 150)); if (hit(x)) { el = x; break; } }
      if (!el) return null;
      const [x, y, r] = at(el);
      return { x, y, w: r.width, h: r.height, t: el.textContent.replace(/\\s+/g, ' ').slice(0, 60) };`);
      if (!p) await nap(300);
    } while (!p && Date.now() < end);
    if (!p) throw new Error(`not there: ${css} «${words}»`);
    return p;
  }
  async tapOn(css, words) { const p = await this.where(css, words); await this.tap(p.x, p.y); return p; }
  async pressOn(css, words, ms = 800) { const p = await this.where(css, words); await this.press(p.x, p.y, ms); return p; }
  type(text) { return this.ask('POST', `${this.s}/wda/keys`, { value: [...text] }); }

  /** What the screen shows now. */
  shot(name, width = 0) {
    const f = path.join(this.out, `${this.kind}-${String(++this.n).padStart(2, '0')}-${name}.jpg`);
    sim('io', this.udid, 'screenshot', '--type=jpeg', f);
    execFileSync('sips', ['-Z', String(width || (this.kind === 'pad' ? 1500 : 1300)), '-s', 'formatOptions', '60', f], { stdio: 'ignore' });
    return f;
  }
  /** A question of the system's over the app («… Would Like to Send You Notifications»): yes. Its words, or null. */
  async allow(wait = 0) {
    for (const end = Date.now() + wait; ; await nap(400)) {
      try { const t = (await this.ask('GET', `${this.s}/alert/text`)).value; await this.ask('POST', `${this.s}/alert/accept`); return t || 'yes'; } catch { /* none */ }
      if (Date.now() >= end) return null;
    }
  }
  home() { return this.ask('POST', '/wda/homescreen'); }
  front() { sim('launch', this.udid, APP); }
  /** Turned «PORTRAIT» or «LANDSCAPE», and the page as wide or as tall as that. */
  async turn(o) {
    const side = o === 'LANDSCAPE', want = `return innerWidth ${side ? '>' : '<='} Math.min(screen.width, screen.height) + 8`, said = [];
    const ways = [() => this.ask('POST', `${this.s}/orientation`, { orientation: o }), () => this.ask('POST', `${this.s}/rotation`, { x: 0, y: 0, z: side ? 90 : 0 }), () => this.ask('POST', `${this.s}/rotation`, { x: 0, y: 0, z: side ? 270 : 0 })];
    for (const [i, w] of ways.entries()) {
      try { await w(); } catch (e) { said.push(`${i}: ${e.message.slice(0, 120)}`); }
      try { await this.until(want, 5e3, 100); } catch { said.push(`${i}: not turned`); continue; }
      await nap(700); await this.place(); // (an iPhone on its side keeps its notch's width at the page's left: a finger is counted from there)
      return i ? `by way ${i}: ${said}` : '';
    }
    throw new Error(said.join('; '));
  }
  sim(...a) { return sim(...a.map((x) => (x === '$' ? this.udid : x))); }
}

/** Runs the steps one by one, telling each: a step that fails is told and the next goes on. */
export async function steps(d, list) {
  let bad = 0;
  const part = process.env.PART && new RegExp(process.env.PART); // (only those parts of a step, with its first and its last)
  for (const [i, [name, f]] of list.entries()) {
    if (part && i && i < list.length - 1 && !part.test(name)) continue;
    const t = Date.now();
    try { const v = await f(); console.log(`ok   ${name}${v === undefined ? '' : `: ${typeof v === 'string' ? v : JSON.stringify(v)}`} (${Date.now() - t} ms)`); }
    catch (e) { bad++; console.log(`FAIL ${name}: ${e.message}`); try { await d.shot(`fail-${name.replace(/[^\w]+/g, '-').slice(0, 30)}`); } catch { /* no picture */ } }
  }
  console.log(bad ? `${bad} failed` : 'all well');
  return bad;
}
