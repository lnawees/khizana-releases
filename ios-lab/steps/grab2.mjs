// QRN-3, the second look (grab.mjs): an end of a chosen verse taken by a finger that waits before it draws is not always taken by iOS 26: the
// system's long press comes first. TRY: «as» it is; «near» = the words near the finger can't be chosen meanwhile, as where a verse is held.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
import { flowing, toBook } from './reader.mjs';

const N = +(process.env.TIMES || 2), WAIT = +(process.env.WAIT || 900);
const BOOK = +(process.env.BOOK || 0); // 1: words of a book, as the system chooses them, in place of a verse
const RANGE = `const s = getSelection(); if (!s.rangeCount || s.isCollapsed) return null; const r = [...s.getRangeAt(0).getClientRects()].filter((x) => x.width > 1), a = r[0], z = r.at(-1); return { a: [a.right, a.top, a.bottom], z: [z.left, z.top, z.bottom], s: String(s) }`;
const LOG = `if (!window.__g) { const A = window.__g = []; for (const k of ['touchstart', 'touchmove', 'touchend', 'touchcancel', 'selectionchange']) document.addEventListener(k, (ev) => { const l = A.at(-1); if (k === 'touchmove' && l?.[1] === k) { l[2]++; return; } A.push([Math.round(performance.now()), k, k === 'selectionchange' ? String(getSelection()).length : k === 'touchmove' ? 1 : (ev.target.dataset?.v ?? ev.target.className ?? '').toString().slice(0, 12)]); }, true); } __g.length = 0; return 1`;
const SAID = `const A = __g, t = A[0]?.[0] || 0, s = getSelection(); return { n: String(s).length, ev: A.map((x) => (x[0] - t) + ' ' + x[1].replace('selectionchange', 'sel').replace('touch', '') + ' ' + x[2]).slice(0, 14).join(' | ') }`;
const ENDS = `const s = getSelection(); if (!s.rangeCount || s.isCollapsed) return null; const g = s.getRangeAt(0), box = (n) => (n.nodeType === 3 ? n.parentElement : n).getBoundingClientRect(), a = box(g.startContainer), z = box(g.endContainer); return { a: [a.right, a.top, a.bottom], z: [z.left, z.top, z.bottom] }`;
const NEAR = `if (!window.__near) { window.__near = 1; let bare = [], timer = 0, at = null; const back = () => { clearTimeout(timer); for (const w of bare) w.style.webkitUserSelect = ''; bare = []; at = null; };
  const box = (n) => (n.nodeType === 3 ? n.parentElement : n).getBoundingClientRect();
  document.addEventListener('touchstart', (ev) => { back(); if (!window.__on) return; const t = ev.touches[0], s = getSelection(); if (!s.rangeCount || s.isCollapsed) return; const g = s.getRangeAt(0), a = box(g.startContainer), z = box(g.endContainer);
    if (![[a.right, a.top], [z.left, z.bottom]].some(([x, y]) => Math.hypot(t.clientX - x, t.clientY - y) < 36)) return;
    for (const dx of [-14, 0, 14]) for (const dy of [-14, 0, 14]) bare.push(document.elementFromPoint(t.clientX + dx, t.clientY + dy)?.closest('.mw')); bare = [...new Set(bare)].filter(Boolean); for (const w of bare) w.style.webkitUserSelect = 'none'; at = [t.clientX, t.clientY]; timer = setTimeout(back, 550); }, { capture: true, passive: true });
  document.addEventListener('touchmove', (ev) => { const t = ev.touches[0]; if (at && Math.hypot(t.clientX - at[0], t.clientY - at[1]) > 10) back(); }, { capture: true, passive: true });
  document.addEventListener('touchend', back, { capture: true, passive: true }); } window.__on = %; return 1`;
