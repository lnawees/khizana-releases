// QRN-3 on an old iOS: what changes the choice of a verse held, and when. HOLDS: how long the finger stays (ms).
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const EAR = `const L = window.__L = [], t0 = performance.now();
  const at = (n, o) => (n ? (n.nodeType === 3 ? (n.parentElement?.className || n.parentElement?.tagName) + ':' + n.data.slice(0, 14) : (n.className || n.tagName)) + '@' + o : '-');
  const say = (k) => { const s = getSelection(); L.push([Math.round(performance.now() - t0), k, String(s).length, at(s.anchorNode, s.anchorOffset), at(s.focusNode, s.focusOffset)]); };
  if (!window.__ear) { window.__ear = true; for (const k of ['touchstart', 'touchend', 'touchcancel', 'pointerup', 'pointercancel', 'contextmenu', 'selectionchange', 'selectstart', 'mousedown', 'mouseup', 'click']) document.addEventListener(k, () => window.__say(k), true); }
  window.__say = say; getSelection().removeAllRanges(); return true;`;
// (a real finger trembles: some points this way and that, all the while it is held)
const tremble = (d, x, y, ms) => { const a = [d.at(x, y), { type: 'pointerDown', button: 0 }, { type: 'pause', duration: 300 }]; for (let t = 300, i = 1; t < ms; t += 60, i++) a.push(d.at(x + [0, 2, 3, 1, -2, -3, -1][i % 7], y + [0, 1, -1, 2, -2][i % 5], 30), { type: 'pause', duration: 30 }); a.push({ type: 'pointerUp', button: 0 }); return d.fingers(a); };
const VERSE = `const s = getSelection(), C = await import('/js/mushaf-core.js'); return { sel: String(s).replace(/\\s+/g, ' '), verses: C.chosenVerses(), log: window.__L, bar: [...document.querySelectorAll('.selbar button')].filter((b) => b.getClientRects().length).length }`;
export default (d) => [
  ['the Quran, page 5', async () => { await d.open(); await d.place(); await past(d); await d.js(`const { openBook } = await import('/js/reader.js'); await openBook(1000003442, 0, 4); return 1`); await d.until(`return document.querySelectorAll('.mushaf .mw').length > 60`, 30e3); await nap(2500); return d.js(`return [...document.querySelectorAll('.mushaf .mw')].length`); }],
  ...['still 800', 'still 1600', 'trembling 900', 'trembling 1800'].flatMap((how) => [[0.25, 0.36], [0.52, 0.36], [0.37, 0.58]].map(([fx, fy]) => [`${how} at ${fx},${fy}`, async () => {
    const [w, h] = await d.js('return [innerWidth, innerHeight]'), x = w * fx, y = h * fy, ms = +how.split(' ')[1];
    await d.js(EAR); await nap(400); await (how.startsWith('still') ? d.press(x, y, ms) : tremble(d, x, y, ms)); await nap(1100);
    const want = await d.js(`const w = document.elementFromPoint(${x}, ${y})?.closest('.mw'), C = await import('/js/mushaf-core.js'); return w && w.dataset.v != null ? C.pageVerses(+w.closest('.mushaf').dataset.mn)[+w.dataset.v] : null`), r = await d.js(VERSE);
    if (process.env.LOG) console.log('   ' + r.log.map((l) => l.join(' ')).join('\n   '));
    await d.js('getSelection().removeAllRanges(); return 1'); await nap(500);
    if (!want) return ['no word there', r.sel.slice(0, 40)];
    if (r.verses?.length !== 1 || String(r.verses[0]) !== String(want)) throw new Error(JSON.stringify({ want, got: r.verses, sel: r.sel.slice(0, 80) }));
    // (nothing else may have been chosen on the way: it is seen, if only for a moment)
    const ns = r.log.filter((l) => l[1] === 'selectionchange').map((l) => l[2]), other = ns.filter((n) => n && n !== ns.at(-1)); if (other.length) throw new Error(`the system chose for itself: ${r.log.filter((l) => l[1] === 'selectionchange' || l[1] === 'touchend').map((l) => l.slice(0, 3).join(' ')).join(' | ').slice(0, 300)}`);
    return [want, r.log.filter((l) => l[1] === 'selectionchange').length, r.bar]; }])),
  ['a tap on another verse takes in those between', async () => {
    const [w, h] = await d.js('return [innerWidth, innerHeight]'), at = (x, y) => d.js(`const w = document.elementFromPoint(${x}, ${y})?.closest('.mw'), C = await import('/js/mushaf-core.js'); return w && w.dataset.v != null ? C.pageVerses(+w.closest('.mushaf').dataset.mn)[+w.dataset.v] : null`);
    await d.press(w * 0.25, h * 0.36, 800); await nap(1200); const a = (await d.js(VERSE)).verses, want = await at(w * 0.37, h * 0.58);
    await d.tap(w * 0.37, h * 0.58); await nap(1100); const b = (await d.js(VERSE)).verses; await d.shot('verses');
    if (a?.length !== 1 || !(b?.length > 1) || String(b[0]) !== String(a[0]) || String(b.at(-1)) !== String(want)) throw new Error(JSON.stringify({ a, b, want }));
    await d.tap(w * 0.25, h * 0.36); await nap(900); const c = await d.js('return String(getSelection()).length'); if (c) throw new Error(`still chosen: ${c}`); return [a, b, c]; }],
];
