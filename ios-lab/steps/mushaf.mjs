// The Quran: read online from its link, turned by a finger, a verse held, its page alone.
import { nap } from '../tools/drive.mjs';
import { LOOK, past } from './look.mjs';

const AT = `const { S } = await import('/js/state.js'); return [S.view, S.reader?.idx, document.querySelector('[data-act=gotodlg]')?.innerText, document.body.className]`;
const SHOWN = `return { menus: [...document.querySelectorAll('.menu, .ctx, .overlay, .sheet')].filter((e) => e.getClientRects().length).map((e) => e.className + ': ' + e.innerText.replace(/\\s+/g, ' ').slice(0, 200)), sel: String(getSelection()).slice(0, 40) }`;
export default (d) => [
  ['its window by a link', async () => { await d.open(); await d.place(); await past(d); d.sim('openurl', '$', 'khizana://book/3442'); let q = await d.allow(6e3);
    // (the system's own question is not always seen by the finger's app: its «Open» is pressed where it stands)
    if (!q && !(await d.js(`return !!document.querySelector('.overlay')`))) { const [w, h] = await d.js('return [innerWidth, screen.height]'); await d.tap(w * 0.67, h * 0.57 - d.off.y); await nap(1200); q = 'pressed'; } await d.until(`return document.querySelector('.overlay')?.innerText.includes('القرآن')`, 20e3); await nap(900); await d.shot('window'); return [q, await d.js(SHOWN)]; }],
  ['read at once', async () => { const t = Date.now(); await d.tapOn('[data-act=onreadbook]'); await d.until(`const { S } = await import('/js/state.js'); return S.view === 'reader' && !!document.querySelector('.reader [data-keep=main] *')`, 30e3); const ms = Date.now() - t; await nap(4000); await d.shot('mushaf'); return [ms, await d.js(AT), (await d.js(LOOK)).acts]; }],
  ['its pages turned', async () => { const w = [await d.js(AT)]; for (let i = 0; i < 4; i++) { await d.draw([[100, 400], [320, 405, 140]]); await nap(900); w.push((await d.js(AT))[1]); } await nap(900); await d.shot('turned'); return w; }],
  ['a tap: the bars', async () => { await d.tap(200, 420); await nap(900); await d.shot('bars'); return [await d.js(AT), (await d.js(LOOK)).acts]; }],
  ['a verse held', async () => { await d.press(200, 380, 800); await nap(1200); await d.shot('verse'); return d.js(SHOWN); }],
  ['what it opens', async () => { const l = (await d.js(LOOK)).acts; const a = l.find((x) => /القراءات|التفسير/.test(x)); if (!a) return l; await (a.startsWith('BUTTON:') ? d.tapOn('button', 'التفسير') : d.tapOn(`[data-act=${a.split(':')[0]}]`)); await nap(3500); await d.shot('tafsir'); return [a, await d.js(SHOWN)]; }],
  ['back', async () => { await d.draw([[401, 420], [340, 424, 90], [200, 430, 90]], 0, 8); await nap(1200); await d.shot('back'); return d.js(AT); }],
];
