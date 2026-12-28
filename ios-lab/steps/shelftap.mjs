// «رف جديد» on an iPhone: a name typed, then «إلغاء»: is the first tap lost?  With everything the page heard of it.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const EARS = `if (!window.__s) { window.__s = []; const w = window.__s, t0 = performance.now(); for (const k of ['touchstart', 'touchend', 'touchcancel', 'pointerdown', 'pointerup', 'pointercancel', 'mousedown', 'mouseup', 'click', 'focusin', 'focusout', 'change', 'input', 'compositionstart', 'compositionend']) window.addEventListener(k, (e) => w.push(Math.round(performance.now()) + ' ' + k + ' ' + (e.target.dataset?.act || e.target.dataset?.in || e.target.tagName || e.target.nodeName) + (e.target.isConnected === false ? ' GONE' : '') + (e.defaultPrevented ? ' prevented' : '')), true);
  window.addEventListener('resize', () => w.push(Math.round(performance.now()) + ' resize ' + innerHeight)); new MutationObserver((m) => w.push(Math.round(performance.now()) + ' dom ' + m.length + ' ' + (m[0].target.className || m[0].target.id || m[0].target.tagName))).observe(document.querySelector('#app'), { childList: true, subtree: true }); } __s.length = 0; return 1`;
const act = (d, name) => d.js(`const { actions } = await import('/js/actions.js'); await actions.${name}(document.createElement('b')); return 1`);
const one = (d, name, words, wait) => [name, async () => {
  await act(d, 'home').catch(() => 0); await d.js(`const { S } = await import('/js/state.js'); if (S.dialog) { S.dialog = null; document.activeElement?.blur(); (await import('/js/app.js')).render(); } return 1`); await nap(900);
  await act(d, 'newshelf'); await nap(1500); if (words) { await d.type(words); await nap(wait); } await d.js(EARS);
  const p = await d.tapOn('.overlay [data-act=closedialog]'); await nap(1400);
  const over = await d.js(`return document.querySelectorAll('.overlay').length`), ev = await d.js(`const a = __s, t = +(a[0] || '0').split(' ')[0]; return a.map((x) => (+x.split(' ')[0] - t) + ' ' + x.split(' ').slice(1).join(' ')).slice(0, 40).join(' | ')`);
  if (over) throw new Error(JSON.stringify({ p: [Math.round(p.x), Math.round(p.y)], ev })); return ev; }];
export default (d) => [
  ['home', async () => { await d.open(); await d.place(); await past(d); return 1; }],
  one(d, 'nothing typed', '', 0), one(d, 'one word', 'كتب', 700), one(d, 'two words', 'كتب الفقه', 700), one(d, 'two words again', 'كتب الفقه', 700), one(d, 'two words, later', 'كتب الفقه', 2500), one(d, 'Latin', 'abc def', 700), one(d, 'Latin again', 'abc def', 700),
];
