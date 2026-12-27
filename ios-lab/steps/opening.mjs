// A page opened by a tap from another that was scrolled down: filmed, with what the page itself is told frame by frame. («صفحة المصادر» opened from the
// home page scrolled by 359 px stood for one frame at 359 px once more, its head out of sight, iPadOS 27.2: does the glass show it?)
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { nap } from '../tools/drive.mjs';
import { BOOKS } from './longs.mjs';
import { past, toHome } from './look.mjs';

const P = `const { S, live, back, home } = await import('/js/state.js'), { render } = await import('/js/app.js'), { actions } = await import('/js/actions.js'); const nap = (ms) => new Promise((r) => setTimeout(r, ms)); const act = (n, x = {}) => { const b = document.createElement('button'); Object.assign(b.dataset, x); return actions[n](b); };`;
const film = async (d, name, move) => {
  if (process.env.NOFILM) { await move(); return 'no film asked for'; } // (a Mac whose recorder does not end: what the page tells, frame by frame, is enough)
  const f = path.join(d.out, `${d.kind}-${name}.mp4`), say = f.replace('.mp4', '.txt'), log = fs.openSync(say, 'w'), p = spawn('xcrun', ['simctl', 'io', d.udid, 'recordVideo', '--codec=h264', '--force', f], { stdio: ['ignore', log, log] });
  await nap(1500); await move(); await nap(1200); p.kill('SIGINT'); await new Promise((r) => { p.on('exit', r); setTimeout(r, 180e3); });
  for (let i = 0; i < 40 && !(fs.existsSync(f) && fs.statSync(f).size); i++) await nap(500); // (a busy Mac puts the film in its place a while after)
  // (now and then the film is left beside its place, under a name of its own)
  const by = fs.readdirSync(d.out).find((x) => x.startsWith(`${path.basename(f)}.sb-`)); if (by && !(fs.existsSync(f) && fs.statSync(f).size)) fs.renameSync(path.join(d.out, by), f);
  try { execFileSync('avconvert', ['--preset', 'Preset1280x720', '--source', f, '--output', f.replace('.mp4', '-small.mp4'), '--replace'], { stdio: 'ignore' }); } catch { return `no film: ${fs.readFileSync(say, 'utf8').trim().slice(-200)}`; }
  fs.rmSync(say); fs.rmSync(f); return fs.statSync(f.replace('.mp4', '-small.mp4')).size;
};
const REC = `const t0 = window.__op0 = performance.now(), L = window.__op = []; let was = ''; const top = (s) => { const r = document.querySelector(s)?.getBoundingClientRect(); return r ? Math.round(r.top) : null; };
  const put = (w) => { const s = [Math.round(scrollY), 'vv' + Math.round(visualViewport.offsetTop), 'head' + top('header.top'), 'page' + top('main'), document.documentElement.scrollHeight].join(' '); if (w === 'f' && s === was) return; was = s; L.push(Math.round(performance.now() - t0) + ' ' + w + ' ' + s); };
  window.__opoff?.(); let on = true; const f = () => { if (!on) return; put('f'); requestAnimationFrame(f); }; f(); const sc = () => put('scroll'), ck = () => put('click'); addEventListener('scroll', sc, true); addEventListener('click', ck, true); window.__opoff = () => { on = false; removeEventListener('scroll', sc, true); removeEventListener('click', ck, true); }; return 1`;
/** \`go\`: how the scrolled page is come to; \`on\`: what is tapped there. */
const CURE = `if (!window.__cure) { window.__cure = 1; let left = null; addEventListener('click', () => { left = { y: scrollY, t: performance.now() }; }, true);
  addEventListener('scroll', () => { if (!left || left.y < 2 || performance.now() - left.t > 900 || Math.abs(scrollY - left.y) >= 1 || document.querySelector('.overlay')) return; window.__op?.push(Math.round(performance.now()) + ' PUT BACK from ' + Math.round(scrollY)); scrollTo(0, 0); }, true); } return 1`;
