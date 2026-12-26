// A double tap in a PDF, in and back, filmed with one way of moving the pages after another. A square at the foot changes its colour two frames
// before each tap, so that the film itself says how long the pages stood.   WAYS=now,small,keep,old
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
import { letters } from './fine.mjs';

const WAYS = (process.env.WAYS || 'now,small,old').split(',');
const film = async (d, name, move) => {
  const f = path.join(d.out, `${d.kind}-${name}.mp4`), p = spawn('xcrun', ['simctl', 'io', d.udid, 'recordVideo', '--codec=h264', '--force', f], { stdio: 'ignore' });
  await nap(1400); const r = await move(); await nap(700);
  p.kill('SIGINT'); await new Promise((ok) => { p.on('exit', ok); setTimeout(ok, 90e3); });
  execFileSync('avconvert', ['--preset', 'Preset640x480', '--source', f, '--output', f.replace('.mp4', '-small.mp4'), '--replace'], { stdio: 'ignore' }); fs.rmSync(f);
  return r;
};
// (nosvg: the empty layers of the marks away; gone: the sharp canvases; plain: no hairline; num: no numbers under the pictures; noclip: the pages cut nothing)
const CSS = (way) => [[/nosvg/, '.pdfpages .pg svg.pmk { display: none !important }'], [/gone/, '.pdfpages .pg canvas.fine { display: none !important }'], [/plain/, '.pdfpages .pg { box-shadow: none !important }'],
  [/num/, '.pdfpages .pg .pgn { display: none !important }'], [/noclip/, '.pdfpages .pg { overflow: visible !important; contain: size layout style !important }']].filter(([r]) => r.test(way)).map(([, c]) => c).join(' ');
const SET = (way) => `const A = window.__A ||= Element.prototype.animate; const s = (k) => +/scale\\(([\\d.]+)\\)/.exec(k.transform)[1];
  document.getElementById('lab-css')?.remove(); { const c = document.createElement('style'); c.id = 'lab-css'; c.textContent = ${JSON.stringify(CSS(way))}; document.head.append(c); }
  let m = document.getElementById('lab-mark'); if (!m) { m = document.createElement('div'); m.id = 'lab-mark'; m.style.cssText = 'position:fixed;left:0;bottom:0;width:60px;height:60px;z-index:99999;background:#fff;will-change:transform'; document.body.append(m); }
  Element.prototype.animate = ${/^css/.test(way) ? 'A' : /held|once/.test(way) ? `function (k, o) { if (!this.classList.contains('pdfpages') || s(k[1]) > s(k[0])) return A.call(this, k, o);
    if (${/up/.test(way)}) this.style.transform = this.style.transform.replace(/scale\\(([\\d.]+)\\)/, (x, v) => 'scale(' + v * 1.01 + ')');
    if (${/out/.test(way)}) { const v = this.parentElement.getBoundingClientRect(), all = [...this.querySelectorAll('.pg')], end = this.style.transform; const inIt = all.filter((g) => { const r = g.getBoundingClientRect(); return r.bottom > v.top && r.top < v.bottom; }); for (const g of all) if (!inIt.includes(g)) { g.style.display = 'none'; setTimeout(() => { g.style.display = ''; }, 900); } }
    if (${/ease/.test(way)}) o = { ...o, easing: 'cubic-bezier(.4, 0, .2, 1)' };
    if (${/^once/.test(way)}) return A.call(this, k, o);
    const pe = this, h = A.call(pe, [k[0], k[0]], { duration: 5000, fill: 'both' }), r = { onfinish: null, cancel() { r.off = true; h.cancel(); r.an?.cancel(); } };
    requestAnimationFrame(() => requestAnimationFrame(() => { if (r.off) return; r.an = A.call(pe, k, o); r.an.onfinish = () => r.onfinish?.({ target: r }); h.cancel(); }));
    return r; }` : way === 'now' ? 'A' : /bare|alone|still|nowill|nofine/.test(way) ? `function (k, o) { if (!this.classList.contains('pdfpages')) return A.call(this, k, o);
    const pe = this, end = pe.style.transform, off = [], v = pe.parentElement.getBoundingClientRect(); pe.style.transform = k[0].transform;
    const out = [...pe.querySelectorAll('.pg')].filter((g) => { const r = g.getBoundingClientRect(); return r.bottom < v.top || r.top > v.bottom; }); pe.style.transform = ${/still/.test(way)} ? k[0].transform : end;
    if (${/nowill/.test(way)}) pe.style.willChange = '';
    if (${/bare|still/.test(way)}) for (const g of out) for (const i of g.querySelectorAll('img, canvas')) { i.style.visibility = 'hidden'; off.push(() => { i.style.visibility = ''; }); }
    if (${/nofine/.test(way)}) for (const i of pe.querySelectorAll('canvas.fine')) { i.style.visibility = 'hidden'; off.push(() => { i.style.visibility = ''; }); }
    if (${/alone/.test(way)}) for (const g of out) { g.style.display = 'none'; off.push(() => { g.style.display = ''; }); }
    const an = A.call(pe, k, { ...o, fill: 'forwards' }), back = () => { while (off.length) off.pop()(); }; an.addEventListener('finish', back); an.addEventListener('cancel', back); return an; }` : way === 'keep' ? `function (k, o) { if (!this.classList.contains('pdfpages')) return A.call(this, k, o);
    this.style.transform = k[0].transform; return A.call(this, k, { ...o, fill: 'forwards' }); }` : way === 'small' ? `function (k, o) { if (!this.classList.contains('pdfpages')) return A.call(this, k, o);
    if (s(k[1]) > s(k[0])) this.style.transform = k[0].transform; return A.call(this, k, { ...o, fill: 'forwards' }); }` : `function (k, o) { if (!this.classList.contains('pdfpages')) return A.call(this, k, o);
    const n = (x) => x.transform.match(/-?[\\d.]+(?:e-?\\d+)?/g).map(Number), a = n(k[0]), b = n(k[1]), t0 = performance.now(), r = { cancel() { r.off = true; }, onfinish: null };
    const f = (now) => { if (r.off) return; const p = Math.min(1, (now - t0) / 220), e = 1 - (1 - p) ** 3, v = a.map((x, i) => x + (b[i] - x) * e); this.style.transform = 'translate(' + v[0] + 'px, ' + v[1] + 'px) scale(' + v[2] + ')'; if (p < 1) requestAnimationFrame(f); else r.onfinish?.(); };
    requestAnimationFrame(f); return r; }`}; return 1`;
