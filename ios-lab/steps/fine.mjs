// KLIB-21: a PDF made of letters, made bigger by a double tap and by two fingers, and scrolled about: how soon after the pages rest it is as
// sharp as the screen, whether a page ever goes white, and what the page's frames cost meanwhile. Pictures and a film, looked at outside.
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

/** Pages of lines of letters. */
export function letters(pages = 6) {
  const objs = [null, null, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>'], kids = [];
  for (let p = 1; p <= pages; p++) {
    const s = `BT /F1 13 Tf 18 TL 40 550 Td ${Array.from({ length: 28 }, (_, i) => `(Page ${p}, line ${i + 1}: every letter of it as sharp as the screen.) Tj T*`).join(' ')} ET`;
    objs.push(`<< /Length ${s.length} >>\nstream\n${s}\nendstream`); objs.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 420 595] /Resources << /Font << /F1 3 0 R >> >> /Contents ${objs.length} 0 R >>`); kids.push(objs.length);
  }
  objs[0] = '<< /Type /Catalog /Pages 2 0 R >>'; objs[1] = `<< /Type /Pages /Count ${kids.length} /Kids [${kids.map((k) => `${k} 0 R`).join(' ')}] >>`;
  let out = '%PDF-1.4\n'; const at = [];
  objs.forEach((o, i) => { at.push(out.length); out += `${i + 1} 0 obj\n${o}\nendobj\n`; });
  return Buffer.from(`${out}xref\n0 ${objs.length + 1}\n0000000000 65535 f \n${at.map((a) => `${String(a).padStart(10, '0')} 00000 n \n`).join('')}trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${out.length}\n%%EOF\n`, 'latin1');
}
const LOOKS = `const k = devicePixelRatio; return [...document.querySelectorAll('.pdfpages .pg')].map((e) => { const r = e.getBoundingClientRect(); if (r.bottom < 60 || r.top > innerHeight) return null; const pic = e.querySelector('img, canvas:not(.fine)'), f = e.querySelector('canvas.fine'), q = f?.getBoundingClientRect(); return { n: e.querySelector('.pgn').textContent, w: Math.round(r.width), top: Math.round(r.top), pic: pic && pic.tagName + ' ' + (pic.naturalWidth || pic.width), fine: f && [f.width, f.height, +(f.width / q.width / k).toFixed(3), Math.round(q.left), Math.round(q.top), Math.round(q.right), Math.round(q.bottom)] }; }).filter(Boolean)`;
// frame by frame: how wide a page is and where the pages stand (they move), a page shown that has nothing to show (white), and whether all in view is sharp
const WATCH = `const W = window.__w = { on: true, a: [] }; const t0 = performance.now(); const s = () => { const b = document.querySelector('.pdfbody'); if (b) { const v = b.getBoundingClientRect(); let white = 0, all = 1; for (const e of document.querySelectorAll('.pdfpages .pg')) { const r = e.getBoundingClientRect(); if (r.bottom < v.top + 9 || r.top > v.bottom - 9) continue; const pics = [...e.querySelectorAll('img, canvas:not(.fine)')]; if (e.classList.contains('on') && !pics.some((x) => x.tagName === 'IMG' ? x.complete && x.naturalWidth : x.width)) white++; const q = e.querySelector('canvas.fine')?.getBoundingClientRect(); if (!q || q.top > Math.max(v.top, r.top) + 1.5 || q.bottom < Math.min(v.bottom, r.bottom) - 1.5 || q.left > Math.max(v.left, r.left) + 1.5 || q.right < Math.min(v.right, r.right) - 1.5) all = 0; }
  const p = document.querySelector('.pdfpages .pg')?.getBoundingClientRect(); W.a.push([Math.round(performance.now() - t0), p ? Math.round(p.top * 10) + ':' + Math.round(p.width) : '', white, all]); } if (W.on) requestAnimationFrame(s); }; s(); return 1;`;
const told = (a) => { let rest = 0; for (let i = 1; i < a.length; i++) if (a[i][1] !== a[i - 1][1]) rest = i; const sharp = a.findIndex((x, i) => i >= rest && x[3]), gaps = a.slice(1).map((x, i) => x[0] - a[i][0]), after = gaps.slice(rest); return { frames: a.length, 'rests at': a[rest]?.[0], 'sharp after': sharp < 0 ? 'never' : a[sharp][0] - a[rest][0], white: a.filter((x) => x[2]).length, 'longest while it moves': Math.max(0, ...gaps.slice(0, rest)), 'and after': Math.max(0, ...after) }; };
const seen = async (d, move, rest = 1600) => { await d.js(WATCH); await move(); await nap(rest); return told(await d.js('__w.on = false; return __w.a')); };

export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); return d.js('return [innerWidth, innerHeight, devicePixelRatio]'); }],
  ['its PDF opened', async () => {
    fs.writeFileSync('/tmp/letters.pdf', letters());
    const book = { title: 'كتاب صفحاته حروف', authors: ['مؤلف'], editors: [], category: 'العقائد', also: [], publisher: null, year: null, edition: null, remarks: null, cover: null };
    const id = await d.js(`const { api } = await import('/js/api.js'); const s = await api('add_book', { book: ${JSON.stringify(book)}, paths: ['/tmp/letters.pdf'], keep_pdf: true }); return s.book ?? s.id`);
    const w = await seen(d, () => d.js(`const { S } = await import('/js/state.js'); S.dialog = null; const pdf = await import('/js/pdfview.js'); pdf.close(); const { openBook } = await import('/js/reader.js'); await openBook(${id}, 0, 1, null, { fresh: true }); pdf.open(S.reader); return 1`), 3000);
    await d.shot('fine-open'); return [id, w, await d.js(LOOKS)];
  }],
  ['a double tap', async () => { const [w, h] = await d.js('return [innerWidth, innerHeight]'); const r = await seen(d, () => d.double(w * 0.6, h * 0.3)); await d.shot('fine-double'); return [r, await d.js(LOOKS)]; }],
  ['moved about', async () => { const [w, h] = await d.js('return [innerWidth, innerHeight]'); const r = await seen(d, () => d.draw([[w * 0.5, h * 0.7], [w * 0.62, h * 0.35, 260]]), 2200); await d.shot('fine-moved'); return [r, await d.js(LOOKS)]; }],
  ['thrown', async () => { const [w, h] = await d.js('return [innerWidth, innerHeight]'); const r = await seen(d, () => d.draw([[w * 0.5, h * 0.8], [w * 0.5, h * 0.25, 90]]), 3200); await d.shot('fine-thrown'); return [r, await d.js(LOOKS)]; }],
  ['bigger still by two fingers', async () => { const [w, h] = await d.js('return [innerWidth, innerHeight]'); const r = await seen(d, () => d.pinch(w / 2, h / 2, 60, 130, 500)); await d.shot('fine-pinched'); return [r, await d.js(LOOKS)]; }],
  ['a double tap back', async () => { const [w, h] = await d.js('return [innerWidth, innerHeight]'); const r = await seen(d, () => d.double(w * 0.6, h * 0.3)); return [r, await d.js(LOOKS)]; }],
  ['filmed: a double tap, a throw, a double tap back', async () => {
    const [w, h] = await d.js('return [innerWidth, innerHeight]');
    const f = path.join(d.out, `${d.kind}-fine.mp4`), p = spawn('xcrun', ['simctl', 'io', d.udid, 'recordVideo', '--codec=h264', '--force', f], { stdio: 'ignore' });
    await nap(1500);
    const r = await seen(d, async () => { await d.double(w * 0.6, h * 0.3); await nap(1500); await d.draw([[w * 0.5, h * 0.8], [w * 0.5, h * 0.3, 90]]); await nap(2600); await d.double(w * 0.6, h * 0.3); }, 1500);
    p.kill('SIGINT'); await new Promise((ok) => { p.on('exit', ok); setTimeout(ok, 90e3); });
    execFileSync('avconvert', ['--preset', 'Preset960x540', '--source', f, '--output', f.replace('.mp4', '-small.mp4'), '--replace'], { stdio: 'ignore' }); fs.rmSync(f);
    return r;
  }],
];
