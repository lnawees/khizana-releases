// A PDF of letters shown smaller than its pages' pictures are: does WebKit read a JPEG at half its size for it, and blur it? The same place of the
// screen as it is, and with the picture made to its size on a canvas first, cut out of the screen dot for dot.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
import { letters } from './fine.mjs';

const cut = (d, name, [x, y]) => {
  const f = `/tmp/cut-${name}.png`, o = path.join(d.out, `cut-${name}.png`);
  execFileSync('xcrun', ['simctl', 'io', d.udid, 'screenshot', '--type=png', f], { stdio: 'ignore' });
  execFileSync('sips', ['-c', '260', '760', '--cropOffset', String(Math.round(y)), String(Math.round(x)), f, '--out', o], { stdio: 'ignore' });
};
const AT = `const k = devicePixelRatio, b = document.querySelector('.pdfbody').getBoundingClientRect(), e = [...document.querySelectorAll('.pdfpages .pg')].find((x) => { const r = x.getBoundingClientRect(); return r.top < b.top + b.height * 0.5 && r.bottom > b.top + b.height * 0.5; }), r = e.getBoundingClientRect(), i = e.querySelector('img');
  return { n: e.querySelector('.pgn').textContent, w: Math.round(r.width * 10) / 10, dots: Math.round(r.width * k), pic: i ? [i.naturalWidth, i.naturalHeight] : e.querySelector('canvas') ? 'canvas' : null, at: [Math.max(0, r.left + r.width * 0.09) * k, (r.top + r.height * 0.42) * k] };`;
const WHEEL = (dy, n) => `const b = document.querySelector('.pdfbody'), r = b.getBoundingClientRect(); for (let i = 0; i < ${n}; i++) b.dispatchEvent(new WheelEvent('wheel', { deltaY: ${dy}, ctrlKey: true, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, bubbles: true, cancelable: true })); return 1`;
const RIGHT = `const b = document.querySelector('.pdfbody').getBoundingClientRect(), e = [...document.querySelectorAll('.pdfpages .pg')].find((x) => { const r = x.getBoundingClientRect(); return r.top < b.top + b.height * 0.5 && r.bottom > b.top + b.height * 0.5; }), i = e.querySelector('img'), r = e.getBoundingClientRect(); if (!i) return null;
  const c = document.createElement('canvas'); c.width = Math.round(r.width * devicePixelRatio); c.height = Math.round(r.height * devicePixelRatio); const src = document.createElement('canvas'); src.width = i.naturalWidth; src.height = i.naturalHeight; src.getContext('2d').drawImage(i, 0, 0);
  const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(src, 0, 0, c.width, c.height); c.id = 'lab-right'; c.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;z-index:5'; e.append(c); return [c.width, c.height]`;
export default (d) => [
  ['Khizana', async () => { await d.open(); if (process.env.WIDE) { await d.turn('LANDSCAPE'); await nap(1800); } await d.place(); await past(d); return d.js('return [innerWidth, innerHeight, devicePixelRatio]'); }],
  ['a PDF of letters', async () => {
    fs.writeFileSync('/tmp/letters12.pdf', letters(12));
    const book = { title: 'كتاب من اثنتي عشرة صفحة', authors: ['مؤلف'], editors: [], category: 'العقائد', also: [], publisher: null, year: null, edition: null, remarks: null, cover: null };
    const id = await d.js(`const { api } = await import('/js/api.js'); const s = await api('add_book', { book: ${JSON.stringify(book)}, paths: ['/tmp/letters12.pdf'], keep_pdf: true }); return s.book ?? s.id`);
    await d.js(`const { S } = await import('/js/state.js'); S.dialog = null; const pdf = await import('/js/pdfview.js'); pdf.close(); const { openBook } = await import('/js/reader.js'); await openBook(${id}, 0, 2, null, { fresh: true }); pdf.open(S.reader); return 1`); await nap(2500); if (process.env.WIDE) { await d.js(`document.querySelector('.pdfbar [data-p="full"]')?.click(); return 1`); await nap(900); await d.js(`const b = [...document.querySelectorAll('.pdf [data-p="fit"], [data-p="fit"]')].find((x) => /ملء العرض/.test(x.textContent + x.title + (x.getAttribute('aria-label') || ''))); b?.click(); return b ? 'filled' : [...document.querySelectorAll('.pdfbar [data-p]')].map((x) => x.dataset.p)`).then((x) => console.log('     the width', JSON.stringify(x))); } await nap(3000);
    const a = await d.js(AT); cut(d, '0-whole', a.at); return a;
  }],
  ...[1, 2, 3, 4, 5].map((n) => [`smaller, ${n}`, async () => {
    await d.js(WHEEL(60, 1)); await nap(1500); const a = await d.js(AT); cut(d, `${n}-as-it-is`, a.at); const r = await d.js(RIGHT); await nap(500); cut(d, `${n}-right`, a.at);
    await d.js(`document.getElementById('lab-right')?.remove(); return 1`); return [a, r];
  }]),
  ...(process.env.WIDE ? [['left upright', async () => { await d.turn('PORTRAIT'); await nap(1500); return 1; }]] : []),
];
