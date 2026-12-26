// A PDF opened, and scrolled page by page, filmed: whether a page that has come ever goes white for a moment as its canvas gives way to its
// picture (the page's own elements cannot tell: WebKit may put a picture up before it has read it). Looked at outside, frame by frame.
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
import { letters } from './fine.mjs';

const film = async (d, name, move) => {
  const f = path.join(d.out, `${d.kind}-${name}.mp4`), p = spawn('xcrun', ['simctl', 'io', d.udid, 'recordVideo', '--codec=h264', '--force', f], { stdio: 'ignore' });
  await nap(1500); const r = await move(); await nap(1200);
  p.kill('SIGINT'); await new Promise((ok) => { p.on('exit', ok); setTimeout(ok, 90e3); });
  execFileSync('avconvert', ['--preset', 'Preset640x480', '--source', f, '--output', f.replace('.mp4', '-small.mp4'), '--replace'], { stdio: 'ignore' }); fs.rmSync(f);
  return r;
};
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); return d.js('return [innerWidth, innerHeight, devicePixelRatio]'); }],
  ['a book with a PDF', async () => {
    fs.writeFileSync('/tmp/letters40.pdf', letters(40));
    const book = { title: 'كتاب من أربعين صفحة', authors: ['مؤلف'], editors: [], category: 'العقائد', also: [], publisher: null, year: null, edition: null, remarks: null, cover: null };
    const id = await d.js(`const { api } = await import('/js/api.js'); const s = await api('add_book', { book: ${JSON.stringify(book)}, paths: ['/tmp/letters40.pdf'], keep_pdf: true }); return s.book ?? s.id`);
    await d.js(`const { S } = await import('/js/state.js'); S.dialog = null; const { openBook } = await import('/js/reader.js'); await openBook(${id}, 0, 2, null, { fresh: true }); return 1`); await nap(1500); return id;
  }],
  ['its PDF opened, filmed', () => film(d, 'pdfopen', async () => { await d.js(`const { S } = await import('/js/state.js'), pdf = await import('/js/pdfview.js'); pdf.open(S.reader); return 1`); await nap(3000); return 1; })],
  ['far on in it at once, filmed', () => film(d, 'pdfjump', async () => { for (const n of [14, 25, 33]) { await d.js(`const b = document.querySelector('.pdfbody'); b.scrollTop = b.scrollHeight * ${n} / 40; return 1`); await nap(1400); } return 1; })],
  ['thrown, filmed', () => film(d, 'pdfthrown', async () => { await d.js(`document.querySelector('.pdfbody').scrollTop = 0; return 1`); await nap(900); const [w, h] = await d.js('return [innerWidth, innerHeight]'); for (let i = 0; i < 4; i++) { await d.draw([[w / 2, h * 0.8], [w / 2 + 5, h * 0.2, 70]]); await nap(900); } return 1; })],
];
