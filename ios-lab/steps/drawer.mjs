// The side menu closed by a tap on the dim beside it, near the edge and in the middle: what the page is told of the tap, and whether it closes.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const Q = `const { S } = await import('/js/state.js'); const e = document.elementFromPoint(40, innerHeight * 0.6), dr = document.querySelector('.drawer')?.getBoundingClientRect(); return { drawer: S.drawer, at40: e && (e.className || e.tagName), dr: dr && [Math.round(dr.left), Math.round(dr.right)], cls: document.body.className, w: [innerWidth, innerHeight] }`;
const EARS = `window.__told ||= []; __told.length = 0; if (!window.__ears) { __ears = 1; for (const k of ['pointerdown', 'pointerup', 'pointercancel', 'touchstart', 'touchmove', 'touchend', 'touchcancel', 'mousedown', 'mouseup', 'click']) window.addEventListener(k, (e) => __told.push(Math.round(performance.now()) + ' ' + k + ' ' + (e.target.className || e.target.tagName)), true); } return 1`;
export default (d) => [
  ['home', async () => { await d.open(); await d.place(); await past(d); await nap(700); return d.js(Q); }],
  ...[40, 60, 200, 400].map((x) => [`a tap on the dim at ${x}`, async () => {
    await d.js(`const { setDrawer } = await import('/js/pieces.js'); setDrawer(false); return 1`); await nap(600);
    await d.js(`const { actions } = await import('/js/actions.js'); await actions.drawer(document.createElement('b')); return 1`); await nap(1100); await d.shot(`drawer-${x}`); const a = await d.js(Q); await d.js(EARS);
    await d.tap(x, a.w[1] * 0.6); await nap(1200); const b = await d.js(Q), told = await d.js('return __told.splice(0)'); await d.shot(`after-${x}`);
    if (!a.drawer || b.drawer) throw new Error(JSON.stringify([a, b, told])); return [a, b, told];
  }]),
];