const once = async (d, name, go, on, times = +(process.env.TIMES || 3)) => {
  const out = [];
  if (process.env.TRY) { name += '-cured'; await d.js(CURE); }
  for (let k = 0; k < times; k++) {
    await d.js(`${P} ${go}; await nap(700); return 1`);
    const c = await d.js(`const e = ${on}; if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, top: Math.round(scrollY) }`);
    if (!c) return 'nothing to tap';
    await d.js(REC);
    if (k === times - 1) await film(d, name, async () => { await d.tap(c.x, c.y); await nap(900); }); else { await d.tap(c.x, c.y); await nap(1100); }
    const l = await d.js('window.__opoff(); return window.__op'), v = await d.js(`${P} return S.view + (S.dialog ? ' ' + (S.dialog.kind || S.dialog.type || 'window') : '') + (document.querySelector('.bigcover, .bc') ? ' cover' : '')`); out.push(`from ${c.top}: ${l.join(' | ')} -> ${v}`);
  }
  out.forEach((o) => console.log('     ' + o.slice(0, 1400)));
  const lost = out.filter((o) => /head-\d/.test(o)).length;
  return `${lost} of ${times} with the head out of sight for a frame`;
};
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); await toHome(d); return d.js('return [innerWidth, innerHeight, document.body.className]'); }],
  ['a tool from the home page', () => once(d, 'open-tool', `home({ ask: false }); await nap(700); document.querySelector('main [data-act="sources"]')?.scrollIntoView({ block: 'center' })`, `document.querySelector('main [data-act="sources"]')`)],
  ['the tools\' page from the home page', () => once(d, 'open-tools', `home({ ask: false }); await nap(700); document.querySelector('main [data-act="soon"]')?.scrollIntoView({ block: 'center' })`, `document.querySelector('main [data-act="soon"]')`)],
  ['«الكتب» far down, then a book', () => once(d, 'open-book', `await act('allbooks'); for (let i = 0; i < 60 && document.querySelectorAll('main [data-kv], main [data-row]').length < 20; i++) await nap(250); await nap(500); scrollTo(0, 2400); await nap(700)`, `[...document.querySelectorAll('main [data-kv], main [data-row]')].map((e) => e.querySelector('button, [data-act]') || e).find((e) => { const r = e.getBoundingClientRect(), y = r.top + r.height / 2; return y > 180 && y < innerHeight - 100; })`)],
  ['the window closed, «كتبي» far down, then a book, and back', () => once(d, 'open-mine', `S.dialog = null; render(); if (window.kzReal) S.books = window.kzReal; else window.kzReal = S.books; { const real = S.books.map((b) => ({ ...b, added_at: 5 })); ${BOOKS} S.books = [...S.books.slice(0, 160), ...real]; } act('mybooks'); await nap(900); for (let i = 0, h = 0; i < 20 && h !== document.documentElement.scrollHeight; i++) { h = document.documentElement.scrollHeight; scrollTo(0, 1e6); await nap(350); } await nap(500)`, `[...document.querySelectorAll('main [data-row]')].map((e) => e.querySelector('button, [data-act]') || e).findLast((e) => { const r = e.getBoundingClientRect(), y = r.top + r.height / 2; return y > 120 && y < innerHeight - 90; })`)],
  ['«رجوع» from a page far down to one far down', () => once(d, 'open-back', `S.dialog = null; home({ ask: false }); await nap(700); scrollTo(0, 420); await nap(500); await act('allbooks'); for (let i = 0; i < 60 && document.querySelectorAll('main [data-kv], main [data-row]').length < 20; i++) await nap(250); await nap(500); scrollTo(0, 2400); await nap(700)`, `document.querySelector('header [data-act="back"], [data-act="back"]')`)],
  // (a page put at its beginning by the program, no other opened: a list sorted, a tool's next step)
  ['a page begun anew in its place', () => once(d, 'open-anew', `S.dialog = null; act('settings'); await nap(700); scrollTo(0, 333); await nap(300); document.querySelector('#kzanew')?.remove(); document.body.insertAdjacentHTML('beforeend', '<button id="kzanew" style="position:fixed;left:40%;top:50%;width:80px;height:60px;z-index:99">anew</button>'); document.querySelector('#kzanew').onclick = () => { document.querySelector('#kzanew').remove(); render(); window.scrollTo(0, 0); }`, `document.querySelector('#kzanew')`)],
  ['as it was', async () => { await d.js(`${P} S.dialog = null; if (window.kzReal) { S.books = window.kzReal; window.kzReal = null; } render(); home({ ask: false }); return 1`); return 'home'; }],
];
