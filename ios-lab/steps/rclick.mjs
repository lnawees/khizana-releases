// A right click of a trackpad on words just chosen (pointer.mjs, first), as a hand does it: the pointer comes over them, rests, then presses. Is the
// program's own menu there, for those words, and nothing of the system's over it?
import { nap } from '../tools/drive.mjs';
import base from './pointer.mjs';

const hand = (d, how, x, y, o = {}) => d.ask('POST', `${d.s}/wda/kzpointer`, { how, x: Math.round(x + d.off.x), y: Math.round(y + d.off.y), ...o });
const NOW = `const { S } = await import('/js/state.js'); return { menu: S.menu, ctx: S.ctx?.kind || null, sel: String(getSelection()).slice(0, 60), bar: document.querySelectorAll('.selbar').length, over: (document.querySelector('.ctx, .menu')?.innerText || '').replace(/\\s+/g, ' ').slice(0, 160), ears: (window.__p || []).map((x) => x[1]).join(' | ').slice(0, 500) }`;
const CHOSEN = `const s = getSelection(); if (!s.rangeCount || s.isCollapsed) return null; const r = s.getRangeAt(0).getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: Math.round(r.width) }`;
export default (d) => {
  const all = base(d), by = (n) => all.find(([x]) => x.startsWith(n));
  return [
    by('home'), by('a book, at a page of text'),
    ...[1, 2, 3].flatMap((i) => [
      [`words drawn over (${i})`, by('words drawn over')[1]],
      [`the pointer over them, then its right button (${i})`, async () => {
        const p = await d.js(CHOSEN); if (!p) throw new Error('none chosen'); await d.js('if (window.__p) __p.length = 0; return 1');
        await hand(d, 'hover', p.x - 40, p.y + 60); await nap(300); await hand(d, 'hover', p.x, p.y); await nap(500); await hand(d, 'rightClick', p.x, p.y); await nap(1500); await d.shot(`right-${i}`);
        const r = await d.js(NOW); await d.js(`const { S } = await import('/js/state.js'); S.menu = null; S.ctx = null; (await import('/js/app.js')).render(); getSelection().removeAllRanges(); return 1`); await nap(900); if (!r.over) throw new Error(JSON.stringify([p, r])); return [p, r];
      }],
    ]),
  ];
};
