// The keys of a real keyboard on an iPad (tools/pointer.sh put, first): does the page hear them, from when, and what do they do?
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
import { flowing, toBook } from './reader.mjs';

const CMD = 16;
const key = (d, k, modifierFlags = 0) => d.ask('POST', `${d.s}/wda/element/0/keyboardInput`, { keys: [modifierFlags ? { key: k, modifierFlags } : k] });
const hand = (d, how, x, y, o = {}) => d.ask('POST', `${d.s}/wda/kzpointer`, { how, x: Math.round(x + d.off.x), y: Math.round(y + d.off.y), ...o });
const EARS = `if (!window.__k) { window.__k = []; for (const k of ['keydown', 'keyup', 'keypress', 'focusin', 'blur', 'focus']) window.addEventListener(k, (e) => __k.push(k + (e.key ? ' ' + e.key + (e.metaKey ? ' cmd' : '') : '')), true); } __k.length = 0; return [document.hasFocus(), document.activeElement?.tagName]`;
const T = `const m = document.querySelector('.reader [data-keep=main]') || document.scrollingElement; return [Math.round(m.scrollTop), document.querySelector('[data-act=gotodlg]')?.innerText || '', document.visibilityState]`;
const press = async (d, list) => { const out = []; for (const [k, m] of list) { const f = await d.js(EARS), a = await d.js(T); await key(d, k, m); await nap(900); let b; try { b = await d.js(T, 5e3); } catch { b = 'the page does not answer'; } out.push(`\n     ${m ? 'cmd+' : ''}${k.replace('XCUIKeyboardKey', '')}: ${JSON.stringify(f)} ${JSON.stringify(await d.js('return __k', 5e3).catch(() => '-'))} ${JSON.stringify([a, b])}`); } return out.join(''); };
const PAGES = [['XCUIKeyboardKeyDownArrow'], ['XCUIKeyboardKeyPageDown'], [' '], ['XCUIKeyboardKeyLeftArrow'], ['XCUIKeyboardKeyRightArrow']];
export default (d) => [
  ['home, nothing touched', async () => { await d.open(); await d.place(); await past(d); await nap(1500); return press(d, [['XCUIKeyboardKeyDownArrow'], ['XCUIKeyboardKeyPageDown'], ['XCUIKeyboardKeyTab']]); }],
  ['after a finger on nothing', async () => { await d.tap(400, 66); await nap(700); return press(d, [['XCUIKeyboardKeyDownArrow'], ['XCUIKeyboardKeyPageDown'], ['XCUIKeyboardKeyTab']]); }],
  ['a book, opened by the page itself', async () => { await toBook(d); await flowing(d); await d.js(`const { gotoPage } = await import('/js/reader.js'), { S } = await import('/js/state.js'); await gotoPage(S.reader.part, 11, true); return 1`); await nap(2000); return press(d, PAGES); }],
  ['after a finger in the middle of it', async () => { await d.tap(410, 500); await nap(900); return press(d, PAGES); }],
  ['after a click of the mouse', async () => { await hand(d, 'hover', 400, 480); await nap(300); await hand(d, 'click', 410, 500); await nap(900); return press(d, PAGES); }],
  ['cmd and a letter', () => press(d, [['f', CMD], ['XCUIKeyboardKeyEscape'], ['=', CMD], ['0', CMD], ['t', CMD]])],
  ['home by the pointer, rolled down', async () => { await d.js(`const { actions } = await import('/js/actions.js'); await actions.home(document.createElement('b')); return 1`); await nap(1200); const a = await d.js(T); await hand(d, 'scroll', 400, 600, { dx: 0, dy: 500 }); await nap(1500); return [a, await d.js(T)]; }],
  ['cmd+W', async () => { const r = await press(d, [['w', CMD]]); await d.shot('w'); return r; }],
];