export default (d) => (BOOK ? [
  ['a book', async () => { await toBook(d); await flowing(d); await d.js(`const { gotoPage } = await import('/js/reader.js'), { S } = await import('/js/state.js'); await gotoPage(S.reader.part, 11, true); return 1`); await nap(2000); return 1; }],
  ...Array.from({ length: N }, (_, i) => ['end', 'beginning'].map((which) => [`${i + 1}: words of a book, their ${which} after ${WAIT} ms`, async () => {
    await d.js('getSelection().removeAllRanges(); return 1'); await nap(500);
    const w = await d.js(`const m = document.querySelector('[data-keep=main]'), k = document.createTreeWalker(m, NodeFilter.SHOW_TEXT); let n, best = null; const H = innerHeight; while ((n = k.nextNode())) { if (!n.parentElement.closest('.paper')) continue; for (const q of n.data.matchAll(/[\\u0621-\\u0652]{4,}/g)) { const r = document.createRange(); r.setStart(n, q.index); r.setEnd(n, q.index + q[0].length); const b = r.getBoundingClientRect(); if (b.top < H * 0.3 || b.bottom > H * 0.6 || !b.width) continue; const e = Math.abs(b.x + b.width / 2 - innerWidth / 2) + Math.abs(b.y - H * 0.45) / 2; if (!best || e < best.e) best = { e, x: b.x + b.width / 2, y: b.y + b.height / 2 }; } } return best;`);
    await d.press(w.x, w.y, 900); await nap(1100); const e = await d.js(RANGE); if (!e) throw new Error('nothing chosen');
    const p = which === 'end' ? [e.z[0], e.z[2] + 5] : [e.a[0], e.a[1] - 5], s = which === 'end' ? -1 : 1; await d.js(LOG);
    const a = [d.at(...p), { type: 'pointerDown', button: 0 }, { type: 'pause', duration: 60 + WAIT }]; for (let k = 1; k <= 10; k++) a.push(d.at(p[0] + s * 7 * k, p[1] - s * 4.4 * k, 40)); a.push({ type: 'pause', duration: 300 }, { type: 'pointerUp', button: 0 });
    await d.fingers(a); await nap(1000); const f = await d.js(RANGE), said = await d.js(SAID);
    const still = f && (which === 'end' ? Math.hypot(f.a[0] - e.a[0], f.a[1] - e.a[1]) : Math.hypot(f.z[0] - e.z[0], f.z[1] - e.z[1])) < 3, went = f && f.s.length > e.s.length + 5;
    if (!still || !went) throw new Error(JSON.stringify({ still, went, was: e.s, is: f?.s.slice(0, 60), ...said }));
    return [e.s, f.s.slice(0, 60), said]; }])).flat(),
] : [
  ['the Quran, page 5', async () => { await d.open(); await d.place(); await past(d); await d.js(`const { openBook } = await import('/js/reader.js'); await openBook(1000003442, 0, 4); return 1`); await d.until(`return document.querySelectorAll('.mushaf .mw').length > 60`, 30e3); await nap(3000); return d.js('return [innerWidth, innerHeight]'); }],
  ...Array.from({ length: N }, (_, i) => ['as', 'near'].flatMap((way) => ['end', 'beginning'].map((which) => [`${i + 1} ${way}: its ${which} after ${WAIT} ms`, async () => {
    const [w, h] = await d.js('return [innerWidth, innerHeight]'); await d.js(NEAR.replace('%', way === 'near')); await d.js('getSelection().removeAllRanges(); return 1'); await nap(500); await d.press(w * 0.25, h * 0.36, 900); await nap(1100);
    const e = await d.js(ENDS); if (!e) throw new Error('nothing chosen');
    const p = which === 'end' ? [e.z[0], e.z[2] + 5] : [e.a[0], e.a[1] - 5]; await d.js(LOG);
    const a = [d.at(...p), { type: 'pointerDown', button: 0 }, { type: 'pause', duration: 60 + WAIT }]; for (let k = 1; k <= 10; k++) a.push(d.at(p[0] - 7 * k, p[1] + 4.4 * k, 40)); a.push({ type: 'pause', duration: 300 }, { type: 'pointerUp', button: 0 });
    await d.fingers(a); await nap(1000); const f = await d.js(ENDS), said = await d.js(SAID);
    // (the end that was not touched is where it was, and the other one moved)
    const still = f && (which === 'end' ? Math.hypot(f.a[0] - e.a[0], f.a[1] - e.a[1]) : Math.hypot(f.z[0] - e.z[0], f.z[1] - e.z[1])) < 3, went = f && (which === 'end' ? Math.hypot(f.z[0] - e.z[0], f.z[1] - e.z[1]) : Math.hypot(f.a[0] - e.a[0], f.a[1] - e.a[1])) > 20;
    if (!still || !went) throw new Error(JSON.stringify({ still, went, ...said }));
    return said; }]))).flat(),
]);
