// QRN-3: an end of what is chosen taken by a finger that waits before it draws: is it taken for a verse held? What the page is told of it.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const LOG = `if (!window.__g) { const A = window.__g = []; for (const k of ['touchstart', 'touchmove', 'touchend', 'touchcancel', 'pointercancel', 'click', 'contextmenu', 'selectionchange']) document.addEventListener(k, (ev) => { const l = A.at(-1); if (k === 'touchmove' && l?.[1] === k) { l[2]++; return; } A.push([Math.round(performance.now()), k, k === 'selectionchange' ? String(getSelection()).length : k === 'touchmove' ? 1 : (ev.target.dataset?.v ?? ev.target.className ?? '').toString().slice(0, 12)]); }, true); } __g.length = 0; return 1`;
const SAID = `const A = __g, t = A[0]?.[0] || 0, C = await import('/js/mushaf-core.js'), s = getSelection(); return { ev: A.map((x) => (x[0] - t) + ' ' + x[1] + ' ' + x[2]).slice(0, 40).join(' | '), sel: String(s).replace(/\\s+/g, ' ').slice(0, 30) + ' … ' + String(s).replace(/\\s+/g, ' ').slice(-30), n: String(s).length, verses: C.chosenVerses() }`;
const ENDS = `const r = [...getSelection().getRangeAt(0).getClientRects()].filter((x) => x.width > 1), a = r[0], z = r.at(-1); return { a: [a.right, a.top, a.bottom], z: [z.left, z.top, z.bottom] }`;
export default (d) => [
  ['the Quran, page 5', async () => { await d.open(); await d.place(); await past(d); await d.js(`const { openBook } = await import('/js/reader.js'); await openBook(1000003442, 0, 4); return 1`); await d.until(`return document.querySelectorAll('.mushaf .mw').length > 60`, 30e3); await nap(3000); return d.js('return [innerWidth, innerHeight]'); }],
  ...[0, 900].flatMap((wait) => [['end', -70, 44], ['beginning', -70, 44]].map(([which, dx, dy]) => [`its ${which} drawn after ${wait} ms`, async () => {
    const [w, h] = await d.js('return [innerWidth, innerHeight]'); await d.js('getSelection().removeAllRanges(); return 1'); await nap(500); await d.press(w * 0.25, h * 0.36, 900); await nap(1100);
    const e = await d.js(ENDS), p = which === 'end' ? [e.z[0], e.z[2] + 5] : [e.a[0], e.a[1] - 5]; await d.js(LOG);
    const a = [d.at(...p), { type: 'pointerDown', button: 0 }, { type: 'pause', duration: 60 + wait }]; for (let i = 1; i <= 10; i++) a.push(d.at(p[0] + dx * i / 10, p[1] + dy * i / 10, 40)); a.push({ type: 'pause', duration: 300 }, { type: 'pointerUp', button: 0 });
    await d.fingers(a); await nap(1100); await d.shot(`${which}-${wait}`); return { p: p.map(Math.round), ...await d.js(SAID) }; }])),
];
