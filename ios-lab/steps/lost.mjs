// A tap right after typing that the page never hears of (shelftap.mjs, iOS 26.5): how often, and is it the keyboard's own correction that
// takes it?  WAYS: as it is; the box told not to correct; nothing typed; typed, then a second's more rest; on the dimmed page.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const N = +(process.env.TIMES || 6), WAYS = (process.env.WAYS || 'as,off,none,rest').split(',');
const act = (d, name) => d.js(`const { actions } = await import('/js/actions.js'); await actions.${name}(document.createElement('b')); return 1`);
const EARS = `if (!window.__l) { window.__l = []; for (const k of ['touchstart', 'touchend', 'touchcancel', 'pointerdown', 'pointercancel', 'click', 'mousedown', 'gesturestart']) window.addEventListener(k, (e) => __l.push(k), true); } __l.length = 0; return 1`;
export default (d) => [
  ['home', async () => { await d.open(); await d.place(); await past(d); await nap(800); return 1; }],
  ...WAYS.map((way) => [way, async () => {
    const heard = [];
    for (let i = 0; i < N; i++) {
      await d.js(`const { S } = await import('/js/state.js'); document.activeElement?.blur(); if (S.dialog) { S.dialog = null; (await import('/js/app.js')).render(); } return 1`); await nap(1100);
      await act(d, 'newshelf'); await nap(1400);
      if (way === 'off') { await d.js(`const e = document.querySelector('[data-in=shelfname]'); e.blur(); e.setAttribute('autocorrect', 'off'); e.setAttribute('spellcheck', 'false'); e.setAttribute('autocapitalize', 'off'); return 1`); await nap(700); await d.tapOn('[data-in=shelfname]'); await nap(1200); }
      if (way !== 'none') await d.type(i % 2 ? 'abc def' : 'كتب الفقه'); await nap(way === 'rest' ? 1700 : 700);
      await d.js(EARS); if (!i) await d.shot(`${way}-before`);
      const p = await d.tapOn('.overlay [data-act=closedialog]'); await nap(1000);
      const l = await d.js('return __l.join(" ")'), open = await d.js(`return document.querySelectorAll('.overlay').length`);
      heard.push(l ? (open ? `HEARD, NOT CLOSED ${l}` : 1) : 0); if (!l) { await d.shot(`${way}-${i}-lost`); await d.tap(p.x, p.y); await nap(900); heard.push(`(again: ${await d.js('return __l.length')})`); }
    }
    return heard.join(' '); }]),
];
