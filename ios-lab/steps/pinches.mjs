// The same pinch a dozen times on a PDF's pages, and as often on a book's text: each makes them as much larger as the fingers went apart (once in a while
// one did next to nothing: is it the page, or a finger that never came?).
import { nap } from '../tools/drive.mjs';
import base from './pdfdraw.mjs';

const EARS = `window.__p2 ||= []; __p2.length = 0; if (!window.__p2on) { __p2on = 1; for (const k of ['touchstart', 'touchmove', 'touchend', 'touchcancel']) window.addEventListener(k, (e) => { const t = [...e.touches].map((x) => Math.round(x.clientX) + ',' + Math.round(x.clientY)).join(' '); __p2.push(Math.round(performance.now()) + ' ' + k.slice(5) + ' ' + t); }, { capture: true, passive: true }); } return 1`;
const W = `return Math.round(document.querySelector('.pdfpages .pg').getBoundingClientRect().width)`;
const Z = `const { S } = await import('/js/state.js'); const p = document.querySelector('.reader [data-keep=main] p, .reader .paper'); return Math.round(parseFloat(getComputedStyle(p).fontSize) * 10) / 10 + ' ' + (S.pageZoom || '')`;
const short = (l) => (l.length < 9 ? l : [...l.slice(0, 4), `… ${l.length} …`, ...l.slice(-4)]);
export default (d) => {
  const some = (name, from, to, n) => [name, async () => {
    const out = [], bad = [], [w, h] = await d.js('return [innerWidth, innerHeight]'), x = w / 2, y = h * 0.55;
    for (let i = 0; i < n; i++) {
      await d.js(EARS); const a = await d.js(W); await d.pinch(x, y, from, to, 250 + (i % 3) * 150); await nap(900); const b = await d.js(W), told = await d.js('return __p2.splice(0)');
      out.push(Math.round((b / a) * 100) / 100); if (Math.abs(b / a - to / from) > 0.3 * (to / from)) bad.push([i, a, b, short(told)]);
      await d.js(`const p = document.querySelector('.pdfpages .pg').getBoundingClientRect(); return p.width`); await d.double(x, y); await nap(900);
      if (Math.abs((await d.js(W)) - a) > 4) { await d.double(x, y); await nap(900); }
    }
    if (bad.length) throw new Error(JSON.stringify([out, bad])); return out;
  }];
  return [base(d)[0], base(d)[1], some('apart, a dozen times', 60, 110, 12), some('further apart', 40, 120, 6), ['the text', () => d.js(Z)]];
};
