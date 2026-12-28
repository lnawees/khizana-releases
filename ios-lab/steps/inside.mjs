// Inside the tools: the متن with its شروح on a card, a word's root in the dictionaries, a verse with its readings.
import { nap } from '../tools/drive.mjs';
import { follow, past } from './look.mjs';

const NOW = `const c = document.querySelector('.overlay, .sheet, .shr-card'); return { view: (await import('/js/state.js')).S.view, main: document.querySelector('main')?.className, over: [...document.querySelectorAll('.overlay')].map((e) => e.className + ': ' + e.innerText.replace(/\\s+/g, ' ').slice(0, 160)), wide: document.documentElement.scrollWidth }`;
const flicks = async (d, n, x, a, b) => { for (let i = 0; i < n; i++) { await d.draw([[x, a], [x + 3, b, 100]], 0, 8); await nap(260); } };
const open = (d, act, v = '') => d.js(`const { actions } = await import('/js/actions.js'); const b = document.createElement('b'); b.dataset.v = '${v}'; await actions.${act}(b); return 1`);
export default (d) => [
  ['home', async () => { await d.open(); await d.place(); await past(d); return 1; }],
  ['the متن', async () => {
    await open(d, 'shuruh', 'kifaya'); await nap(3000);
    if (await d.js(`return !!document.querySelector('[data-act=shruse]')`)) { await d.tapOn('main button', 'تصفّح على الإنترنت'); await nap(4000); }
    if (await d.js(`return !!document.querySelector('[data-act=shrpickgo]')`)) { await d.tapOn('[data-act=shrpickgo]'); await nap(5000); }
    await d.shot('matn-start'); await d.tapOn('[data-act=shrtoc]'); await d.until(`return !!document.querySelector('.shr-pg.print')`, 20e3); await nap(1500); await d.shot('matn'); const r = await d.js(NOW), w = await d.js('return innerWidth'); if (r.wide > w + 1) throw new Error(`wider than the screen by ${r.wide - w}`); return r; }],
  ['read down', () => follow(d, () => flicks(d, 4, 200, 620, 280), { rest: 2600 })],
  ['read up', () => follow(d, () => flicks(d, 3, 200, 260, 640), { rest: 2600 })],
  ['its شروح', async () => { await d.js('scrollTo(0, 0)'); await nap(500); await d.tapOn('[data-act=shrmatter]'); await nap(4500); await d.shot('card'); return d.js(NOW); }],
  ['read in the card', async () => { const css = await d.js(`const e = [...document.querySelectorAll('.overlay *')].filter((x) => x.scrollHeight > x.clientHeight + 40 && /auto|scroll/.test(getComputedStyle(x).overflowY))[0]; if (!e) return ''; e.dataset.lab = '1'; return '[data-lab="1"]'`); const f = await follow(d, () => flicks(d, 3, 200, 600, 330), { css, rest: 2400 }); await d.shot('card-down'); return [css, f]; }],
  ['put away by a finger', async () => { const at = await d.js(`const e = document.querySelector('.overlay .sheet, .overlay > *'); const r = e?.getBoundingClientRect(); return r && [r.top, r.height]`); await d.draw([[200, at[0] + 12], [203, at[0] + 420, 220]]); await nap(1200); await d.shot('card-gone'); return [at, await d.js(NOW)]; }],
  ['a word in the dictionaries', async () => {
    await open(d, 'home'); await nap(900); await open(d, 'lexicon'); await nap(2500); await d.tapOn('main input'); await nap(900); await d.type('استصحاب'); await nap(500); await d.shot('lex-typed'); await d.tapOn('main button', 'ابحث'); await nap(5000); await d.shot('lex'); return d.js(NOW); }],
  ['down in it', () => follow(d, () => flicks(d, 4, 200, 620, 280), { rest: 2600 })],
  ['the readings', async () => {
    await d.shot('lex-down'); await open(d, 'home'); await nap(900); await open(d, 'qtool'); await nap(3000);
    if (await d.js(`return [...document.querySelectorAll('main button')].some((b) => b.innerText.includes('متابعة'))`)) { await d.tapOn('main button', 'متابعة'); await nap(6000); }
    await d.shot('qiraat'); return { ...await d.js(NOW), acts: await d.js(`return [...new Set([...document.querySelectorAll('main [data-act]')].map((e) => e.dataset.act + ':' + e.innerText.replace(/\\s+/g, ' ').trim().slice(0, 20)))].slice(0, 16)`) }; }],
  ['its mushaf', async () => { const t = Date.now(); await d.tapOn('[data-act=qtgo]', 'البَقَرَةِ'); await nap(4500); await d.shot('qt-page'); return { ms: Date.now() - t, ...await d.js(NOW), acts: await d.js(`return [...new Set([...document.querySelectorAll('main [data-act], .overlay [data-act]')].map((e) => e.dataset.act))].slice(0, 20)`) }; }],
  ['a verse', async () => { await d.tap(200, 330); await nap(3500); await d.shot('qt-verse'); return d.js(NOW); }],
  ['put away', async () => { const at = await d.js(`const e = document.querySelector('.overlay > *'); const r = e?.getBoundingClientRect(); return r && [r.top, r.height]`); if (at) await d.draw([[200, at[0] + 12], [203, at[0] + 420, 220]]); await nap(1200); await d.shot('qt-gone'); return [at, await d.js(NOW)]; }],
  ['turned by a finger', async () => { await d.draw([[100, 380], [320, 385, 160]]); await nap(1600); await d.shot('qt-next'); return d.js(NOW); }],
];
