// PERF-4: a book flicked by a finger has one long frame in every flick (0.2 to 0.4 s on a busy Mac); the home page has none. When it comes (as
// the finger lands, leaves, or on the way), and what the page's process does meanwhile (`sample`, the main thread's story in short).
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { nap } from '../tools/drive.mjs';
import { flowing, toBook } from './reader.mjs';

/** The page's process: the one that holds the most (another stands ready beside it, empty). */
export const pids = () => { try { const l = execFileSync('ps', ['-Ao', 'pid,rss,pcpu,command'], { encoding: 'utf8', maxBuffer: 9e6 }).split('\n').filter((x) => x.includes('com.apple.WebKit.WebContent')).map((x) => x.trim().split(/\s+/)).sort((a, z) => z[2] - a[2] || z[1] - a[1]); console.log(`     ${l.map((x) => x.slice(0, 3).join(' ')).join(' | ')}`); const app = execFileSync('ps', ['-Ao', 'pid,command'], { encoding: 'utf8', maxBuffer: 9e6 }).split('\n').filter((x) => /Khizana\.app\/Khizana(\s|$)/.test(x)).map((x) => x.trim().split(/\s+/)[0]); return [...l.slice(0, 1).map((x) => x[0]), ...app.slice(0, 2)]; } catch { return []; } }; // (the page's, and the program's own: that one tells the page when to draw)
/** The main thread's lines with a good part of the samples. */
export function short(f) {
  const t = fs.readFileSync(f, 'utf8'), at = t.indexOf('Call graph:'), l = t.slice(at).split('\n'), from = l.findIndex((x) => /^ {4}\d+ Thread_.*(Main Thread|com\.apple\.main-thread)/.test(x)); if (from < 0) return [];
  let to = l.findIndex((x, i) => i > from && /^ {4}\d+ Thread_/.test(x)); if (to < 0) to = l.length;
  const all = +(l[from].match(/\d+/) || [0])[0], idle = /mach_msg|__CFRunLoopServiceMachPort/;
  return [`${all} samples`, ...l.slice(from + 1, to).filter((x) => { const n = +(x.match(/(\d+) \S/) || [0, 0])[1]; return n > all * 0.012 && !idle.test(x); }).map((x) => x.replace(/ {2}\(in ([^)]*)\).*$/, ' ($1)').replace(/^( {4}[+!:| ]*)/, (s) => `${s.length} `).slice(0, 230)).slice(0, 700)];
}
const LOG = `const m = document.querySelector('[data-keep=main]'), F = window.__fk = { on: true, f: [], e: [], t0: performance.now() }, now = () => Math.round(performance.now() - F.t0);
  for (const k of ['touchstart', 'touchmove', 'touchend', 'touchcancel']) addEventListener(k, (ev) => { if (F.on && F.e.at(-1)?.[0] !== k) F.e.push([k, now(), Math.round(performance.now() - ev.timeStamp)]); }, { capture: true, passive: true });
  let t = performance.now(), y = m.scrollTop; const s = () => { const x = performance.now(); F.f.push([Math.round(t - F.t0), Math.round(x - t), Math.round(m.scrollTop - y), m.querySelectorAll('article[data-pidx]').length]); t = x; y = m.scrollTop; if (F.on) requestAnimationFrame(s); }; requestAnimationFrame(s); return 1`;
const run = async (d, name, flicks) => {
  const [w, h] = await d.js('return [innerWidth, innerHeight]');
  const l = pids(), files = l.map((p) => `/tmp/fk-${name}-${p}.txt`), s = l.map((p, i) => spawn('sample', [p, '8', '1', '-mayDie', '-file', files[i]], { stdio: ['ignore', 'pipe', 'pipe'] }));
  await nap(2500); await d.js(LOG); await flicks(w, h); await nap(1200);
  const r = await d.js(`const F = window.__fk; F.on = false; return { long: F.f.filter((x) => x[1] > 60), e: F.e.map((x) => x.join(' ')), frames: F.f.length };`);
  await Promise.all(s.map((p) => new Promise((f) => { if (p.exitCode != null) f(); p.on('exit', f); setTimeout(f, 60e3); })));
  files.forEach((f, i) => { if (!fs.existsSync(f)) return; const o = short(f); if (o.length > 3) fs.writeFileSync(path.join(d.out, `${name}-${i}.txt`), o.join('\n')); });
  return r;
};
export default (d) => [
  ['a book', async () => { const ms = await toBook(d); await flowing(d); await d.js(`const { gotoPage } = await import('/js/reader.js'), { S } = await import('/js/state.js'); await gotoPage(S.reader.part, 30, true); return 1`); await nap(2500); return ms; }],
  ['four flicks down', () => run(d, 'down', async (w, h) => { for (let i = 0; i < 4; i++) { await d.draw([[w * 0.5, h * 0.72], [w * 0.5 + 5, h * 0.27, 90]]); await nap(500); } })],
  ['four up', () => run(d, 'up', async (w, h) => { for (let i = 0; i < 4; i++) { await d.draw([[w * 0.5, h * 0.29], [w * 0.5 + 5, h * 0.74, 90]]); await nap(500); } })],
  ['touched only, four times', () => run(d, 'still', async (w, h) => { for (let i = 0; i < 4; i++) { await d.press(w * 0.5, h * 0.5, 60); await nap(700); } })],
];
