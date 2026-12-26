// PERF-4: the long lists thrown again and again, filmed: whether what the eye sees ever stands still, jumps or comes empty while it glides
// (the page's own frames say when the page was late, not when the glass was: the system moves the page by itself). Looked at outside.
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
import { BOOKS, NOTES, P } from './longs.mjs';

const film = async (d, name, open) => {
  await d.js(`${P} ${BOOKS} ${open} await nap(1500); return rows().length;`);
  const f = path.join(d.out, `${d.kind}-long-${name}.mp4`), p = spawn('xcrun', ['simctl', 'io', d.udid, 'recordVideo', '--codec=h264', '--force', f], { stdio: 'ignore' });
  await nap(1500);
  await d.js(`const F = window.__f = { on: true, a: [] }; const s = () => { F.a.push([Math.round(performance.now()), Math.round(scrollY), document.querySelectorAll('main [data-row]').length]); if (F.on) requestAnimationFrame(s); }; s(); return 1`);
  const [w, h] = await d.js('return [innerWidth, innerHeight]');
  for (let i = 0; i < 8; i++) { await d.draw([[w / 2, h * 0.82], [w / 2 + 5, h * 0.24, 70]]); await nap(200); }
  await nap(2200);
  const a = await d.js('__f.on = false; return __f.a');
  p.kill('SIGINT'); await new Promise((r) => { p.on('exit', r); setTimeout(r, 90e3); });
  execFileSync('avconvert', ['--preset', 'Preset640x480', '--source', f, '--output', f.replace('.mp4', '-small.mp4'), '--replace'], { stdio: 'ignore' }); fs.rmSync(f);
  const gaps = a.slice(1).map((x, i) => x[0] - a[i][0]);
  return { frames: a.length, ms: a.at(-1)[0] - a[0][0], to: a.at(-1)[1], rows: a.at(-1)[2], over34: gaps.filter((x) => x > 34).length, longest: Math.max(...gaps) };
};
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); return d.js('return [innerWidth, innerHeight, document.body.className]'); }],
  ['covers', () => film(d, 'covers', `S.libView = 'covers'; act('mybooks');`)],
  ['list', () => film(d, 'list', `S.libView = 'list'; act('mybooks');`)],
  ['notes', () => film(d, 'notes', NOTES)],
  ['«الكتب»', async () => { await d.js(`${P} act('klib'); await nap(4000); return 1;`); return film(d, 'klib', `act('klib'); await nap(2500);`); }],
];
