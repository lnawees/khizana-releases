// Two fingers anywhere but on a book's page: nothing grows (RDR-26, PLAT-9).
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const V = `const v = visualViewport; return { scale: v.scale, w: Math.round(v.width), inner: innerWidth, ua: navigator.userAgent.slice(0, 60), touch: navigator.maxTouchPoints }`;
export default (d) => [
  ['home', async () => { await past(d); await d.js(`const { S } = await import('/js/state.js'), A = await import('/js/app.js'); S.view = 'library'; S.dialog = null; S.menu = null; S.drawer = null; A.render(); return 1`); await nap(900); return d.js(V); }],
  ['two fingers apart', async () => { await d.pinch(200, 420, 50, 140, 500); await nap(700); await d.shot('apart'); return d.js(V); }],
  ['two fingers together', async () => { await d.pinch(200, 420, 140, 40, 500); await nap(700); return d.js(V); }],
  ['twice quickly', async () => { await d.double(200, 300); await nap(900); return d.js(V); }],
];
