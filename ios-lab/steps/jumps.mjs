// Places of a long page gone to at once from another far away: a prayer's passage, a section of the settings, another page of the متن. Filmed: do the bars that hold
// themselves in sight stand there with the page, or after it? (iOS 16 to 26 paint them once the system has heard where the page stands, khizana ios.js `lands`)
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { nap } from '../tools/drive.mjs';
import { past, toHome } from './look.mjs';

const P = `const { S, home } = await import('/js/state.js'), { render } = await import('/js/app.js'), { actions } = await import('/js/actions.js'); const nap = (ms) => new Promise((r) => setTimeout(r, ms)); const act = (n, x = {}) => { const b = document.createElement('button'); Object.assign(b.dataset, x); return actions[n](b); };`;
const film = async (d, name, move) => {
  const f = path.join(d.out, `${d.kind}-${name}.mp4`), p = spawn('xcrun', ['simctl', 'io', d.udid, 'recordVideo', '--codec=h264', '--force', f], { stdio: 'ignore' });
  await nap(1500); await move(); await nap(900); p.kill('SIGINT'); await new Promise((r) => { p.on('exit', r); setTimeout(r, 180e3); });
  for (let i = 0; i < 40 && !(fs.existsSync(f) && fs.statSync(f).size); i++) await nap(500);
  const by = fs.readdirSync(d.out).find((x) => x.startsWith(`${path.basename(f)}.sb-`)); if (by && !(fs.existsSync(f) && fs.statSync(f).size)) fs.renameSync(path.join(d.out, by), f);
  const s = f.replace('.mp4', '-small.mp4'); execFileSync('avconvert', ['--preset', 'Preset640x480', '--source', f, '--output', s, '--replace'], { stdio: 'ignore' }); fs.rmSync(f); return fs.statSync(s).size;
};
const go = (d, name, before, jump) => [name, async () => {
  const from = await d.js(`${P} S.dialog = null; ${before} return Math.round(scrollY)`);
  const f = await film(d, `jump-${name.split(' ')[0]}`, async () => { await d.js(`${P} const g = window.kzG = [], t0 = performance.now(); let y = scrollY; requestAnimationFrame(function f() { if (scrollY !== y) { g.push([Math.round(performance.now() - t0), Math.round(scrollY), document.documentElement.classList.contains('landing') ? 'held' : '']); y = scrollY; } if (performance.now() - t0 < 1500) requestAnimationFrame(f); }); ${jump} return 1`); await nap(1700); });
  return [from, 'to', await d.js('return Math.round(scrollY)'), f, await d.js('return window.kzG.map((x) => x.join(" ")).join(" | ")')];
}];
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); await toHome(d); return d.js('return [innerWidth, innerHeight, document.body.className]'); }],
  go(d, 'prayer: a passage in the middle', `const m = await import('/js/adiya.js'); m.openAdiyaText('m162.3'); for (let i = 0; i < 40 && document.querySelectorAll('.adp').length < 60; i++) await nap(250); await nap(1500); scrollTo(0, 0); await nap(600); window.kzN = Math.round(document.querySelectorAll('.adp').length * 0.6);`, `const m = await import('/js/adiya.js'); document.querySelectorAll('.adp')[window.kzN].id = 'kzhere'; m.bring('#kzhere');`),
  go(d, 'settings: a section far down', `home({ ask: false }); await nap(900); scrollTo(0, 0); await nap(400);`, `const m = await import('/js/settings.js'); m.openSettings('bib');`),
  go(d, 'matn: another page from far down one', `await act('shuruh', { v: 'kifaya' }); await nap(3500); const b = (s) => document.querySelector(s); if (b('[data-act=shruse]')) { b('[data-act=shruse]').click(); await nap(4000); } if (b('[data-act=shrpickgo]')) { b('[data-act=shrpickgo]').click(); await nap(5000); } b('[data-act=shrtoc]')?.click(); for (let i = 0; i < 60 && !b('.shr-pg.print'); i++) await nap(300); await nap(1500); scrollTo(0, 1500); await nap(900);`, `const s = document.querySelector('select[data-in=shrhead]'); if (s?.options) { s.value = s.options[Math.min(s.options.length - 1, 12)].value; s.dispatchEvent(new Event('change', { bubbles: true })); } else act('shrhead', { v: '9' });`),
  ['home', () => toHome(d)],
];
