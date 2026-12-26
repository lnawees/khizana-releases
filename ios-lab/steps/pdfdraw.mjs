// A PDF of a print written on by a finger («اكتب»), and the thumb at its edge that runs through the volume (KLIB-21).
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const P = `const b = document.querySelector('.pdfbody'); return { top: Math.round(b.scrollTop), marks: document.querySelectorAll('.pdfpages svg path[data-id]').length, tool: document.querySelector('.pdfpages')?.dataset.tool, drawing: document.querySelector('.pdfpages')?.classList.contains('drawing'), undo: document.querySelector('[data-p=undo]')?.disabled }`;
const bars = async (d) => { if (!(await d.js(`return document.body.classList.contains('mbars')`))) { await d.tap(200, 420); await nap(700); } };
export default (d) => [
  ['the reader', async () => {
    await d.open(); await d.place(); await past(d);
    d.sim('openurl', '$', 'khizana://book/10004'); console.log(`     asked: ${await d.allow(6e3)}`);
    await d.until(`return !!document.querySelector('.overlay [data-act=open], .overlay [data-act=netaddall]')`, 20e3); await nap(600);
    const had = await d.js(`return !!document.querySelector('.overlay [data-act=open]')`);
    if (!had) { // (in a narrow window the book's own closes as it is touched, and the bar at the foot follows the download: asked for again then)
      const n = await d.js(`const { S } = await import('/js/state.js'); return S.books.length`); await d.tapOn('.overlay [data-act=netaddall]');
      await d.until(`const { S } = await import('/js/state.js'); return S.books.length > ${n} && !(S.dl?.jobs || []).some((j) => !['done', 'cancelled'].includes(j.state))`, 90e3); await nap(1500);
      if (!(await d.js(`return !!document.querySelector('.overlay [data-act=open]')`))) { d.sim('openurl', '$', 'khizana://book/10004'); await d.allow(3e3); await d.until(`return !!document.querySelector('.overlay [data-act=open]')`, 20e3); await nap(600); }
    }
    await d.tapOn('.overlay [data-act=open]');
    await d.until(`return !!document.querySelector('.reader [data-keep=main]')?.innerText.trim()`, 20e3); await nap(900);
    return had ? 'it was here' : 'brought';
  }],
  ['its PDF', async () => {
    await bars(d); await d.tapOn('[data-act=rpdf]'); await nap(1200);
    if (await d.js(`return !!document.querySelector('[data-act=rpdfdl]')`)) { await d.tapOn('[data-act=rpdfdl]'); await d.until(`return !/٪|%|جار|بانتظار|ينتظر/.test([...document.querySelectorAll('.overlay')].map((e) => e.innerText).join())`, 100e3); await d.tap(200, 30); await nap(900); await bars(d); await d.tapOn('[data-act=rpdf]'); await nap(1200); }
    await d.shot('sheet'); const acts = await d.js(`return [...document.querySelectorAll('.rpdfsheet [data-act]')].map((x) => x.dataset.act + ':' + x.innerText.replace(/\\s+/g, ' ').slice(0, 24))`);
    if (await d.js(`return !!document.querySelector('.rpdfsheet [data-act=pdf]')`)) await d.tapOn('.rpdfsheet [data-act=pdf]');
    await d.until(`return !!document.querySelector('.pdfpages svg, .pdfpages canvas, .pdfpages img')`, 30e3); await nap(1500); await d.shot('pdf'); return [acts, await d.js(P)];
  }],
  ['«اكتب»', async () => { await d.tapOn('.pdfbar [data-p=tools], [data-p=tools]'); await nap(700); await d.shot('tools'); return d.js(P); }],
  ['the pen', async () => { await d.tapOn('[data-p=tool][data-v=pen]'); await nap(500); return d.js(P); }],
  ['a line drawn down', async () => { const a = await d.js(P); await d.draw([[120, 330], [180, 420, 200], [260, 520, 250]], 60); await nap(700); await d.shot('drawn'); return [a, await d.js(P)]; }],
  ['a line drawn across', async () => { await d.draw([[80, 600], [320, 610, 300]], 60); await nap(700); return d.js(P); }],
  ['the eraser', async () => { await d.tapOn('[data-p=tool][data-v=eraser]'); await nap(400); await d.draw([[180, 580], [185, 640, 250]], 60); await nap(700); return d.js(P); }],
  ['no tool: it scrolls again', async () => { await d.tapOn('[data-p=tool][data-v=browse]'); await nap(400); const a = await d.js(P); await d.draw([[200, 600], [205, 300, 200]], 60); await nap(1500); return [a, await d.js(P)]; }],
  ['the thumb at the edge', async () => { const t = await d.js(`const r = document.querySelector('.pdfthumb').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, document.querySelector('.pdfthumb').className]`); const a = await d.js(P); await d.draw([[t[0], t[1]], [t[0], t[1] + 160, 500]], 200); await nap(1200); await d.shot('thumb'); return [t, a, await d.js(P)]; }],
];
