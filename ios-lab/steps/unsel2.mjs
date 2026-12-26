// QRN-3, the second look (unsel.mjs): a finger that trembles on iOS 26 still got the system's own words as it left. The words near the finger,
// and what lies between the words, kept from being chosen: at three places, still and trembling, and a verse chosen already held again.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const PUT = `if (!window.__u) { const U = window.__u = { v: {}, log: [], t: 0, w: [] };
  const st = document.createElement('style'); st.textContent = '.mushaf { -webkit-user-select: none; user-select: none } .mushaf .mw { -webkit-user-select: text; user-select: text }'; document.head.append(st); st.disabled = true; U.st = st;
  const free = () => { for (const w of U.w) w.style.webkitUserSelect = ''; U.w = []; };
  const near = (x, y) => { const out = new Set(), r = U.v.near; for (const dx of [-r, 0, r]) for (const dy of [-r, 0, r]) { const w = document.elementFromPoint(x + dx, y + dy)?.closest('.mushaf .mw'); if (w) out.add(w); } return [...out]; };
  addEventListener('touchstart', (ev) => { U.t = performance.now(); U.log.length = 0; free(); const t = ev.touches[0]; if (!ev.target.closest?.('.mushaf .mw') || !U.v.on) return; U.w = near(t.clientX, t.clientY); for (const w of U.w) w.style.webkitUserSelect = 'none'; U.log.push([U.w.length, 'words, ' + Math.round((performance.now() - U.t) * 10) / 10 + ' ms']); }, { capture: true, passive: true });
  addEventListener('contextmenu', (ev) => { if (ev.isTrusted) { U.log.push([Math.round(performance.now() - U.t), 'the system’s own contextmenu']); return; }
    if (U.v.late && !ev.__late) { ev.stopImmediatePropagation(); const el = ev.target, o = { bubbles: true, cancelable: true, composed: true, view: window, button: 2, clientX: ev.clientX, clientY: ev.clientY }; setTimeout(() => { const e = new MouseEvent('contextmenu', o); e.__late = true; el.dispatchEvent(e); }, U.v.late); return; }
    free(); U.log.push([Math.round(performance.now() - U.t), 'hold']); }, true);
  for (const k of ['touchend', 'touchcancel']) addEventListener(k, () => { U.log.push([Math.round(performance.now() - U.t), k]); free(); }, { capture: true, passive: true });
  document.addEventListener('selectionchange', () => { const s = getSelection(); U.log.push([Math.round(performance.now() - U.t), String(s).length]); }, true); }
  Object.assign(__u.v, { on: 0, near: 0, late: 0, gaps: 0 }, OPT); getSelection().removeAllRanges(); __u.st.disabled = !__u.v.gaps; return 1`;
const tremble = (d, x, y, ms) => { const a = [d.at(x, y), { type: 'pointerDown', button: 0 }, { type: 'pause', duration: 300 }]; for (let t = 300, i = 1; t < ms; t += 60, i++) a.push(d.at(x + [0, 2, 3, 1, -2, -3, -1][i % 7], y + [0, 1, -1, 2, -2][i % 5], 30), { type: 'pause', duration: 30 }); a.push({ type: 'pointerUp', button: 0 }); return d.fingers(a); };
const SAY = `const C = await import('/js/mushaf-core.js'); return { log: __u.log.map((x) => x.join(' ')).join(' | '), verses: C.chosenVerses() }`;
export default (d) => [
  ['the Quran, page 5', async () => { await d.open(); await d.place(); await past(d); await d.js(`const { openBook } = await import('/js/reader.js'); await openBook(1000003442, 0, 4); return 1`); await d.until(`return document.querySelectorAll('.mushaf .mw').length > 60`, 30e3); await nap(3000); return d.js(`const at = (fx, fy) => [[0,0],[2,1],[3,-1],[1,2],[-2,-2],[-3,0],[0,14],[0,-14],[14,0],[-14,0]].map(([a, b]) => { const e = document.elementFromPoint(innerWidth * fx + a, innerHeight * fy + b); return e.className + (e.dataset.v ? ':' + e.dataset.v + ':' + [...e.parentElement.children].indexOf(e) : ''); }); return [innerWidth, innerHeight, at(0.25, 0.36), at(0.52, 0.36), at(0.37, 0.58)]`); }],
  ...[['the word', { on: 1, late: 50 }], ['the words near', { on: 1, near: 14, late: 50 }], ['the word, and the gaps', { on: 1, late: 50, gaps: 1 }], ['the words near, and the gaps', { on: 1, near: 14, late: 50, gaps: 1 }]].flatMap(([name, o]) => [[name, async () => {
    const [w, h] = await d.js('return [innerWidth, innerHeight]'), out = [];
    for (const [fx, fy] of [[0.25, 0.36], [0.52, 0.36], [0.37, 0.58]]) for (const how of ['still', 'trembling']) { await d.js(PUT.replace('OPT', JSON.stringify(o))); await nap(400); await (how === 'still' ? d.press(w * fx, h * fy, 1100) : tremble(d, w * fx, h * fy, 1100)); await nap(900); const r = await d.js(SAY); out.push(`${fx} ${how}: ${r.log} -> ${JSON.stringify(r.verses)}`); }
    return out; }],
  [`${name}: chosen already, held again`, async () => {
    const [w, h] = await d.js('return [innerWidth, innerHeight]'), out = []; await d.js(PUT.replace('OPT', JSON.stringify(o))); await d.press(w * 0.25, h * 0.36, 900); await nap(900); for (const fx of [0.4, 0.6]) { await d.press(w * fx, h * 0.36, 900); await nap(900); const b = await d.js(SAY); out.push(b.log + ' -> ' + JSON.stringify(b.verses)); } await d.js(`getSelection().removeAllRanges(); return 1`); return out; }]]),
];
