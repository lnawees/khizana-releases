// The box of a new note touched right after its window opened, eight times: is it heard, does it take the keyboard, is the window at rest?
import { nap } from '../tools/drive.mjs';
import { flowing, toBook } from './reader.mjs';
import { word } from './boxes.mjs';

const N = +(process.env.TIMES || 8), WAITS = (process.env.WAITS || '1100,700,400,1500').split(',').map(Number);
const EARS = `if (!window.__nt) { window.__nt = []; const t0 = performance.now(); for (const k of ['touchstart', 'touchend', 'touchcancel', 'mousedown', 'click', 'focusin', 'focusout', 'selectionchange']) window.addEventListener(k, (e) => { const s = getSelection(); __nt.push(Math.round(performance.now() - t0) + ' ' + k + ' ' + (e.target?.dataset?.in || e.target?.dataset?.act || e.target?.dataset?.v || e.target?.nodeName || '') + (k === 'selectionchange' ? ' [' + s.type + ' ' + String(s).slice(0, 8) + ']' : '')); }, true); } __nt.length = 0; return 1`;
export default (d) => [
  ['a book, at a page of text', async () => { await toBook(d); await flowing(d); await d.js(`const { gotoPage } = await import('/js/reader.js'), { S } = await import('/js/state.js'); await gotoPage(S.reader.part, 11, true); return 1`); await nap(2000); return 1; }],
  ['the box touched', async () => {
    const out = [];
    for (let i = 0; i < N; i++) {
      const w = WAITS[i % WAITS.length];
      await word(d); await d.tapOn('.selbar [data-v=note]'); await nap(w);
      await d.js(EARS); const p = await d.where('[data-in=noteval]'); await d.tap(p.x, p.y); await nap(1300);
      const r = await d.js(`const e = document.querySelector('[data-in=noteval]'), q = e?.getBoundingClientRect(); return { on: document.activeElement === e, h: innerHeight, at: q && [Math.round(q.top), Math.round(q.bottom)], l: __nt.join(' | ') }`);
      out.push(`${w}: ${r.on ? 'ok' : `NO, touched at ${Math.round(p.x)},${Math.round(p.y)}, the box now ${r.at} of ${r.h}: ${r.l}`}`); if (!r.on) await d.shot(`no-${i}`);
      await d.js(`const { S } = await import('/js/state.js'); document.activeElement?.blur(); S.dialog = null; (await import('/js/app.js')).render(); getSelection().removeAllRanges(); return 1`); await nap(1100);
    }
    return out.join('\n     '); }],
];
