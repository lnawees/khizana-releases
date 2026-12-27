// The first tap after typing, with everything the page heard of it.
import { nap } from '../tools/drive.mjs';
import { EAR, fresh } from './look.mjs';

export default (d) => [
  ['the welcome, new', async () => { await fresh(d); await d.until('return !!document.querySelector("[data-in=welname]")'); console.log('     asked: ' + await d.allow(9000)); await d.place(); await nap(800); return d.js(EAR); }],
  ['typed', async () => { await d.tapOn('[data-in=welname]'); await nap(1200); await d.type('قارئ'); await nap(1500); return d.js('return [document.activeElement?.value, innerHeight, __ev.splice(0)]'); }],
  ['the tap', async () => { const p = await d.tapOn('[data-act=welgo]'); await nap(1500); await d.shot('tapped'); return { p, open: await d.js('return !!document.querySelector("[data-act=welgo]")'), ev: await d.js('return __ev') }; }],
];
