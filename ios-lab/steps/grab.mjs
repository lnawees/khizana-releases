// QRN-3: an end of what is chosen taken by a finger that waits before it draws: is it taken for a verse held? What the page is told of it.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
import { toBook } from './reader.mjs';

const LOG = `if (!window.__g) { const A = window.__g = []; for (const k of ['touchstart', 'touchmove', 'touchend', 'touchcancel', 'pointercancel', 'click', 'contextmenu', 'selectionchange']) document.addEventListener(k, (ev) => { const l = A.at(-1); if (k === 'touchmove' && l?.[1] === k) { l[2]++; return; } A.push([Math.round(performance.now()), k, k === 'selectionchange' ? String(getSelection()).length : k === 'touchmove' ? 1 : (ev.target.dataset?.v ?? ev.target.className ?? '').toString().slice(0, 12)]); }, true); } __g.length = 0; return 1`;
const SAID = `const A = __g, t = A[0]?.[0] || 0, C = await import('/js/mushaf-core.js'), s = getSelection(); return { ev: A.map((x) => (x[0] - t) + ' ' + x[1] + ' ' + x[2]).slice(0, 40).join(' | '), sel: String(s).replace(/\\s+/g, ' ').slice(0, 30) + ' … ' + String(s).replace(/\\s+/g, ' ').slice(-30), n: String(s).length, verses: C.chosenVerses() }`;
// (the unseen letters' own boxes are lower than the line: a word's element is what the handles stand by)
const ENDS = `const g = getSelection().getRangeAt(0), box = (n) => (n.nodeType === 3 ? n.parentElement : n).getBoundingClientRect(), a = box(g.startContainer), z = box(g.endContainer); const r = [...g.getClientRects()].filter((x) => x.width > 1); return { a: [a.right, a.top, a.bottom], z: [z.left, z.top, z.bottom], rects: [r[0], r.at(-1)].map((x) => [x.left, x.top, x.right, x.bottom].map(Math.round)) }`;
export default (d) => [
  ['the Quran, page 5', async () => { await d.open(); await d.place(); await past(d); await d.js(`const { openBook } = await import('/js/reader.js'); await openBook(1000003442, 0, 4); return 1`); await d.until(`return document.querySelectorAll('.mushaf .mw').length > 60`, 30e3); await nap(3000); return d.js('return [innerWidth, innerHeight]'); }],
  ...[0, 900].flatMap((wait) => [['end', -70, 44], ['beginning', -70, 44]].map(([which, dx, dy]) => [`its ${which} drawn after ${wait} ms`, async () => {
    const [w, h] = await d.js('return [innerWidth, innerHeight]'); await d.js('getSelection().removeAllRanges(); return 1'); await nap(500); await d.press(w * 0.25, h * 0.36, 900); await nap(1100); await d.shot('chosen');
    const e = await d.js(ENDS), p = which === 'end' ? [e.z[0], e.z[2] + 5] : [e.a[0], e.a[1] - 5]; await d.js(LOG);
    const a = [d.at(...p), { type: 'pointerDown', button: 0 }, { type: 'pause', duration: 60 + wait }]; for (let i = 1; i <= 10; i++) a.push(d.at(p[0] + dx * i / 10, p[1] + dy * i / 10, 40)); a.push({ type: 'pause', duration: 300 }, { type: 'pointerUp', button: 0 });
    await d.fingers(a); await nap(1100); await d.shot(`${which}-${wait}`); return { p: p.map(Math.round), e, ...await d.js(SAID) }; }])),
  ...[0, 900].map((wait) => [`a word of a book: its end drawn after ${wait} ms`, async () => {
    if (!wait) { await toBook(d); await nap(1500); }
    const [w, h] = await d.js('return [innerWidth, innerHeight]'); await d.js('getSelection().removeAllRanges(); return 1'); await nap(500);
    const p0 = await d.js(`const r = [...document.querySelectorAll('.paper .pl, .paper p')].map((e) => e.getBoundingClientRect()).find((b) => b.top > 260 && b.bottom < innerHeight - 260 && b.width > 200); return r ? [r.left + r.width / 2, r.top + 14] : null`); if (!p0) throw new Error('no line');
    await d.press(p0[0], p0[1], 900); await nap(1100);
    const e = await d.js(`const g = getSelection().getRangeAt(0), r = [...g.getClientRects()].filter((x) => x.width > 1), z = r.at(-1); return { word: String(g), z: [z.left, z.top, z.bottom] }`), p = [e.z[0], e.z[2] + 5]; await d.js(LOG);
    const a = [d.at(...p), { type: 'pointerDown', button: 0 }, { type: 'pause', duration: 60 + wait }]; for (let i = 1; i <= 10; i++) a.push(d.at(p[0] - 90 * i / 10, p[1] + 40 * i / 10, 40)); a.push({ type: 'pause', duration: 300 }, { type: 'pointerUp', button: 0 });
    await d.fingers(a); await nap(1100); await d.shot(`word-${wait}`); return { p: p.map(Math.round), e, ...await d.js(SAID) }; }]),
];
