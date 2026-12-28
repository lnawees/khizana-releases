// ANN-22 in «شرح المتون» and «الأدعية»: the same finger, the same bar.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
import { film, hold, press, pull, sel } from './sel.mjs';
const act = (d, a, v) => d.js(`const { actions } = await import('/js/actions.js'); actions[${JSON.stringify(a)}]({ dataset: ${JSON.stringify(v ? { v } : {})} }); return 1`);
const walk = (d, name, css) => [
  [`${name}: held`, async () => { const r = await hold(d, css, .5, .42); await d.shot(`${name}-held`); return r; }],
  [`${name}: drawn over four lines`, async () => { const r = await pull(d, 'end', [[-20, 40, 350], [-60, 90, 450], [-40, 130, 400]]); await d.shot(`${name}-drawn`); return r; }],
  [`${name}: its beginning drawn, waiting on the way`, () => pull(d, 'start', [[20, -35, 300], [20, -35, 900], [40, -70, 300]])],
  [`${name}: «⋯»`, async () => { const a = await press(d, 'more'); await d.shot(`${name}-list`); return { a, words: await d.js(`return [...document.querySelectorAll('.selbar button')].map((b) => b.innerText.trim())`) }; }],
  [`${name}: copied`, async () => { await hold(d, css, .5, .4); const s = await d.js('return String(getSelection())'), a = await press(d, 'copy'); await d.shot(`${name}-copied`); let c = ''; try { c = d.sim('pbpaste', '$'); } catch { /* none */ } return { same: c.trim() === s.trim(), a }; }],
  [`${name}: highlighted`, async () => { await hold(d, css, .5, .5); const a = await press(d, 'hl'); await d.shot(`${name}-marked`); return a; }],
  [`${name}: a note`, async () => { await hold(d, css, .5, .6); await press(d, 'note'); await nap(900); await d.type('ينظر'); await nap(1200); await d.shot(`${name}-note`); const w = await d.js(`const w = document.querySelector('.dialog.nswin'), t = w?.querySelector('textarea'), r = w?.getBoundingClientRect(); return w && { on: document.activeElement === t, v: t.value, at: [r.left, r.top, r.right, r.bottom].map(Math.round), see: [innerHeight, Math.round(visualViewport.height)] }`); await d.tap(...await d.js('return [innerWidth / 2, 90]')); await nap(1200); return { w, open: await d.js(`return !!document.querySelector('.dialog.nswin')`), s: await sel(d) }; }],
];
export default (d) => [
  ['«شرح المتون»', async () => { await d.open(); await d.place(); await past(d); await act(d, 'shuruh', '194'); await nap(2500); if (await d.js(`return (await import('/js/state.js')).S.shr?.mode !== 'start'`)) { await act(d, 'shrpickgo').catch(() => {}); await nap(2500); } await act(d, 'shrtoc', '9'); await d.until(`return !!document.querySelector('.shr-t')?.innerText.trim()`, 40e3); await nap(2500); await d.shot('sharh'); return d.js('return [document.querySelectorAll(".shr-t").length, document.body.className]'); }],
  ...walk(d, 'sharh', '.shr-t'),
  ['«الأدعية»', async () => { await d.js(`(await import('/js/adiya.js')).openAdiyaText('m126.4'); return 1`); await d.until(`return document.querySelectorAll('.adprint [data-o]').length > 3`, 40e3); await nap(2500); await d.shot('dua'); return 1; }],
  ...walk(d, 'dua', '.adprint'),
];
