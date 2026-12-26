// The iPad laid on its side for the steps after this one («up.mjs» puts it upright again).
import { nap } from '../tools/drive.mjs';
export default (d) => [
  ['on its side', async () => { await d.open(); await nap(2500); const w = await d.turn('LANDSCAPE'); await nap(1200); await d.shot('side'); return [w, await d.js('return [innerWidth, innerHeight, document.body.className]')]; }],
];
