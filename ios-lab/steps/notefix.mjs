// iOS 16.4 leaves a word chosen in the page chosen while the page itself focuses a note's box, and the letters typed go nowhere: what cures it?
import { nap } from '../tools/drive.mjs';
import { flowing, toBook } from './reader.mjs';
import { word } from './boxes.mjs';

const KEYS = { a: [65, 917], s: [139, 917], d: [214, 917] };
const ST = `const a = document.activeElement, s = getSelection(); return { in: a?.dataset?.in || a?.tagName, v: a?.value, at: [a?.selectionStart, a?.selectionEnd], sel: [s.type, s.rangeCount, String(s).slice(0, 20), s.anchorNode?.nodeName], foc: document.hasFocus(), h: innerHeight }`;
const keys = async (d) => { for (const k of 'asd') { await d.tap(KEYS[k][0] - d.off.x, KEYS[k][1] - d.off.y); await nap(250); } await nap(500); };
const shut = (d) => d.js(`const { S } = await import('/js/state.js'); document.activeElement?.blur(); S.dialog = null; (await import('/js/app.js')).render(); getSelection().removeAllRanges(); return 1`);
const FIX = {
  'as it is': '',
  'at focusin: ranges taken away, the caret set': `getSelection().removeAllRanges(); e.target.setSelectionRange(e.target.selectionStart, e.target.selectionEnd)`,
  'at focusin: the caret set': `e.target.setSelectionRange(e.target.selectionStart, e.target.selectionEnd)`,
  'at focusin: ranges taken away': `getSelection().removeAllRanges()`,
  'at focusin: select()': `e.target.select()`,
};
export default (d) => [
  ['a book, at a page of text', async () => { await toBook(d); await flowing(d); await d.js(`const { gotoPage } = await import('/js/reader.js'), { S } = await import('/js/state.js'); await gotoPage(S.reader.part, 11, true); return 1`); await nap(2000); await d.place(); return d.off; }],
  ...Object.entries(FIX).map(([name, code]) => [name, async () => {
    await d.js(`if (window.__fx) document.removeEventListener('focusin', __fx, true); window.__fx = (e) => { if (!e.target.matches('textarea, input')) return; const s = getSelection(); if (s.isCollapsed) return; ${code} }; document.addEventListener('focusin', __fx, true); return 1`);
    await word(d); await d.tapOn('.selbar [data-v=note]'); await nap(1800); const a = await d.js(ST); await keys(d); const b = await d.js(ST); await d.type(' def'); await nap(600); const c = await d.js(ST); await shut(d); await nap(900); return [a, b, c].map((x) => `\n    ${JSON.stringify(x)}`).join(''); }]),
];
