// A note's words typed right after its window opened (iOS 16.4: the driver's typing did not arrive): by the keys on the screen, as a reader
// types, then by the driver; with the word still chosen, and with nothing chosen before.
import { nap } from '../tools/drive.mjs';
import { flowing, toBook } from './reader.mjs';
import { word } from './boxes.mjs';

const KEYS = { a: [65, 917], s: [139, 917], d: [214, 917] }; // (on the screen of an iPad 810 points wide)
const ST = `const a = document.activeElement, s = getSelection(); return { in: a?.dataset?.in || a?.tagName, v: a?.value, at: [a?.selectionStart, a?.selectionEnd], sel: [s.type, s.rangeCount, String(s).slice(0, 20), s.anchorNode?.nodeName], foc: document.hasFocus(), h: innerHeight }`;
const EARS = `if (!window.__k) { window.__k = []; for (const k of ['keydown', 'beforeinput', 'input', 'compositionstart', 'focusin', 'focusout', 'selectionchange']) document.addEventListener(k, (e) => __k.push(k + ':' + (e.data ?? e.key ?? e.target?.dataset?.in ?? '')), true); } __k.length = 0; return 1`;
const keys = async (d) => { for (const k of 'asd') { await d.tap(KEYS[k][0] - d.off.x, KEYS[k][1] - d.off.y); await nap(250); } await nap(500); };
const shut = (d) => d.js(`const { S } = await import('/js/state.js'); document.activeElement?.blur(); S.dialog = null; (await import('/js/app.js')).render(); getSelection().removeAllRanges(); return 1`);
const tries = async (d) => { const out = [await d.js(ST)]; await d.js(EARS); await keys(d); out.push(['keys', await d.js(ST), await d.js('return __k.join(" ")')]); await d.shot('keys'); await d.js(EARS); await d.type('def '); await nap(700); out.push(['driver', await d.js(ST), await d.js('return __k.join(" ")')]); await d.shot('driver'); await d.js(EARS); await d.tapOn(':focus'); await nap(700); await d.type('ghi'); await nap(700); out.push(['touched, driver', await d.js(ST), await d.js('return __k.join(" ")')]); return out; };
const lines = (l) => l.map((x) => `\n    ${JSON.stringify(x)}`).join('');
export default (d) => [
  ['a book, at a page of text', async () => { await toBook(d); await flowing(d); await d.js(`const { gotoPage } = await import('/js/reader.js'), { S } = await import('/js/state.js'); await gotoPage(S.reader.part, 11, true); return 1`); await nap(2000); await d.place(); return d.off; }],
  ['a note on a chosen word', async () => { await word(d); await d.tapOn('.selbar [data-v=note]'); await nap(1800); const l = await tries(d); await shut(d); await nap(900); return lines(l); }],
  ['a shelf, nothing chosen before', async () => { await d.js(`const { actions } = await import('/js/actions.js'); await actions.newshelf(document.createElement('b')); return 1`); await nap(1800); const l = await tries(d); await shut(d); await nap(900); return lines(l); }],
  ['a note, by the page itself, nothing chosen', async () => { await d.js(`const { S } = await import('/js/state.js'); S.dialog = { kind: 'note', ann: { kind: 'highlight', quote: 'x' }, value: '' }; (await import('/js/app.js')).render(); requestAnimationFrame(() => document.querySelector('.dialog [data-in=noteval]').focus()); return 1`); await nap(1800); const l = await tries(d); await shut(d); return lines(l); }],
];
