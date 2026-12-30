// The keys of a keyboard joined to an iPad, pressed on the Mac's own (the Simulator's window in front, «Connect Hardware Keyboard» on), for what
// XCTest types never reached the page (keys2.mjs): from when does the page hear them, and what do they do?
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
import { flowing, toBook } from './reader.mjs';

const CODE = { down: 125, up: 126, left: 123, right: 124, pagedown: 121, pageup: 116, home: 115, end: 119, space: 49, tab: 48, esc: 53, enter: 36, f: 3, l: 37, t: 17, equal: 24, minus: 27, zero: 29, a: 0, b: 11 };
const osa = (...l) => { try { return execSync(`osascript ${l.map((x) => `-e ${JSON.stringify(x)}`).join(' ')}`, { encoding: 'utf8', timeout: 20e3, stdio: ['ignore', 'pipe', 'pipe'] }).trim(); } catch (e) { return 'OSA ' + String(e.stderr || e.message).trim().slice(0, 200); } };
/** The iPad's own window before the iPhone's, where a Mac has both. */
const FRONT = 'tell application "System Events" to tell process "Simulator" to perform action "AXRaise" of (first window whose name contains "iPad")';
const key = (k, mods = []) => osa('tell application "Simulator" to activate', FRONT, 'delay 0.15', `tell application "System Events" to key code ${CODE[k]}${mods.length ? ` using {${mods.map((m) => m + ' down').join(', ')}}` : ''}`);
const EARS = `if (!window.__k) { window.__k = []; for (const k of ['keydown', 'keyup', 'focusin', 'blur', 'focus', 'beforeinput']) window.addEventListener(k, (e) => __k.push(k + (e.key ? ' ' + e.key + (e.metaKey ? ' cmd' : '') + (e.defaultPrevented ? ' P' : '') : '')), true); } __k.length = 0; return document.hasFocus() + ' ' + (document.activeElement?.className || document.activeElement?.nodeName)`;
const T = `const { S } = await import('/js/state.js'); const m = document.querySelector('.reader [data-keep=main]') || document.scrollingElement; return [Math.round(m.scrollTop), S.view, S.reader?.idx, S.dialog?.kind || S.menu || '', document.querySelector('[data-in=find], [data-in=rfind]') === document.activeElement]`;
const press = async (d, list) => { const out = []; for (const [k, ...m] of list) { const f = await d.js(EARS), a = await d.js(T), said = key(k, m); await nap(1100); let b, l = ''; try { b = await d.js(T, 5e3); l = (await d.js('return __k')).join(', '); } catch { b = 'the page does not answer'; } out.push(`\n     ${[...m, k].join('+')}: ${JSON.stringify(a)} → ${JSON.stringify(b)} [${l}] (${f})${said ? ' ' + said : ''}`); } return out.join(''); };
const PAGES = [['down'], ['pagedown'], ['space'], ['left'], ['right'], ['end'], ['home']];
export default (d) => [
  ['the Simulator’s window in front', async () => {
    const id = fs.readFileSync(`/tmp/${d.kind}.udid`, 'utf8').trim(); execSync('defaults write com.apple.iphonesimulator ConnectHardwareKeyboard -bool true'); execSync(`open -a Simulator --args -CurrentDeviceUDID ${id}`); await nap(12e3);
    return [osa('tell application "Simulator" to activate', 'delay 1', FRONT, 'delay 1', 'tell application "System Events" to get name of first process whose frontmost is true'), osa('tell application "System Events" to tell process "Simulator" to get name of windows')];
  }],
  ['home, nothing touched', async () => { await d.open(); await d.place(); await past(d); await nap(1500); return press(d, [['down'], ['pagedown'], ['tab']]); }],
  ['after a finger on nothing', async () => { await d.tap(400, 66); await nap(700); const r = await press(d, [['down'], ['pagedown'], ['tab'], ['f', 'command']]); await d.shot('home'); return r; }],
  ['a book, opened by the page itself', async () => { await toBook(d); await flowing(d); await d.js(`const { gotoPage } = await import('/js/reader.js'), { S } = await import('/js/state.js'); await gotoPage(S.reader.part, 11, true); return 1`); await nap(2000); return press(d, PAGES); }],
  ['after a finger in the middle of it', async () => { await d.tap(410, 500); await nap(900); const r = await press(d, PAGES); await d.shot('book'); return r; }],
  ['cmd and a letter', async () => { const r = await press(d, [['f', 'command'], ['esc'], ['equal', 'command'], ['zero', 'command'], ['f', 'control'], ['esc']]); await d.shot('cmd'); return r; }],
  ['a letter typed in a box', async () => { await d.js(`const { actions } = await import('/js/actions.js'); actions.gotodlg(document.createElement('b')); return 1`); await nap(1200); await d.tapOn('[data-in=gotopage]'); await nap(900); const r = await press(d, [['zero'], ['enter']]); await d.shot('typed'); return r; }],
];
