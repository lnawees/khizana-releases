// The lists that scroll inside a page or a window, opened far down: a book's index at the heading being read (`.tree`, app.js revealToc), the results of a search in it.
// Filmed: do the rows stand in the list's first frame, or after it? Then thrown by a finger: how evenly, and is any of it empty?
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { nap } from '../tools/drive.mjs';
import { follow, past, toHome } from './look.mjs';

const P = `const { S, home } = await import('/js/state.js'), { render } = await import('/js/app.js'), { actions } = await import('/js/actions.js'); const nap = (ms) => new Promise((r) => setTimeout(r, ms)); const act = (n, x = {}) => { const b = document.createElement('button'); Object.assign(b.dataset, x); return actions[n](b); };`;
const film = async (d, name, move) => {
  const f = path.join(d.out, `${d.kind}-${name}.mp4`), p = spawn('xcrun', ['simctl', 'io', d.udid, 'recordVideo', '--codec=h264', '--force', f], { stdio: 'ignore' });
  await nap(1500); const said = await move(); await nap(900); p.kill('SIGINT'); await new Promise((r) => { p.on('exit', r); setTimeout(r, 180e3); });
  for (let i = 0; i < 40 && !(fs.existsSync(f) && fs.statSync(f).size); i++) await nap(500);
  const by = fs.readdirSync(d.out).find((x) => x.startsWith(`${path.basename(f)}.sb-`)); if (by && !(fs.existsSync(f) && fs.statSync(f).size)) fs.renameSync(path.join(d.out, by), f);
  const s = f.replace('.mp4', '-small.mp4'); execFileSync('avconvert', ['--preset', 'Preset640x480', '--source', f, '--output', s, '--replace'], { stdio: 'ignore' }); fs.rmSync(f); return [said, fs.statSync(s).size];
};
const TREE = `const t = document.querySelector('.tree'), c = t?.querySelector('[aria-current="page"]'), a = c?.getBoundingClientRect(), b = t?.getBoundingClientRect(); return t && { rows: t.children.length, vols: t.querySelectorAll('.tpart').length, at: Math.round(t.scrollTop), of: t.scrollHeight, high: Math.round(b.height), cur: a && Math.round(a.top - b.top) }`;
// (the frames of ours while the list comes: when each long one began, and its length)
const WATCH = `const g = window.kzG = [], t0 = performance.now(); let t = t0; requestAnimationFrame(function f() { const n = performance.now(); if (n - t > 24) g.push([Math.round(t - t0), Math.round(n - t)].join('+')); t = n; if (n - t0 < 1300) requestAnimationFrame(f); });`;
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); await toHome(d); return d.js(`${P} return [innerWidth, innerHeight, document.body.className, S.books.map((b) => [b.id, b.parts, b.pages].join(':')).join(' ')]`); }],
  ['a book of many headings, far in it', async () => d.js(`${P} const { openBook } = await import('/js/reader.js'); let best = null;
    for (const b of S.books.filter((x) => !x.scanned)) { await openBook(b.id); for (let i = 0; i < 40 && S.reader?.detail?.summary?.id !== b.id; i++) await nap(150); const n = S.reader?.detail?.toc?.length || 0; if (!best || n > best[1]) best = [b.id, n, b.title]; }
    await openBook(best[0]); await nap(1500); const T = S.reader.detail.toc, h = T[Math.round(T.length * 0.7)]; await openBook(best[0], h.part, h.page); await nap(1800); window.kzB = best; return [best, h.part, h.page, T.length]`)],
  ['its index opened', async () => {
    const ph = await d.js('return document.body.classList.contains("phone")');
    if (!ph) await d.js(`${P} if (!S.sideHidden) { act('sidetoggle'); await nap(900); } return 1`);
    const f = await film(d, 'inner-index', async () => { await d.js(`${P} ${WATCH} act('${ph ? 'sidedrawer' : 'sidetoggle'}'); return 1`); await nap(1500); return d.js(TREE); });
    return [...f, await d.js('return window.kzG.join(" ")')]; }],
  ['the index thrown by a finger', async () => {
    const r = await d.js(`const b = document.querySelector('.tree').getBoundingClientRect(); return [b.left + b.width / 2, b.top, b.height]`), x = r[0], out = [];
    const f = await film(d, 'inner-throw', async () => { for (const [a, b] of [[0.8, 0.15], [0.8, 0.15], [0.2, 0.85], [0.2, 0.85], [0.2, 0.85]]) out.push(await follow(d, () => d.draw([[x, r[1] + r[2] * a], [x, r[1] + r[2] * b, 90]]), { css: '.tree', rest: 1100 })); return 1; });
    return [f[1], ...out.map((o) => `${o.from}>${o.to} worst ${o.worst} late ${o.late}/${o.frames} back ${o.back}`)]; }],
  ['closed, the book opened from the home page', async () => {
    await d.js(`${P} if (S.sideOpen) act('sidedrawer'); await nap(700); await act('home'); await nap(1200); scrollTo(0, 300); await nap(500); return 1`);
    const f = await film(d, 'inner-open', async () => { await d.js(`${P} ${WATCH} const { openBook } = await import('/js/reader.js'); openBook(window.kzB[0]); return 1`); await nap(1700); return d.js(TREE); });
    return [...f, await d.js('return window.kzG.join(" ")')]; }],
  ['a search in it: the result in the middle of its list', async () => {
    await d.js(`${P} const { searchInBook } = await import('/js/reader.js'); S.reader.scope = 'book'; await searchInBook('قال'); await nap(2500); if (S.sideOpen) { act('sidedrawer'); await nap(700); } return 1`);
    const f = await film(d, 'inner-hits', async () => { await d.js(`${P} ${WATCH} S.reader.tab = 'index'; if (document.body.classList.contains('phone')) act('sidedrawer'); else render(); setTimeout(() => act('tab', { v: 'results' }), 700); return 1`); await nap(2200); return d.js(`const l = document.querySelector('.hits'), c = l?.querySelector('[aria-current="true"]'); return l && { rows: l.children.length, at: Math.round(l.scrollTop), of: l.scrollHeight, cur: c && Math.round(c.getBoundingClientRect().top - l.getBoundingClientRect().top) }`); });
    return [...f, await d.js('return window.kzG.join(" ")')]; }],
  ['home', async () => { await d.js(`${P} if (S.sideOpen) { act('sidedrawer'); await nap(800); } return 1`); return toHome(d); }],
];
