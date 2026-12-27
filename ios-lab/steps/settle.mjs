// After a flick: whether what is seen stands still, and is where the page believes it to be, before and after a word is held.
import { nap } from '../tools/drive.mjs';
import { toBook } from './reader.mjs';

// a red line laid on a line of the text, and what the page says of where it stands
const LINE = `const m = document.querySelector('[data-keep=main]'); let best = null; for (const p of m.querySelectorAll('.paper p, .paper .ln')) { const r = p.getBoundingClientRect(); if (r.top > 250 && r.top < 560) { best = p; break; } } if (!best) return null; document.querySelector('#kzline')?.remove(); const s = document.createElement('i'); s.id = 'kzline'; s.style.cssText = 'position:absolute;left:0;width:60px;height:3px;background:#f0f;z-index:9'; if (getComputedStyle(best).position === 'static') best.style.position = 'relative'; best.prepend(s); s.style.top = '0'; return best.innerText.slice(0, 20);`;
const SAY = `const m = document.querySelector('[data-keep=main]'), l = document.querySelector('#kzline'), b = m.querySelectorAll('article[data-pidx]'); return [Math.round(performance.now()), Math.round(m.scrollTop * 10) / 10, l ? Math.round(l.getBoundingClientRect().top * 10) / 10 : null, b.length + ' from ' + b[0]?.dataset.pidx, document.body.className.replace('touchsel android ios phone fixed bover', '').trim(), String(getSelection()).slice(0, 12)]`;
export default (d) => [
  ['a book', () => toBook(d)],
  ...[1, 2, 3].flatMap((n) => [
    [`flick ${n}`, async () => {
      const W = await d.js('return innerWidth'), out = [];
      await d.draw([[W / 2, 620], [W / 2 + 5, 200, 90]]); await nap(2300);
      out.push(await d.js(LINE));
      for (let i = 0; i < 8; i++) { out.push((await d.js(SAY)).slice(1)); await nap(350); }
      await d.shot(`rest${n}`);
      return out;
    }],
    [`a word held ${n}`, async () => {
      const y = await d.js(`const l = document.querySelector('#kzline'); return l.getBoundingClientRect().top + 16`), W = await d.js('return innerWidth'), out = [Math.round(y)];
      await d.press(W - 60, y, 900);
      for (let i = 0; i < 5; i++) { out.push((await d.js(SAY)).slice(1)); await nap(250); }
      await d.shot(`held${n}`); await d.tap(W / 2, 700); await nap(500);
      return out;
    }],
  ]),
];
