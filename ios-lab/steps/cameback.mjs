// What is seen on the way back to a place once iOS ended Khizana, or its page alone: filmed from the first moment (PLAT-17: the screen as it was last seen
// lies over what begins anew, until it stands there again).
import { execFileSync, execSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const APP = 'org.khizanalibrary.app';
const act = (d, name, ds = {}) => d.js(`const { actions } = await import('/js/actions.js'); const el = document.createElement('button'); Object.assign(el.dataset, ${JSON.stringify(ds)}); await actions[${JSON.stringify(name)}](el); return 1`);
const film = async (d, name, move) => {
  const f = path.join(d.out, `${d.kind}-${name}.mp4`), p = spawn('xcrun', ['simctl', 'io', d.udid, 'recordVideo', '--codec=h264', '--force', f], { stdio: 'ignore' });
  await nap(1800); await move(); await nap(6000); p.kill('SIGINT'); await new Promise((r) => { p.on('exit', r); setTimeout(r, 60e3); });
  execFileSync('avconvert', ['--preset', 'Preset1280x720', '--source', f, '--output', f.replace('.mp4', '-small.mp4'), '--replace'], { stdio: 'ignore' }); fs.rmSync(f); return fs.statSync(f.replace('.mp4', '-small.mp4')).size;
};
const page = () => { const p = execSync('pgrep -f "com.apple.WebKit.WebContent" || true', { encoding: 'utf8' }).trim().split('\n').filter(Boolean); if (p.length) execSync(`kill -9 ${p.join(' ')}`); };
const swipe = async (d) => { const [w, h] = await d.js('return [innerWidth, innerHeight]'); await d.draw([[w / 2, h * 0.75], [w / 2 + 3, h * 0.3, 130]]); await nap(2600); };
const back = async (d, name, how) => {
  await d.shot(`${name}-before`); await d.home(); await nap(2600); how(); await nap(1200);
  const n = await film(d, name, async () => d.front()); await d.shot(`${name}-after`);
  let kept = ''; try { const dir = d.sim('get_app_container', '$', APP, 'data').trim(); kept = fs.readdirSync(path.join(dir, 'Library/Caches')).filter((f) => /last/.test(f)).join(); } catch { /* none */ }
  return { film: n, kept, at: await d.js(`const { S } = await import('/js/state.js'); return [S.view, S.reader?.idx, Math.round(scrollY), !!S.calm]`) };
};
export default (d) => [
  ['a book, Khizana ended', async () => { await d.open(); console.log(`     asked: ${await d.allow(6e3)}`); await d.place(); await past(d); await act(d, 'mybooks'); await nap(900); await d.tapOn('main [data-act=open]'); await nap(2500); await swipe(d); return back(d, 'come-book', () => d.sim('terminate', '$', APP)); }],
  ['its page alone ended', async () => { await d.place(); await swipe(d); return back(d, 'come-page', page); }],
  ['«كتبي», covers and all', async () => { await act(d, 'mybooks'); await nap(1800); return back(d, 'come-mine', () => d.sim('terminate', '$', APP)); }],
  ['a start like any other', async () => { d.sim('terminate', '$', APP); await nap(1500); const n = await film(d, 'come-anew', async () => d.front()); return n; }],
  ...(d.kind === 'pad' ? [['a book over the whole screen', async () => { await d.tapOn('main [data-act=open]'); await nap(2500); await act(d, 'calm'); await nap(2600); return back(d, 'come-whole', () => d.sim('terminate', '$', APP)); }], ['the bars there again', async () => { await act(d, 'calm'); await nap(700); return 1; }]] : []),
];
