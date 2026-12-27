// A PDF's pages, made bigger by a double tap and thrown, filmed with one change after another: what makes them come late (grey until they are
// painted), and what a double tap's frames cost (made by the page itself, no finger: WebDriverAgent's own work is not in it).
//   WAYS=as,noshadow,canvas,both,small,flat,hold   ZOOMS=2.2,1
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
import { letters } from './fine.mjs';

const WAYS = (process.env.WAYS || 'as,noshadow,canvas,both').split(','), ZOOMS = (process.env.ZOOMS || '2.2,1').split(',').map(Number);
const film = async (d, name, move) => {
  const f = path.join(d.out, `${d.kind}-${name}.mp4`), p = spawn('xcrun', ['simctl', 'io', d.udid, 'recordVideo', '--codec=h264', '--force', f], { stdio: 'ignore' });
  await nap(1400); const r = await move(); await nap(700);
  p.kill('SIGINT'); await new Promise((ok) => { p.on('exit', ok); setTimeout(ok, 90e3); });
  execFileSync('avconvert', ['--preset', 'Preset640x480', '--source', f, '--output', f.replace('.mp4', '-small.mp4'), '--replace'], { stdio: 'ignore' }); fs.rmSync(f);
  return r;
};
const SET = (way) => `document.getElementById('lab-way')?.remove(); window.__mo?.disconnect(); document.querySelectorAll('.pg canvas.swap').forEach((c) => c.remove()); document.querySelectorAll('.pg img').forEach((i) => { i.style.visibility = ''; });
  const s = document.createElement('style'); s.id = 'lab-way'; let css = '';
  if (${/noshadow|both|small|flat/.test(way)}) css += '.pdfpages .pg { box-shadow: 0 0 0 .5px rgba(17,24,39,.22) !important; } ';
  if (${/canvas|both/.test(way)}) { css += '.pdfpages .pg svg.pmk:empty { display: none; } ';
    const swap = (i) => { if (i.__c?.isConnected) return; const c = document.createElement('canvas'); c.className = 'swap'; c.width = i.naturalWidth; c.height = i.naturalHeight; c.getContext('2d', { alpha: false }).drawImage(i, 0, 0); i.style.visibility = 'hidden'; i.after(c); i.__c = c; };
    document.querySelectorAll('.pdfpages .pg img').forEach(swap);
    window.__mo = new MutationObserver((l) => { for (const m of l) { for (const n of m.addedNodes) { if (n.tagName === 'IMG') swap(n); else if (n.querySelectorAll) n.querySelectorAll('img').forEach(swap); } for (const n of m.removedNodes) if (n.tagName === 'IMG' && n.__c) { n.__c.remove(); n.__c.width = n.__c.height = 0; } else if (n.classList?.contains('pg')) n.querySelectorAll('canvas.swap').forEach((c) => { c.width = c.height = 0; }); } });
    window.__mo.observe(document.querySelector('.pdfpages'), { childList: true, subtree: true }); }
  if (${/hold/.test(way)}) css += '.pdfpages { will-change: transform; } ';
  if (${/small|flat/.test(way)}) { css += '.pdfpages .pg svg.pmk:empty { display: none; } .pdfpages .pg canvas.swap { inset: auto; left: 0; top: 0; right: auto; bottom: auto; transform-origin: 0 0; will-change: transform; } ';
    const K = devicePixelRatio, set = (c) => { const p = c.parentElement; if (p) c.style.transform = 'scale(' + p.clientWidth / (c.width / K) + ',' + p.clientHeight / (c.height / K) + ')${/flat/.test(way) ? ' rotateX(.001deg) perspective(100000px)' : ''}'; };
    const RO = window.__ro ||= new ResizeObserver((l) => { for (const e of l) for (const c of e.target.querySelectorAll('canvas.swap')) set(c); });
    const swap = (i) => { if (i.__c?.isConnected) return; const c = document.createElement('canvas'); c.className = 'swap'; c.width = i.naturalWidth; c.height = i.naturalHeight; c.style.width = c.width / K + 'px'; c.style.height = c.height / K + 'px'; c.getContext('2d', { alpha: false }).drawImage(i, 0, 0); i.style.visibility = 'hidden'; i.after(c); i.__c = c; set(c); RO.observe(c.parentElement); };
    document.querySelectorAll('.pdfpages .pg img').forEach(swap);
    window.__mo = new MutationObserver((l) => { for (const m of l) { for (const n of m.addedNodes) { if (n.tagName === 'IMG') swap(n); else if (n.querySelectorAll) n.querySelectorAll('img').forEach(swap); } for (const n of m.removedNodes) if (n.tagName === 'IMG' && n.__c) { n.__c.remove(); n.__c.width = n.__c.height = 0; } else if (n.classList?.contains('pg')) { RO.unobserve(n); n.querySelectorAll('canvas.swap').forEach((c) => { c.width = c.height = 0; }); } } });
    window.__mo.observe(document.querySelector('.pdfpages'), { childList: true, subtree: true }); }
  s.textContent = css; document.head.append(s); return 1;`;
