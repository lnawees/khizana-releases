// QRN-3: the system chooses its own words as a verse is held, and they are seen for a moment before the verse is. Ways of keeping it from
// choosing at all, tried in the page as it is: what the choice was at every change of it, and when (ms after the finger landed).
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const PUT = `if (!window.__u) { const U = window.__u = { v: {}, log: [], t: 0, w: null };
  const st = document.createElement('style'); st.textContent = '.mushaf .mtext, .mushaf .mtext * { -webkit-user-select: none !important; user-select: none !important }'; document.head.append(st); st.disabled = true; U.st = st;
  addEventListener('touchstart', (ev) => { U.t = performance.now(); U.log.length = 0; U.w = ev.target.closest?.('.mushaf .mw'); if (U.w && U.v.word) U.w.style.webkitUserSelect = 'none'; }, { capture: true, passive: true });
  addEventListener('contextmenu', (ev) => { if (ev.isTrusted) { U.log.push([Math.round(performance.now() - U.t), 'the system’s own contextmenu']); return; }
    if (U.v.late && !ev.__late) { ev.stopImmediatePropagation(); const el = ev.target, o = { bubbles: true, cancelable: true, composed: true, view: window, button: 2, clientX: ev.clientX, clientY: ev.clientY }; setTimeout(() => { const e = new MouseEvent('contextmenu', o); e.__late = true; el.dispatchEvent(e); }, U.v.late); return; }
    st.disabled = true; if (U.w) U.w.style.webkitUserSelect = ''; U.log.push([Math.round(performance.now() - U.t), 'hold']); }, true);
  for (const k of ['touchend', 'touchcancel']) addEventListener(k, () => { U.log.push([Math.round(performance.now() - U.t), k]); if (U.w) U.w.style.webkitUserSelect = ''; }, { capture: true, passive: true });
  document.addEventListener('selectionchange', () => { const s = getSelection(); U.log.push([Math.round(performance.now() - U.t), String(s).length]); if (s.isCollapsed) st.disabled = !U.v.still; }, true); }
  Object.assign(__u.v, { word: 0, still: 0, late: 0 }, OPT); getSelection().removeAllRanges(); __u.st.disabled = !__u.v.still; return 1`;
const tremble = (d, x, y, ms) => { const a = [d.at(x, y), { type: 'pointerDown', button: 0 }, { type: 'pause', duration: 300 }]; for (let t = 300, i = 1; t < ms; t += 60, i++) a.push(d.at(x + [0, 2, 3, 1, -2, -3, -1][i % 7], y + [0, 1, -1, 2, -2][i % 5], 30), { type: 'pause', duration: 30 }); a.push({ type: 'pointerUp', button: 0 }); return d.fingers(a); };
const SAY = `const C = await import('/js/mushaf-core.js'); return { log: __u.log.map((x) => x.join(' ')).join(' | '), verses: C.chosenVerses() }`;
export default (d) => [
  ['the Quran, page 5', async () => { await d.open(); await d.place(); await past(d); await d.js(`const { openBook } = await import('/js/reader.js'); await openBook(1000003442, 0, 4); return 1`); await d.until(`return document.querySelectorAll('.mushaf .mw').length > 60`, 30e3); await nap(3000); return d.js('return [innerWidth, innerHeight]'); }],
  ...[['as it is', {}], ['the word', { word: 1 }], ['the word, 40 ms later', { word: 1, late: 40 }], ['the page', { still: 1 }], ['the page, 40 ms later', { still: 1, late: 40 }], ['the page, 90 ms later', { still: 1, late: 90 }]].map(([name, o]) => [name, async () => {
    const [w, h] = await d.js('return [innerWidth, innerHeight]'), out = [];
    for (const how of ['still', 'trembling']) { await d.js(PUT.replace('OPT', JSON.stringify(o))); await nap(500); await (how === 'still' ? d.press(w * 0.25, h * 0.36, 1500) : tremble(d, w * 0.25, h * 0.36, 1500)); await nap(1100); const r = await d.js(SAY); out.push(`${how}: ${r.log} -> ${JSON.stringify(r.verses)}`); }
    await d.js(`__u.st.disabled = true; getSelection().removeAllRanges(); return 1`); return out; }]),
  ['chosen already, held again: the word', async () => {
    const [w, h] = await d.js('return [innerWidth, innerHeight]'); await d.js(PUT.replace('OPT', '{"word":1,"late":40}')); await d.press(w * 0.25, h * 0.36, 900); await nap(900); const a = await d.js(SAY); await d.press(w * 0.4, h * 0.36, 900); await nap(900); const b = await d.js(SAY); await d.js(`getSelection().removeAllRanges(); return 1`); return [a, b]; }],
];
