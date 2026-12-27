// A PDF made bigger and smaller, by a double tap (made by the page itself: no work of WebDriverAgent's in it) and by two fingers, filmed: in how
// many steps the pages go there is counted from the films, outside. WAYS (optional): one change of the styles after another.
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
const START = `const F = window.__f = { on: true, a: [] }; const s = () => { const p = document.querySelector('.pdfpages .pg')?.getBoundingClientRect(); F.a.push([Math.round(performance.now()), p ? Math.round(p.width) : 0]); if (F.on) requestAnimationFrame(s); }; s(); return 1;`;
const STOP = `__f.on = false; const a = __f.a; const out = []; for (let i = 1; i < a.length; i++) if (a[i][1] !== a[i - 1][1]) out.push([a[i][0] - a[0][0], a[i][1]]); const g = a.slice(1).map((x, i) => x[0] - a[i][0]); return { steps: out, longest: Math.max(...g) };`;
const tap = `document.querySelector('.pdfpages').dispatchEvent(new MouseEvent('dblclick', { bubbles: true, clientX: innerWidth * 0.6, clientY: innerHeight * 0.35 })); return 1`;
const tapped = async (d) => { await d.js(START); await nap(200); await d.js(tap); await nap(1700); return d.js(STOP); };
const pinched = async (d, from, to) => { const [w, h] = await d.js('return [innerWidth, innerHeight]'); await d.js(START); await d.pinch(w / 2, h / 2, from, to, 700); await nap(1700); return d.js(STOP); };
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); return d.js('return [innerWidth, innerHeight, devicePixelRatio]'); }],
  ['a PDF of forty pages', async () => {
    fs.writeFileSync('/tmp/letters40.pdf', letters(40));
    const book = { title: 'كتاب من أربعين صفحة', authors: ['مؤلف'], editors: [], category: 'العقائد', also: [], publisher: null, year: null, edition: null, remarks: null, cover: null };
    const id = await d.js(`const { api } = await import('/js/api.js'); const s = await api('add_book', { book: ${JSON.stringify(book)}, paths: ['/tmp/letters40.pdf'], keep_pdf: true }); return s.book ?? s.id`);
    await d.js(`const { S } = await import('/js/state.js'); S.dialog = null; const pdf = await import('/js/pdfview.js'); pdf.close(); const { openBook } = await import('/js/reader.js'); await openBook(${id}, 0, 12, null, { fresh: true }); pdf.open(S.reader); return 1`); await nap(3000); return id;
  }],
  ['double taps, filmed', () => film(d, 'zoomtap', async () => [await tapped(d), await tapped(d), await tapped(d), await tapped(d)])],
  ['two fingers, filmed', () => film(d, 'zoompinch', async () => [await pinched(d, 60, 170), await pinched(d, 170, 60), await pinched(d, 60, 170), await pinched(d, 170, 50)])],
  ['back at its size', async () => { await d.shot('zoom-end'); return d.js(`const p = document.querySelector('.pdfpages'); return [p.style.transform, p.style.willChange, document.querySelector('.pdfpages .pg').getBoundingClientRect().width]`); }],
];
