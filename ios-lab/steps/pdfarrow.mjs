// The arrow of the next page in a PDF, pressed and filmed: a square at the foot changes its colour two frames before each press.
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
import { letters } from './fine.mjs';

const film = async (d, name, move) => {
  const f = path.join(d.out, `${d.kind}-${name}.mp4`), p = spawn('xcrun', ['simctl', 'io', d.udid, 'recordVideo', '--codec=h264', '--force', f], { stdio: 'ignore' });
  await nap(1400); const r = await move(); await nap(700);
  p.kill('SIGINT'); await new Promise((ok) => { p.on('exit', ok); setTimeout(ok, 90e3); });
  execFileSync('avconvert', ['--preset', 'Preset640x480', '--source', f, '--output', f.replace('.mp4', '-small.mp4'), '--replace'], { stdio: 'ignore' }); fs.rmSync(f);
  return r;
};
const ARROW = `let m = document.getElementById('lab-mark'); if (!m) { m = document.createElement('div'); m.id = 'lab-mark'; m.style.cssText = 'position:fixed;left:0;bottom:0;width:60px;height:60px;z-index:99999;background:#fff;will-change:transform'; document.body.append(m); }
  m.style.background = /0, 0, 0|black/.test(m.style.background) ? '#fff' : 'black';
  const F = window.__f = { on: true, a: [], t: 0 }, b = document.querySelector('.pdfbody'), s = () => { F.a.push([Math.round(performance.now()), Math.round(b.scrollTop)]); if (F.on) requestAnimationFrame(s); };
  requestAnimationFrame(() => requestAnimationFrame(() => { F.t = Math.round(performance.now()); document.querySelector('.pdfbar [data-p="next"]').click(); s(); })); return 1`;
const pressed = async (d) => { await d.js(ARROW); await nap(1400); return d.js(`__f.on = false; const a = __f.a, out = []; for (let i = 1; i < a.length; i++) if (a[i][1] !== a[i - 1][1]) out.push([a[i][0] - __f.t, a[i][1]]); return { steps: out.length, first: out[0], last: out.at(-1), longest: Math.max(...a.slice(1).map((x, i) => x[0] - a[i][0])) }`); };
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); return 1; }],
  ['a PDF of forty pages', async () => {
    fs.writeFileSync('/tmp/letters40.pdf', letters(40));
    const book = { title: 'كتاب من أربعين صفحة', authors: ['مؤلف'], editors: [], category: 'العقائد', also: [], publisher: null, year: null, edition: null, remarks: null, cover: null };
    const id = await d.js(`const { api } = await import('/js/api.js'); const s = await api('add_book', { book: ${JSON.stringify(book)}, paths: ['/tmp/letters40.pdf'], keep_pdf: true }); return s.book ?? s.id`);
    await d.js(`const { S } = await import('/js/state.js'); S.dialog = null; const pdf = await import('/js/pdfview.js'); pdf.close(); const { openBook } = await import('/js/reader.js'); await openBook(${id}, 0, 12, null, { fresh: true }); pdf.open(S.reader); return 1`); await nap(3000); return id;
  }],
  ['the arrow, six times, filmed', () => film(d, 'arrow', async () => { const r = []; for (let i = 0; i < 6; i++) r.push(await pressed(d)); return r; })],
];
