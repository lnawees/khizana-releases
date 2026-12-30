// The iPad put upright again.
import { nap } from '../tools/drive.mjs';
export default (d) => [['upright', async () => { await d.open(); await nap(2500); return [await d.turn('PORTRAIT'), await d.js('return [innerWidth, innerHeight]')]; }]];
