// the owner, 2026-12-27, of an iPad: the Quran and the tool of its readings open empty and fill a moment later, and «رجوع» from them does not fly to the count of windows, as a book
// does (khizana WIN-21). Each opened and left, filmed, with what the page itself saw: its height frame by frame, the flight's own word of how it ended, and (`FILLS`)
// how long the page stood without its words.
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { nap } from '../tools/drive.mjs';
import { past, toHome } from './look.mjs';

const P = `const { S, home } = await import('/js/state.js'), { render } = await import('/js/app.js'), { actions } = await import('/js/actions.js'), { api } = await import('/js/api.js'), { openBook } = await import('/js/reader.js'); const nap = (ms) => new Promise((r) => setTimeout(r, ms)); const act = (n, x = {}) => { const b = document.createElement('button'); Object.assign(b.dataset, x); return actions[n](b); };`;
export const film = async (d, name, move) => {
  const f = path.join(d.out, `${d.kind}-${name}.mp4`), p = spawn('xcrun', ['simctl', 'io', d.udid, 'recordVideo', '--codec=h264', '--force', f], { stdio: 'ignore' });
  await nap(1500); await move(); await nap(900); p.kill('SIGINT'); await new Promise((r) => { p.on('exit', r); setTimeout(r, 180e3); });
  for (let i = 0; i < 40 && !(fs.existsSync(f) && fs.statSync(f).size); i++) await nap(500);
  const by = fs.readdirSync(d.out).find((x) => x.startsWith(`${path.basename(f)}.sb-`)); if (by && !(fs.existsSync(f) && fs.statSync(f).size)) fs.renameSync(path.join(d.out, by), f);
  const s = f.replace('.mp4', '-small.mp4'); execFileSync('avconvert', ['--preset', 'Preset640x480', '--source', f, '--output', s, '--replace'], { stdio: 'ignore' }); fs.rmSync(f); return fs.statSync(s).size;
};
// the page frame by frame: its height, what is on it (shapes that stand for words, a mushaf's page without its words), and a page that flies
export const SEE = `const g = window.kzG = [], t0 = performance.now(); let was = '';
  if (!window.kzVT && document.startViewTransition) { window.kzVT = document.startViewTransition.bind(document); document.startViewTransition = (f) => { const v = window.kzVT(f), at = performance.now(), say = (w) => (e) => window.kzG.push(Math.round(performance.now() - at) + ' ms into the flight: ' + w + (e?.message ? ' (' + e.message + ')' : '')); v.ready.then(say('it flies'), say('LET GO')); v.finished.then(say('over'), say('over, badly')); return v; }; }
  requestAnimationFrame(function f() { const t = performance.now() - t0, { S } = window.kzS, c = document.querySelector('.mushaf .mcanvas'), sk = document.querySelectorAll('main .sk, main .skel, .mushaf .sk, .skel .sk').length;
  const s = innerHeight + ' ' + S.view + (S.reader?.qt ? ' qt' : '') + (S.view === 'shuruh' ? ' ' + S.shr?.mode : '') + (c ? (c.width > 300 ? ', drawn' : ', NOT DRAWN') : '') + (sk ? ', ' + sk + ' SHAPES' : '') + (document.querySelector('.leaving') ? ', a page flies' : '') + ', count ' + (document.querySelector('.ab-wins')?.textContent.trim() || '-');
  if (s !== was) { g.push(Math.round(t) + ': ' + s); was = s; } if (t < 2600) requestAnimationFrame(f); }); window.kzS = await import('/js/state.js');`;
const PLACES = {
  book: [`S.scroll = true; S.fitPage = false; const b = [...S.books].filter((x) => x.title !== 'القرآن الكريم').sort((a, b) => (b.pages || 0) - (a.pages || 0))[0]; window.kzOpen = () => openBook(b.id, 0, 7); return b.title`, 'window.kzOpen();'],
  whole: [`S.scroll = false; S.fitPage = true; const b = [...S.books].filter((x) => x.title !== 'القرآن الكريم').sort((a, b) => (b.pages || 0) - (a.pages || 0))[0]; window.kzOpen = () => openBook(b.id, 0, 7); return b.title`, 'window.kzOpen();'],
  quran: [`const q = await api('net_online_open', { book: '3442', part: 0 }); window.kzOpen = () => openBook(q.id, 0, 20 + Math.floor(Math.random() * 500)); return q.id`, 'window.kzOpen();'],
  quranagain: [`const q = await api('net_online_open', { book: '3442', part: 0 }); window.kzOpen = () => openBook(q.id, 0, 30); return q.id`, 'window.kzOpen();'],
  qtool: [`localStorage.setItem('khizana.qtSeen', 'true'); return 1`, `act('qtool');`],
  qtopen: [`localStorage.setItem('khizana.qtSeen', 'true'); act('qtool'); await nap(900); return S.view`, `act('qtresume');`],
  kifaya: [`return 1`, `act('shuruh', { v: '194' });`],
  read: [`act('shuruh', { v: '194' }); await nap(2500); for (const m of ['use', 'pick']) if (S.shr.mode === m) { (m === 'use' ? document.querySelector('.shr-use button') : document.querySelector('[data-act=shrpickgo]'))?.click(); await nap(1500); } return S.shr.mode + ' ' + [...document.querySelectorAll('main [data-act]')].map((e) => e.dataset.act).slice(0, 8).join(' ')`, `act('shrresume');`],
};
const want = (process.env.PLACES || Object.keys(PLACES).join(' ')).split(/[\s,]+/).filter(Boolean);
const one = (d, name) => [name, async () => {
  const [ready, open] = PLACES[name];
  const from = await d.js(`${P} S.dialog = null; S.calm = false; home({ ask: false }); await nap(900); ${ready}`);
  const f1 = await film(d, `leaves-${name}-in`, async () => { await d.js(`${SEE} ${P} setTimeout(() => { ${open} }, 60); return 1`); await nap(2700); });
  const into = await d.js('return window.kzG.join(" | ")');
  const f2 = await film(d, `leaves-${name}-out`, async () => { await d.js(`${SEE} ${P} setTimeout(() => act('back'), 60); return 1`); await nap(2700); });
  const out = await d.js('return window.kzG.join(" | ")');
  return [from, `${f1} ${f2}`, `IN ${into}`, `OUT ${out}`];
}];
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); await toHome(d); return d.js('return [innerWidth, innerHeight, document.body.className]'); }],
  ...want.map((n) => one(d, n)),
  ['home', async () => { await d.js(`${P} S.scroll = true; S.fitPage = false; home({ ask: false }); return 1`); await toHome(d); return 1; }],
];
