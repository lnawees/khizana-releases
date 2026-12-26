// One button pressed for so many ms, again and again: does the page answer each time, and what did it hear?
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
const EAR = `window.__t = []; if (!window.__tt) { window.__tt = 1; for (const k of ['touchstart', 'touchmove', 'touchend', 'touchcancel', 'mousedown', 'mouseup', 'click', 'contextmenu', 'selectionchange', 'scroll']) window.addEventListener(k, (e) => window.__t.push(k + (e.isTrusted ? '' : '*') + '@' + Math.round(performance.now() - window.__t0) + (e.defaultPrevented ? '!' : '')), true); } window.__t0 = performance.now(); return 1`;
const home = (d) => d.js(`const { actions } = await import('/js/actions.js'); const { S } = await import('/js/state.js'); S.menu = null; S.ctx = null; S.dialog = null; await actions.home(document.createElement('b')); return 1`);
export default (d) => [
  ['home', async () => { await d.open(); await d.place(); await past(d); return 1; }],
  ...[60, 150, 250, 300, 350, 400, 450, 500, 550, 650].map((ms) => [`${ms} ms`, async () => {
    const said = [];
    for (let i = 0; i < 4; i++) {
      await home(d); await nap(700); const p = await d.where('[data-act=allbooks]'); await d.js(EAR); await d.press(p.x, p.y, ms); await nap(1100);
      said.push(await d.js(`const { S } = await import('/js/state.js'); return (S.view === 'online' ? 'yes ' : 'NO ') + window.__t.join(' ')`));
    }
    return said.join('\n     '); }]),
];
