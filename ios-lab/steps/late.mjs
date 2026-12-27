// Pages come back to far down, filmed: do the rows and the covers stand on the glass with the page, or after it? (On iPadOS 16.4 what lies outside the place the
// old page stood at, and is a layer of its own, is painted only once the system has heard of the new place: the home page's rows came 0.1 to 0.2 s late, 2026-12-27.)
// WAYS='{"name":"css", …}' tries each with a rule more.
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { nap } from '../tools/drive.mjs';
import { BOOKS } from './longs.mjs';
import { past, toHome } from './look.mjs';

const P = `const { S, home } = await import('/js/state.js'), { render } = await import('/js/app.js'), { actions } = await import('/js/actions.js'); const nap = (ms) => new Promise((r) => setTimeout(r, ms)); const act = (n, x = {}) => { const b = document.createElement('button'); Object.assign(b.dataset, x); return actions[n](b); };`;
const film = async (d, name, move) => {
  const f = path.join(d.out, `${d.kind}-${name}.mp4`), p = spawn('xcrun', ['simctl', 'io', d.udid, 'recordVideo', '--codec=h264', '--force', f], { stdio: 'ignore' });
  await nap(1500); await move(); await nap(900); p.kill('SIGINT'); await new Promise((r) => { p.on('exit', r); setTimeout(r, 180e3); });
  for (let i = 0; i < 40 && !(fs.existsSync(f) && fs.statSync(f).size); i++) await nap(500);
  const by = fs.readdirSync(d.out).find((x) => x.startsWith(`${path.basename(f)}.sb-`)); if (by && !(fs.existsSync(f) && fs.statSync(f).size)) fs.renameSync(path.join(d.out, by), f);
  const s = f.replace('.mp4', '-small.mp4'); execFileSync('avconvert', ['--preset', 'Preset640x480', '--source', f, '--output', s, '--replace'], { stdio: 'ignore' }); fs.rmSync(f); return fs.statSync(s).size;
};
const WAYS = process.env.WAYS ? JSON.parse(process.env.WAYS) : { asis: '' };
const PLACES = {
  home: `home({ ask: false }); await nap(700); scrollTo(0, 420); await nap(500);`,
  mine: `if (window.kzReal) S.books = window.kzReal; else window.kzReal = S.books; { const real = S.books; ${BOOKS} S.books = [...S.books.slice(0, 160), ...real]; } S.libView = 'covers'; act('mybooks'); await nap(1200); scrollTo(0, 1500); await nap(900);`,
  today: `await act('adiya'); for (let i = 0; i < 40 && !document.querySelector('[data-act="adtoday"]'); i++) await nap(250); await nap(900); scrollTo(0, 9999); await nap(700);`, // (a page that scrolls sideways as a whole, opened from one scrolled down)
  results: `const { searchAll } = await import('/js/results.js'); await searchAll('الحسين'); await nap(2500); scrollTo(0, 1800); await nap(900);`,
  settings: `await act('settings'); await nap(900); scrollTo(0, 900); await nap(700);`,
  // (a book's page is a part that scrolls by itself: its place is told beside the window's)
  book: `const { openBook, gotoPage } = await import('/js/reader.js'); await openBook(S.books.find((x) => !x.scanned).id); await nap(1800); await gotoPage(S.reader.part, 40, true); await nap(1800);`,
  all: `await act('allbooks'); for (let i = 0; i < 60 && document.querySelectorAll('main [data-kv], main [data-row]').length < 20; i++) await nap(250); await nap(700); scrollTo(0, 2400); await nap(1500);`,
};
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); await toHome(d); return d.js('return [innerWidth, innerHeight, document.body.className]'); }],
  ...Object.entries(PLACES).filter(([p]) => !process.env.PLACES || process.env.PLACES.split(' ').includes(p)).flatMap(([p, go]) => Object.entries(WAYS).map(([k, css]) => [`${p}, come back to: ${k}`, async () => {
    const at = await d.js(`${P} document.getElementById('kztry')?.remove(); const s = document.createElement('style'); s.id = 'kztry'; s.textContent = ${JSON.stringify(css)}; document.head.append(s); S.dialog = null; render(); ${go} const at = scrollY || document.querySelector('[data-keep=main]')?.scrollTop || 0; ${p === 'today' ? '' : `await act('sources');`} await nap(1200); return Math.round(at)`);
    // («land…»: what scrolls sideways is no layer of its own for the first moments: html.kzland)
    const f = await film(d, `late-${p}-${k}`, async () => { await d.js(`${k.startsWith('land') ? "document.documentElement.classList.add('kzland'); setTimeout(() => document.documentElement.classList.remove('kzland'), 450);" : ''} document.querySelector('[data-act="${p === 'today' ? 'adtoday' : 'back'}"]').click(); const g = window.kzG = [], t0 = performance.now(); let t = t0; requestAnimationFrame(function f() { const n = performance.now(); if (n - t > 24) g.push([Math.round(t - t0), Math.round(n - t)].join('+')); t = n; if (n - t0 < 1100) requestAnimationFrame(f); }); return 1`); await nap(1300); });
    return `${[at, await d.js(`return Math.round(scrollY || document.querySelector('[data-keep=main]')?.scrollTop || 0)`), f].join(' ')} | long frames ${await d.js('return window.kzG.join(" ")')}`; // (when each began, and its length, ms)
  }])),
  ['as it was', async () => { await d.js(`${P} document.getElementById('kztry')?.remove(); if (window.kzReal) { S.books = window.kzReal; window.kzReal = null; } return 1`); await toHome(d); return 'home'; }],
];
