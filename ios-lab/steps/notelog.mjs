// iOS 16.4: who keeps a word of the page chosen while a note's box has the keyboard?  Every change of the choice, and who asked for it.
import { nap } from '../tools/drive.mjs';
import { flowing, toBook } from './reader.mjs';
import { word } from './boxes.mjs';

const LOG = `const L = window.__q = []; const t0 = performance.now(), say = (x) => { const s = getSelection(); L.push(Math.round(performance.now() - t0) + ' ' + x + ' [' + s.type + ' ' + String(s).slice(0, 12) + ' in ' + (document.activeElement?.dataset?.in || document.activeElement?.tagName) + ']'); };
  if (!window.__qw) { window.__qw = 1; window.__qs = say;
    for (const n of ['removeAllRanges', 'empty', 'addRange', 'setBaseAndExtent', 'collapse', 'setPosition', 'extend', 'modify']) { const was = Selection.prototype[n]; if (was) Selection.prototype[n] = function (...a) { __qs('CALL ' + n + ' ' + (new Error().stack || '').split('\\n').slice(1, 4).map((l) => l.replace(/^(.*)@.*\\/(.*)$/, '$1@$2')).join(' < ')); const r = was.apply(this, a); __qs('after ' + n); return r; }; }
    const f = HTMLElement.prototype.focus; HTMLElement.prototype.focus = function (...a) { __qs('CALL focus ' + (this.dataset?.in || this.tagName)); const r = f.apply(this, a); __qs('after focus'); return r; };
    for (const k of ['touchstart', 'touchend', 'touchcancel', 'mousedown', 'mouseup', 'click', 'focusin', 'focusout', 'selectionchange', 'selectstart', 'keydown', 'beforeinput', 'input']) window.addEventListener(k, (e) => __qs(k + ' ' + (e.target?.dataset?.in || e.target?.dataset?.v || e.target?.className || e.target?.nodeName || '') + (k === 'focusin' ? ' BY ' + (new Error().stack || '').split('\\n').slice(1, 6).map((l) => l.replace(/^(.*)@.*\\/(.*)$/, '$1@$2')).join(' < ') : '')), true); }
  else window.__qs = say; return 1`;
const shut = (d) => d.js(`const { S } = await import('/js/state.js'); document.activeElement?.blur(); S.dialog = null; (await import('/js/app.js')).render(); getSelection().removeAllRanges(); return 1`);
export default (d) => [
  ['a book, at a page of text', async () => { await toBook(d); await flowing(d); await d.js(`const { gotoPage } = await import('/js/reader.js'), { S } = await import('/js/state.js'); await gotoPage(S.reader.part, 11, true); return 1`); await nap(2000); await d.place(); return d.off; }],
  ['a note on a chosen word', async () => { await word(d); await d.js(LOG); await d.tapOn('.selbar [data-v=note]'); await nap(2200); const a = await d.js('return __q.join("\\n      ")'); await d.js('__q.length = 0; return 1'); await d.type('ab'); await nap(700); const b = await d.js('return __q.join("\\n      ")'); await shut(d); await nap(900); return `\n      ${a}\n    typed:\n      ${b}`; }],
  ['a note on a chosen word, its choice let go before', async () => { await word(d); await d.js(LOG); await d.js(`const b = document.querySelector('.selbar [data-v=note]'); b.addEventListener('click', () => getSelection().removeAllRanges(), true); return 1`); await d.tapOn('.selbar [data-v=note]'); await nap(2200); const a = await d.js('return __q.join("\\n      ")'); await d.js('__q.length = 0; return 1'); await d.type('ab'); await nap(700); const b = await d.js('return __q.join("\\n      ")'); await shut(d); return `\n      ${a}\n    typed:\n      ${b}`; }],
];