const START = `const F = window.__f = { on: true, a: [] }; const s = () => { const p = document.querySelector('.pdfpages .pg')?.getBoundingClientRect(); F.a.push([Math.round(performance.now()), p ? Math.round(p.width) : 0, Math.round(document.querySelector('.pdfbody').scrollTop)]); if (F.on) requestAnimationFrame(s); }; s(); return 1;`;
const gapsOf = (a) => a.slice(1).map((x, i) => x[0] - a[i][0]);
const tap = (x, y) => `document.querySelector('.pdfpages').dispatchEvent(new MouseEvent('dblclick', { bubbles: true, clientX: innerWidth * ${x}, clientY: innerHeight * ${y} })); return 1`;
/** a double tap the page makes itself: its frames from the first that moves to the last, and what came after */
const zoomed = async (d) => {
  await d.js(START); await nap(150); await d.js(tap(0.6, 0.35)); await nap(1500);
  const a = await d.js('__f.on = false; return __f.a'), g = gapsOf(a), first = a.findIndex((x, i) => i && x[1] !== a[i - 1][1]), last = a.length - 1 - [...a].reverse().findIndex((x, i, r) => i < r.length - 1 && x[1] !== r[i + 1][1]);
  return { to: a.at(-1)[1], steps: last - first + 1, took: a[last][0] - a[first - 1][0], gaps: g.slice(Math.max(0, first - 1), last + 12) };
};
const thrown = async (d) => {
  await d.js(START); const [w, h] = await d.js('return [innerWidth, innerHeight]');
  for (let i = 0; i < 3; i++) { await d.draw([[w / 2, h * 0.8], [w / 2 + 5, h * 0.2, 70]]); await nap(900); }
  await nap(900);
  const a = await d.js('__f.on = false; return __f.a'), g = gapsOf(a);
  return { from: a[0][2], to: a.at(-1)[2], frames: a.length, over34: g.filter((x) => x > 34).length, over100: g.filter((x) => x > 100).length, longest: Math.max(...g) };
};
let page = 2;
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); return d.js('return [innerWidth, innerHeight, devicePixelRatio]'); }],
  ['a PDF of a hundred pages', async () => {
    fs.writeFileSync('/tmp/letters100.pdf', letters(100));
    const book = { title: 'كتاب من مئة صفحة', authors: ['مؤلف'], editors: [], category: 'العقائد', also: [], publisher: null, year: null, edition: null, remarks: null, cover: null };
    const id = await d.js(`const { api } = await import('/js/api.js'); const s = await api('add_book', { book: ${JSON.stringify(book)}, paths: ['/tmp/letters100.pdf'], keep_pdf: true }); return s.book ?? s.id`);
    await d.js(`const { S } = await import('/js/state.js'); S.dialog = null; const pdf = await import('/js/pdfview.js'); pdf.close(); const { openBook } = await import('/js/reader.js'); await openBook(${id}, 0, 2, null, { fresh: true }); pdf.open(S.reader); return 1`); await nap(3000); return id;
  }],
  ...ZOOMS.flatMap((z) => WAYS.map((way) => [`${way} at ${z}`, async () => {
    await d.js(SET(way));
    // pages not seen before each time
    page += 9; await d.js(`const b = document.querySelector('.pdfbody'); b.scrollTop = b.scrollHeight * ${page} / 100; return 1`); await nap(2600);
    const name = `layers-${way}-${String(z).replace('.', '')}`;
    return film(d, name, async () => {
      const r = {};
      if (z > 1) { r.in = await zoomed(d); await nap(700); }
      r.thrown = await thrown(d); await nap(600);
      if (z > 1) r.back = await zoomed(d);
      return r;
    });
  }])),
];
