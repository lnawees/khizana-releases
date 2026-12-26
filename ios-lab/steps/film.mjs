// A long book scrolled by flicks, filmed: whether what is seen ever jumps (looked at outside, frame by frame).
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { nap } from '../tools/drive.mjs';
import { toBook } from './reader.mjs';

const film = async (d, name, move) => {
  const f = path.join(d.out, `${d.kind}-${name}.mp4`), p = spawn('xcrun', ['simctl', 'io', d.udid, 'recordVideo', '--codec=h264', '--force', f], { stdio: 'ignore' });
  await nap(1500);
  // (the scroller's own story beside the film's: when, how far, how many pages it holds)
  await d.js(`const m = document.querySelector('[data-keep=main]'); const F = window.__f = { on: true, a: [] }; const s = () => { const b = m.querySelectorAll('article[data-pidx]'); F.a.push([Math.round(performance.now()), Math.round(m.scrollTop), b.length, b[0]?.dataset.pidx]); if (F.on) requestAnimationFrame(s); }; s(); return 1`);
  await move();
  await nap(2600);
  const a = await d.js('__f.on = false; return __f.a');
  p.kill('SIGINT'); await new Promise((r) => { p.on('exit', r); setTimeout(r, 90e3); });
  // (a small one is enough to look at, and the whole one is too large to bring here)
  execFileSync('avconvert', ['--preset', 'Preset640x480', '--source', f, '--output', f.replace('.mp4', '-small.mp4'), '--replace'], { stdio: 'ignore' }); fs.rmSync(f);
  const cuts = []; for (let i = 1; i < a.length; i++) if (a[i][3] !== a[i - 1][3]) cuts.push([a[i][0] - a[0][0], a[i - 1][1], a[i][1], a[i][2], a[i][3]]);
  return { frames: a.length, ms: a.at(-1)[0] - a[0][0], from: a[0][1], to: a.at(-1)[1], cuts: cuts.slice(0, 12) };
};
const flicks = (d, n, up) => async () => { const [w, h] = await d.js('return [innerWidth, innerHeight]'); for (let i = 0; i < n; i++) { await d.draw(up ? [[w / 2, h * 0.3], [w / 2 + 5, h * 0.82, 90]] : [[w / 2, h * 0.82], [w / 2 + 5, h * 0.3, 90]], 0, 8); await nap(260); } };
export default (d) => [
  ['a book', () => toBook(d)],
  ['down', () => film(d, 'down', flicks(d, 9, false))],
  ['up', () => film(d, 'up', flicks(d, 9, true))],
];
