// A cover's small mark (KLIB-26) stood on the glass two frames after its cover as the home page was come back to (iPadOS 16.4, filmed 2026-12-27): the same filmed
// with one thing of its look taken away at a time.
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { nap } from '../tools/drive.mjs';
import { past, toHome } from './look.mjs';

const P = `const { S, home } = await import('/js/state.js'), { actions } = await import('/js/actions.js'); const nap = (ms) => new Promise((r) => setTimeout(r, ms)); const act = (n, x = {}) => { const b = document.createElement('button'); Object.assign(b.dataset, x); return actions[n](b); };`;
const film = async (d, name, move) => {
  const f = path.join(d.out, `${d.kind}-${name}.mp4`), p = spawn('xcrun', ['simctl', 'io', d.udid, 'recordVideo', '--codec=h264', '--force', f], { stdio: 'ignore' });
  await nap(1500); await move(); await nap(900); p.kill('SIGINT'); await new Promise((r) => { p.on('exit', r); setTimeout(r, 30e3); });
  for (let i = 0; i < 40 && !(fs.existsSync(f) && fs.statSync(f).size); i++) await nap(500);
  execFileSync('avconvert', ['--preset', 'Preset1280x720', '--source', f, '--output', f.replace('.mp4', '-small.mp4'), '--replace'], { stdio: 'ignore' }); fs.rmSync(f); return fs.statSync(f.replace('.mp4', '-small.mp4')).size;
};
const WAYS = { asis: '', noz: '.owncov { z-index: auto !important; }', noshadow: '.owncov { box-shadow: none !important; }', open: '.hm-tile { overflow: visible !important; }', still: '.hm-tile .cover { transition: none !important; }' };
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); await toHome(d); return d.js('return [innerWidth, innerHeight, document.querySelectorAll(".hm-klib .owncov").length]'); }],
  ...Object.entries(WAYS).map(([k, css]) => [`the home page come back to: ${k}`, async () => {
    await d.js(`${P} document.getElementById('kztry')?.remove(); const s = document.createElement('style'); s.id = 'kztry'; s.textContent = ${JSON.stringify(css)}; document.head.append(s); home({ ask: false }); await nap(700); scrollTo(0, 420); await nap(500); await act('sources'); await nap(900); return 1`);
    return film(d, `marks-${k}`, async () => { await d.js(`document.querySelector('[data-act="back"]').click(); return 1`); await nap(500); });
  }]),
  ['as it was', async () => { await d.js(`document.getElementById('kztry')?.remove(); return 1`); await toHome(d); return 'home'; }],
];
