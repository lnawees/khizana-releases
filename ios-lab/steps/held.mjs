// QRN-3 on an old iOS: what changes the choice of a verse held, and when. HOLDS: how long the finger stays (ms).
import { nap } from '../tools/drive.mjs';
import mushaf from './mushaf.mjs';

const EAR = `const L = window.__L = [], t0 = performance.now();
  const at = (n, o) => (n ? (n.nodeType === 3 ? (n.parentElement?.className || n.parentElement?.tagName) + ':' + n.data.slice(0, 14) : (n.className || n.tagName)) + '@' + o : '-');
  const say = (k) => { const s = getSelection(); L.push([Math.round(performance.now() - t0), k, String(s).length, at(s.anchorNode, s.anchorOffset), at(s.focusNode, s.focusOffset)]); };
  if (!window.__ear) { window.__ear = true; for (const k of ['touchstart', 'touchend', 'touchcancel', 'pointerup', 'pointercancel', 'contextmenu', 'selectionchange', 'selectstart', 'mousedown', 'mouseup', 'click']) document.addEventListener(k, () => window.__say(k), true); }
  window.__say = say; getSelection().removeAllRanges(); return true;`;
export default (d) => [
  ...mushaf(d).slice(0, 2),
  ['page 5', async () => { await d.js(`const { gotoPage } = await import('/js/reader.js'), { S } = await import('/js/state.js'); await gotoPage(S.reader.part, 4, true); return true`); await nap(2500); return d.js(`return [...document.querySelectorAll('.mushaf .mw')].length`); }],
  ...(process.env.HOLDS || '600 800 1600').split(' ').flatMap((ms) => [[200, 380], [420, 380], [300, 620]].map(([x, y]) => [`held ${ms} at ${x},${y}`, async () => {
    await d.js(EAR); await nap(400); await d.press(x, y, +ms); await nap(1500);
    const r = await d.js(`const s = getSelection(); return { sel: String(s), log: window.__L }`);
    console.log('   ' + r.log.map((l) => l.join(' ')).join('\n   ')); await d.tap(60, 1000); await nap(700); return r.sel; }])),
];