const TAP = `const m = document.getElementById('lab-mark'); m.style.background = m.style.background.includes('0, 0, 0') || m.style.background === 'black' ? '#fff' : '#000';
  const F = window.__f = { on: true, a: [], t: 0 }; const s = () => { const p = document.querySelector('.pdfpages .pg')?.getBoundingClientRect(); F.a.push([Math.round(performance.now()), p ? Math.round(p.width) : 0]); if (F.on) requestAnimationFrame(s); };
  requestAnimationFrame(() => requestAnimationFrame(() => { F.t = Math.round(performance.now()); document.querySelector('.pdfpages').dispatchEvent(new MouseEvent('dblclick', { bubbles: true, clientX: innerWidth * 0.6, clientY: innerHeight * 0.35 })); s(); })); return 1`;
const tapped = async (d) => { await d.js(TAP); await nap(1500); return d.js(`__f.on = false; const a = __f.a, out = []; for (let i = 1; i < a.length; i++) if (a[i][1] !== a[i - 1][1]) out.push([a[i][0] - __f.t, a[i][1]]); return { steps: out, longest: Math.max(...a.slice(1).map((x, i) => x[0] - a[i][0])) }`); };
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); return d.js('return [innerWidth, innerHeight, devicePixelRatio]'); }],
  ['a PDF of forty pages', async () => {
    fs.writeFileSync('/tmp/letters40.pdf', letters(40));
    const book = { title: 'كتاب من أربعين صفحة', authors: ['مؤلف'], editors: [], category: 'العقائد', also: [], publisher: null, year: null, edition: null, remarks: null, cover: null };
    const id = await d.js(`const { api } = await import('/js/api.js'); const s = await api('add_book', { book: ${JSON.stringify(book)}, paths: ['/tmp/letters40.pdf'], keep_pdf: true }); return s.book ?? s.id`);
    await d.js(`const { S } = await import('/js/state.js'); S.dialog = null; const pdf = await import('/js/pdfview.js'); pdf.close(); const { openBook } = await import('/js/reader.js'); await openBook(${id}, 0, 12, null, { fresh: true }); pdf.open(S.reader); return 1`); await nap(3000); return id;
  }],
  ...WAYS.map((way) => [`double taps, ${way}`, async () => { await d.js(SET(way)); await nap(300); return film(d, `tap-${way}`, async () => { const r = []; for (let i = 0; i < 6; i++) r.push(await tapped(d)); return r; }); }]),
];
