// ANN-13, PLAT-17: the first flick of a finger on the text after the pen has written on the PDF beside it (once on iPadOS 26.5 it moved nothing):
// after the hand lay on the text, on the line, on the page, or nowhere; and the one after it.
import { nap } from '../tools/drive.mjs';
import base from './pdfdraw.mjs';
import { EARS, hands, PENS, say } from './beside.mjs';

export default (d) => {
  const { st, tool, write } = hands(d), seen = [];
  const flick = async (name, where) => {
    const a = await st(), x = where === 'pages' ? a.pane / 2 : a.tx; await d.js(EARS);
    await d.draw([[x, a.h * 0.7], [x, a.h * 0.35, 220]], 60); await nap(1500);
    const b = await st(), told = await d.js('return __told.splice(0)'), went = where === 'pages' ? b.top - a.top : b.text - a.text;
    await d.js(`const m = document.querySelector('[data-keep=main]'); (m.scrollHeight > m.clientHeight ? m : document.scrollingElement).scrollTop = 0; return 1`); await nap(500);
    seen.push(`${name}: ${went}`); return `${name}: ${went} px${went > 100 ? '' : '\n     ' + told.join('\n     ')}`;
  };
  const after = (name, put) => [`after ${name}`, async () => { await tool('pen'); const a = await st(), at = [a.pane * 0.35, a.h * 0.6]; await put(a, at); await nap(1200); return '\n   ' + [await flick(`${name}, first`), await flick(`${name}, second`), await flick(`${name}, the pages`, 'pages')].join('\n   '); }];
  const all = [
    after('a hand on the page', (a, at) => write(a.pane * 0.8, a.h * 0.8, 200, at)),
    after('a hand on the text', (a, at) => write(a.tx, a.h * 0.3, 200, at)),
    after('a hand on the line', (a, at) => write(...a.grip, 200, at)),
    after('a finger that draws alone', (a, at) => d.draw([at, [at[0] + 60, at[1] + 40, 200]], 60)),
    after('nothing', async () => {}),
  ];
  // (a hand that lies on the text for a second first: the system takes that for a long press on words)
  const LONG = [
    after('a hand a second on the text', (a, at) => write(a.tx, a.h * 0.5, 1000, at)),
    after('a hand a second on the text, then one on the page', async (a, at) => { await write(a.tx, a.h * 0.5, 1000, at); await nap(1200); await write(a.pane * 0.8, a.h * 0.8, 200, at); }),
    after('a hand a second on the text, on the line, on the page', async (a, at) => { await write(a.tx, a.h * 0.5, 1000, at); await nap(1200); await write(...a.grip, 200, at); await nap(1200); await write(a.pane * 0.8, a.h * 0.8, 200, at); }),
    after('a finger a second on the text', async (a) => { await d.press(a.tx, a.h * 0.5, 1000); }),
  ];
  return [
    ...base(d).slice(0, 2),
    ['turned on its side', async () => { await d.turn('LANDSCAPE'); await nap(1800); await d.place(); await d.js(PENS); await nap(1500); return say(await st()); }],
    ...(process.env.LONG ? [1, 2, 3].flatMap((k) => LONG.map(([n, f]) => [`${n}, ${k}`, f])) : [...all, ...all.map(([n, f]) => [n + ', again', f])]),
    ['all of it', async () => '\n     ' + seen.join('\n     ')],
    ['left upright', async () => { await d.turn('PORTRAIT'); await nap(1500); return 1; }],
  ];
};
