// ANN-16 (khizana PR 429): «عريض» pressed with the caret after a space, then a word typed: the word was not bold the first time. What the page is told meanwhile.
import { nap } from '../tools/drive.mjs';
import { past, toHome } from './look.mjs';
const P = `const { S, live, back } = await import('/js/state.js'), { actions } = await import('/js/actions.js'), { api } = await import('/js/api.js'); const nap = (ms) => new Promise((r) => setTimeout(r, ms)); const act = (a, d = {}) => { const b = document.createElement('button'); Object.assign(b.dataset, d); return actions[a](b); };`;
const EARS = `window.__b = []; const t0 = performance.now(), st = () => { try { return document.queryCommandState('bold') ? 'B' : '-'; } catch { return '?'; } }; const sel = () => { const s = getSelection(); return s.rangeCount ? (s.anchorNode?.nodeName + ':' + s.anchorOffset + (s.isCollapsed ? '' : '..' + s.focusOffset)) : 'none'; };
  if (!window.__earsOn) { window.__earsOn = 1; const was = document.execCommand.bind(document); document.execCommand = (...a) => { const r = was(...a); __b.push(Math.round(performance.now() - window.__t0) + ' exec ' + a[0] + '=' + r + ' ' + window.__st()); return r; };
    for (const k of ['touchstart', 'touchend', 'mousedown', 'click', 'beforeinput', 'input', 'selectionchange', 'compositionstart', 'compositionend', 'focusin', 'focusout', 'keydown']) document.addEventListener(k, (e) => __b.push(Math.round(performance.now() - window.__t0) + ' ' + k + (e.inputType ? ' ' + e.inputType : '') + (e.data ? ' «' + e.data + '»' : '') + (e.key ? ' ' + e.key : '') + ' ' + window.__st() + ' ' + window.__sel()), true); }
  window.__t0 = t0; window.__st = st; window.__sel = sel; return 1`;
const SAID = `return __b.splice(0)`;
const HTML = `return [...document.querySelectorAll('.ned > .nb')].map((b) => b.innerHTML)`;
const round = async (d, first, name) => {
  await d.type(first); await nap(700); await d.js(EARS);
  await d.tapOn('.nfb[data-v="b"]'); await nap(500); const a = await d.js(SAID);
  await d.type('حجة'); await nap(500); const b = await d.js(SAID), h = await d.js(HTML);
  await d.tapOn('.nfb[data-v="b"]'); await nap(400); await d.js(SAID); await d.type(' نعم\n'); await nap(500);
  for (const x of [...a, '— typed', ...b]) console.log('     ' + x); return { name, h };
};
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); await toHome(d); return 1; }],
  ['a new note', async () => { await d.js(`${P} S.notes = null; await act('notes'); await nap(900); return 1`); await d.tapOn(await d.js(`return document.querySelector('.fab') ? '.fab' : '.nt-l [data-act="notenew"]'`)); await nap(2000); return 1; }],
  ['after a word and a space', () => round(d, 'قال ', 'space')],
  ['after a word', () => round(d, 'قال', 'word')],
  ['at an empty line', () => round(d, '', 'empty')],
  ['after a word and a space again', () => round(d, 'ثم قال ', 'space 2')],
  ['a word chosen, then bold', async () => { await d.js(`const b = document.querySelector('.ned > .nb'), t = b.firstChild; getSelection().setBaseAndExtent(t, 0, t, 3); return 1`); await nap(600); await d.tapOn('.nfb[data-v="b"]'); await nap(500); return d.js(HTML); }],
  ['as it was', () => d.js(`${P} const m = await api('mynotes'); for (const n of m.notes) await api('mynote_delete', { uid: n.uid }); await api('mynotes_empty'); S.notes = null; await act('home').catch(() => 0); return 1`)],
];
