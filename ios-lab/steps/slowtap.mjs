// A finger slower than a tap: a button is pressed as it leaves; where a long press opens something, that opens and nothing else.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
const NOW = `const { S } = await import('/js/state.js'); return { view: S.view, menu: S.menu, ctx: S.ctx?.kind || null, dialog: S.dialog?.kind || null, drawer: !!S.drawer }`;
const home = (d) => d.js(`const { actions } = await import('/js/actions.js'); const { S, render } = await import('/js/state.js'); S.menu = null; S.ctx = null; await actions.home(document.createElement('b')); return 1`);
const press = (d, css, ms) => [`${css} for ${ms} ms`, async () => { await home(d); await nap(900); await d.pressOn(css, '', ms); await nap(1300); return d.js(NOW); }];
export default (d) => [
  ['home', async () => { await d.open(); await d.place(); await past(d); return d.js(NOW); }],
  ...[60, 350, 600, 900, 1400].map((ms) => press(d, '[data-act=allbooks]', ms)),
  ['pictures', async () => { await d.shot('allbooks'); return 1; }],
  press(d, '[data-act=homebundle]', 700), press(d, '[data-act=homeklib]', 700), press(d, '[data-act=qtool]', 700),
  ['what the held cover opened', async () => { await d.shot('held'); return d.js(NOW); }],
  press(d, '.ab-wins, [data-act=winnew]', 700),
  ['home again', async () => { await home(d); await nap(800); return d.js(NOW); }],
];
