// PERF-4: «الكتب» as covers, flicked four times just after the program was started (each cover waited for, then shown): one way after another,
// each in a program started anew. How many frames come late, how many of the covers in sight are still waited for; then up and down again.
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { nap } from '../tools/drive.mjs';
import { past, toHome } from './look.mjs';
import { pids, short } from './flickcost.mjs';

const NOSHIMMER = '.kvpic.covwait::after { content: none !important; animation: none !important; }', NOFADE = '.kvpic.fadein { animation: none !important; }';
// the letters of a drawn cover packed into a picture beside the page, by a worker, not in it (as inker.js does)
const BESIDE = `const W = new Worker(URL.createObjectURL(new Blob(['onmessage = async ({ data: [k, b, t, q] }) => { let o = null; try { const c = new OffscreenCanvas(b.width, b.height); c.getContext("2d").drawImage(b, 0, 0); o = await c.convertToBlob({ type: t, quality: q }); } catch (e) { o = null; postMessage([k, null, String(e)]); return; } b.close(); postMessage([k, o]); }'], { type: 'text/javascript' })));
  const wait = new Map(); let n = 0; window.__bs = { asked: 0, came: 0, bad: 0, bmp: 0, why: '' };
  W.onmessage = ({ data: [k, o, e] }) => { if (o) window.__bs.came++; else { window.__bs.bad++; window.__bs.why = e; } wait.get(k)?.(o); wait.delete(k); }; W.onerror = (e) => { window.__bs.why = 'worker: ' + e.message; };
  HTMLCanvasElement.prototype.toBlob = function (f, t, q) { window.__bs.asked++; const t0 = performance.now(); createImageBitmap(this).then((b) => { window.__bs.bmp += performance.now() - t0; wait.set(++n, f); W.postMessage([n, b, t || 'image/png', q], [b]); }, (e) => { window.__bs.why = 'bitmap: ' + e; f(null); }); };`;
const ONLY = (process.env.WAYS || '').split('|').filter(Boolean);
const WAYS = { 'as it is': '', 'no shimmer': NOSHIMMER, 'no fade': NOFADE, 'neither': NOSHIMMER + NOFADE, 'neither, no shade': NOSHIMMER + NOFADE + '.kvpic { box-shadow: none !important; border-image: none !important; }', 'neither, no corners': NOSHIMMER + NOFADE + '.kvpic, .kvpic > img { border-radius: 0 !important; }', 'neither, plain boxes': NOSHIMMER + NOFADE + '.kvpic.covwait { overflow: visible !important; border-radius: 0 !important; }', 'as it is again': '', 'beside': { js: BESIDE } };
const LOG = `const F = window.__kc = { on: true, f: [], t0: performance.now() }; let t = performance.now(), y = scrollY, n = 0;
  const s = () => { const x = performance.now(); let w = 0, all = 0; if (n++ % 6 === 0) for (const e of document.querySelectorAll('.kvb')) { const r = e.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) { all++; const i = e.querySelector('img'); if (!e.firstElementChild || e.querySelector('.covwait') || i && !i.complete) w++; } } F.f.push([Math.round(x - t), Math.round(scrollY - y), w, all]); t = x; y = scrollY; if (F.on) requestAnimationFrame(s); }; requestAnimationFrame(s); return 1`;
const SAID = `const F = window.__kc; F.on = false; const f = F.f.slice(1), g = f.map((x) => x[0]), seen = f.filter((x) => x[3]); return { frames: f.length, late: g.filter((x) => x > 34).length, slow: g.filter((x) => x > 60).length, worst: Math.max(...g), sum: g.filter((x) => x > 34).reduce((a, b) => a + b, 0), waiting: Math.round(100 * seen.reduce((a, x) => a + x[2], 0) / Math.max(1, seen.reduce((a, x) => a + x[3], 0))), to: Math.round(scrollY), tiles: document.querySelectorAll('.kvb').length };`;
const flicks = async (d, n, up) => { const [w, h] = await d.js('return [innerWidth, innerHeight]'); for (let i = 0; i < n; i++) { await d.draw(up ? [[w / 2, h * 0.25], [w / 2 + 4, h * 0.8, 100]] : [[w / 2, h * 0.8], [w / 2 + 4, h * 0.25, 100]]); await nap(260); } };
const line = (r) => `late ${r.late} of ${r.frames} (over 60: ${r.slow}, worst ${r.worst}, all late ${r.sum} ms), in sight still waited for ${r.waiting}%, ${r.tiles} tiles, to ${r.to}`;
export default (d) => Object.entries(WAYS).filter(([n]) => !ONLY.length || ONLY.includes(n)).map(([name, css], i) => [name, async () => {
  await d.open(); await d.place(); await past(d); await toHome(d);
  if (css.js) await d.js(css.js + ' return 1');
  await d.js(`const st = document.createElement('style'); st.textContent = ${JSON.stringify(css.js ? '' : css)}; document.head.append(st); const { actions } = await import('/js/actions.js'); const b = document.createElement('b'); actions.allbooks(b, {}); return 1`);
  await nap(3500);
  let s = []; if (!i || process.env.EACH) { const l = pids(); s = l.map((p, k) => [spawn('sample', [p, '12', '1', '-mayDie', '-file', `/tmp/kc-${i}-${p}.txt`], { stdio: ['ignore', 'pipe', 'pipe'] }), p, k]); await Promise.all(s.map(([p]) => new Promise((f) => { const on = (x) => { if (/Sampling process/.test(x)) f(); }; p.stdout.on('data', on); p.stderr.on('data', on); p.on('exit', f); setTimeout(f, 30e3); }))); }
  await d.js(LOG); await flicks(d, 4); await nap(1800); const a = await d.js(SAID);
  if (!i) d.shot('klib-flicked');
  await Promise.all(s.map(([p]) => new Promise((f) => { if (p.exitCode != null) f(); p.on('exit', f); setTimeout(f, 60e3); })));
  for (const [, p, k] of s) if (fs.existsSync(`/tmp/kc-${i}-${p}.txt`)) { const o = short(`/tmp/kc-${i}-${p}.txt`); if (o.length > 3) fs.writeFileSync(path.join(d.out, `klib-${i}-${k}.txt`), o.join('\n')); }
  await d.js(LOG); await flicks(d, 4, true); await nap(1500); const b = await d.js(SAID);
  await d.js(LOG); await flicks(d, 4); await nap(1500); const c = await d.js(SAID);
  return [line(a), 'up: ' + line(b), 'down again: ' + line(c), await d.js('return JSON.stringify(window.__bs || 0)')];
}]);
