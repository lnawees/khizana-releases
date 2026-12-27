// What the two processes of a page do while a PDF made bigger is thrown, and while a double tap makes it bigger: `sample` of both, all threads.
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
import { letters } from './fine.mjs';

const procs = () => execFileSync('ps', ['-axo', 'pid=,comm='], { encoding: 'utf8' }).split('\n').map((l) => l.trim().match(/^(\d+) .*(?:com\.apple\.WebKit\.(WebContent|GPU)|\/(Khizana|backboardd|SimRenderServer|SimMetalHost|MTLSimDriverHost)$)/)).filter(Boolean).map((m) => [m[1], m[2] || m[3]]);
/** `sample` of every one of them while `move` goes on. */
const sampled = async (d, name, secs, move) => {
  const l = procs(), s = l.map(([p, k]) => spawn('sample', [p, String(secs), '1', '-mayDie', '-file', `/tmp/ps-${name}-${k}-${p}.txt`], { stdio: ['ignore', 'ignore', 'ignore'] }));
  await nap(1200); const r = await move();
  await Promise.all(s.map((p) => new Promise((ok) => { if (p.exitCode != null) ok(); p.on('exit', ok); setTimeout(ok, 50e3); })));
  const kept = [];
  for (const [p, k] of l) { const f = `/tmp/ps-${name}-${k}-${p}.txt`; if (!fs.existsSync(f)) continue; const t = fs.readFileSync(f, 'utf8').split('\nBinary Images:')[0]; if (/tauri|Khizana|WebContent|GPU|backboardd|Sim/.test(t)) { fs.writeFileSync(path.join(d.out, `ps-${name}-${k}-${p}.txt`), t.slice(0, 1800e3)); kept.push([k, p, t.length]); } }
  return [r, kept];
};
const START = `const F = window.__f = { on: true, a: [] }; const s = () => { const p = document.querySelector('.pdfpages .pg')?.getBoundingClientRect(); F.a.push([Math.round(performance.now()), p ? Math.round(p.width) : 0, Math.round(document.querySelector('.pdfbody').scrollTop)]); if (F.on) requestAnimationFrame(s); }; s(); return 1;`;
const STOP = `__f.on = false; const a = __f.a, g = a.slice(1).map((x, i) => x[0] - a[i][0]); return { frames: a.length, over34: g.filter((x) => x > 34).length, over100: g.filter((x) => x > 100).length, longest: Math.max(...g), from: a[0][2], to: a.at(-1)[2], wide: a.at(-1)[1] };`;
const tap = `document.querySelector('.pdfpages').dispatchEvent(new MouseEvent('dblclick', { bubbles: true, clientX: innerWidth * 0.6, clientY: innerHeight * 0.35 })); return 1`;
const taps = async (d, n) => { const w = []; for (let i = 0; i < n; i++) { await d.js(tap); await nap(750); w.push(await d.js(`return Math.round(document.querySelector('.pdfpages .pg').getBoundingClientRect().width)`)); } return w; };
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); return d.js('return [innerWidth, innerHeight, devicePixelRatio]'); }],
  ['a PDF of a hundred pages', async () => {
    fs.writeFileSync('/tmp/letters100.pdf', letters(100));
    const book = { title: 'كتاب من مئة صفحة', authors: ['مؤلف'], editors: [], category: 'العقائد', also: [], publisher: null, year: null, edition: null, remarks: null, cover: null };
    const id = await d.js(`const { api } = await import('/js/api.js'); const s = await api('add_book', { book: ${JSON.stringify(book)}, paths: ['/tmp/letters100.pdf'], keep_pdf: true }); return s.book ?? s.id`);
    await d.js(`const { S } = await import('/js/state.js'); S.dialog = null; const pdf = await import('/js/pdfview.js'); pdf.close(); const { openBook } = await import('/js/reader.js'); await openBook(${id}, 0, 2, null, { fresh: true }); pdf.open(S.reader); return 1`); await nap(3000); return id;
  }],
  ...(process.env.BACK ? [['double taps back, one after another', () => sampled(d, 'back', 9, async () => { await d.js(START); const w = await taps(d, 10); return [w, await d.js(STOP)]; })]] : []),
  ...(process.env.BACK ? [] : [['a double tap, made by the page', () => sampled(d, 'tap', 4, async () => { await d.js(START); await d.js(tap); await nap(1800); return d.js(STOP); })]]),
  ...(process.env.BACK ? [] : [['thrown', () => sampled(d, 'throw', 6, async () => { await d.js(START); const [w, h] = await d.js('return [innerWidth, innerHeight]'); for (let i = 0; i < 3; i++) { await d.draw([[w / 2, h * 0.8], [w / 2 + 5, h * 0.2, 70]]); await nap(700); } return d.js(STOP); })]]),
];
