// A book opened at a word found in it (is the word in its place from the first frame the page is seen in, or does the page stand at its head and then jump?), a book
// opened at its title (is the lower part of an upright iPad's or an iPhone's screen empty till the pages after it come?), and the tools' covers, which are made
// anew for the very dots of the screen a moment after they are first seen (khizana KID-15): is there an empty moment as one takes the other's place? Filmed.
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { nap } from '../tools/drive.mjs';
import { past, toHome } from './look.mjs';

const P = `const { S, home } = await import('/js/state.js'), { render } = await import('/js/app.js'), { actions } = await import('/js/actions.js'), { api } = await import('/js/api.js'), { openBook, newSearch, showHit } = await import('/js/reader.js'); const nap = (ms) => new Promise((r) => setTimeout(r, ms)); const act = (n, x = {}) => { const b = document.createElement('button'); Object.assign(b.dataset, x); return actions[n](b); };`;
const film = async (d, name, move) => {
  const f = path.join(d.out, `${d.kind}-${name}.mp4`), p = spawn('xcrun', ['simctl', 'io', d.udid, 'recordVideo', '--codec=h264', '--force', f], { stdio: 'ignore' });
  await nap(1500); await move(); await nap(900); p.kill('SIGINT'); await new Promise((r) => { p.on('exit', r); setTimeout(r, 180e3); });
  for (let i = 0; i < 40 && !(fs.existsSync(f) && fs.statSync(f).size); i++) await nap(500);
  const by = fs.readdirSync(d.out).find((x) => x.startsWith(`${path.basename(f)}.sb-`)); if (by && !(fs.existsSync(f) && fs.statSync(f).size)) fs.renameSync(path.join(d.out, by), f);
  const s = f.replace('.mp4', '-small.mp4'); execFileSync('avconvert', ['--preset', 'Preset640x480', '--source', f, '--output', s, '--replace'], { stdio: 'ignore' }); fs.rmSync(f); return fs.statSync(s).size;
};
// what stands on the screen, frame by frame, till a second and a half after
const SEE = `const g = window.kzG = [], t0 = performance.now(); let was = ''; requestAnimationFrame(function f() { const t = performance.now() - t0, a = [...document.querySelectorAll('.flow article')], foot = Math.min(innerHeight, document.querySelector('.pager, .pbar')?.getBoundingClientRect().top || innerHeight), end = a.length ? Math.max(...a.map((e) => e.getBoundingClientRect().bottom)) : 0, m = document.querySelector('#firsthit'), c = [...document.querySelectorAll('.tcover.tpic')], sh = c.filter((e) => e.style.backgroundImage.includes('blob:')).length;
  const s = S.view === 'reader' ? a.length + ' pages, ' + Math.max(0, Math.round(foot - end)) + ' px empty' + (m ? ', word at ' + (Math.round(m.getBoundingClientRect().top * 10) / 10) : '') : S.view + (c.length ? ', ' + c.length + ' covers, ' + sh + ' made anew' : ''); if (s !== was) { g.push(Math.round(t) + ': ' + s); was = s; } if (t < 1500) requestAnimationFrame(f); });`;
const go = (d, name, before, jump) => [name, async () => {
  const from = await d.js(`${P} S.dialog = null; home({ ask: false }); await nap(700); ${before}`);
  const f = await film(d, `found-${name.split(' ')[0]}`, async () => { await d.js(`${P} ${SEE} ${jump} return 1`); await nap(1700); });
  return [from, f, await d.js('return window.kzG.join(" | ")')];
}];
const WORD = (n) => `const book = [...S.books].sort((a, b) => (b.pages || 0) - (a.pages || 0))[${n}] || S.books[0], d = await api('book', { id: book.id }); let hit = null; for (let i = 6; i < 60 && i < d.parts[0].pages && !hit; i++) { const g = await api('page', { book: book.id, part: 0, idx: i, q: '', wide: false, variants: [], peek: true }); if (g.text.length < 500) continue; const w = g.text.slice(-200, -30).split(/\\s+/).find((x) => /^[\\u0621-\\u064a]{5,}$/.test(x) && g.text.split(x).length === 2); if (w) hit = { i, w }; } if (!hit) return 'no word'; window.kzHit = { id: book.id, ...hit }; return [book.title, hit.i, hit.w];`;
const OPEN = `const h = window.kzHit; if (h) openBook(h.id, 0, h.i, newSearch({ q: h.w, res: { exact: [{ book: h.id, part: 0, page: h.i, title: 'كتاب', author: '', snippet: [{ t: h.w, hit: true }], label: String(h.i + 1), path: [] }] }, tiers: ['exact'], args: null, at: ['exact', 0], fromGlobal: true, variants: [] })).then(() => showHit());`;
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); await toHome(d); return d.js('return [innerWidth, innerHeight, document.body.className]'); }],
  go(d, 'word: found far down its page', WORD(0), OPEN),
  go(d, 'word2: in another book', WORD(1), OPEN),
  go(d, 'title: a book opened at its beginning', `const b = [...S.books].sort((a, b) => (b.pages || 0) - (a.pages || 0))[0]; window.kzB = b.id; return b.title`, `openBook(window.kzB, 0, 0);`),
  ['Khizana started anew', async () => { await d.js('setTimeout(() => location.reload(), 50); return 1'); await nap(6000); await past(d); return d.js('return document.querySelectorAll(".tcover.tpic").length'); }],
  ['the tools\' covers, the first time after a start', async () => {
    const f = await film(d, 'found-tools', async () => { await d.js(`${P} ${SEE} act('soon', { v: 'tools' }); return 1`); await nap(1900); });
    return [f, await d.js('return window.kzG.join(" | ")')];
  }],
  ['and from the home page again', async () => {
    await d.js(`${P} home({ ask: false }); return 1`); await nap(900);
    const f = await film(d, 'found-tools2', async () => { await d.js(`${P} ${SEE} act('soon', { v: 'tools' }); return 1`); await nap(1900); });
    return [f, await d.js('return window.kzG.join(" | ")')];
  }],
  ['home', () => toHome(d)],
];
