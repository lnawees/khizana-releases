// What a system tells of, and when, as the screen is turned while a book's pages glide: every scroll, resize and drawing round the turn.
import { nap } from '../tools/drive.mjs';
import { flowing, toBook } from './reader.mjs';

const WATCH = `const m = document.querySelector('.reader [data-keep=main]'); window.__off?.(); const tr = (window.__tr = []), t0 = performance.now(); let raf = 0;
  const at = () => { const t = m.getBoundingClientRect().top, a = [...m.querySelectorAll('article[data-pidx]')].find((x) => x.getBoundingClientRect().bottom > t + 1), r = a?.getBoundingClientRect(); return r ? +(+a.dataset.pidx + (t - r.top) / r.height).toFixed(2) : null; };
  const say = (k) => { tr.push([Math.round(performance.now() - t0), k, innerWidth, m.clientWidth, Math.round(m.scrollTop), at()]); if (tr.length > 6000) tr.splice(0, 2000); };
  const L = [[window, 'resize'], [window, 'orientationchange'], [m, 'scroll'], [visualViewport, 'resize']], F = L.map(([e, k]) => { const f = () => say((e === visualViewport ? 'vv-' : '') + k); e.addEventListener(k, f, true); return () => e.removeEventListener(k, f, true); });
  const q = matchMedia('(orientation: portrait)'), qf = () => say('query'); q.addEventListener('change', qf); const ro = new ResizeObserver(() => say('observer')); ro.observe(m);
  const f = () => { say('frame'); raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f);
  window.__off = () => { F.forEach((x) => x()); q.removeEventListener('change', qf); ro.disconnect(); cancelAnimationFrame(raf); }; return 1`;
const SAID = `window.__off(); const tr = window.__tr, w0 = tr[0][3], i = tr.findIndex((x) => x[3] !== w0 || x[2] !== tr[0][2]); if (i < 0) return tr.slice(-20);
  const T = tr[i][0]; return tr.filter((x) => x[0] > T - 700 && x[0] < T + 2200).map((x) => [x[0] - T, ...x.slice(1)].join(' ')).filter((x, k, a) => k < 60 || !/frame/.test(x) || k % 5 === 0).slice(0, 170)`;
export default (d) => {
  const one = (wait, o, dir = 1) => async () => { const [w, h] = await d.js('return [innerWidth, innerHeight]'); await d.js(WATCH); await d.draw(dir > 0 ? [[w / 2, h * 0.75], [w / 2 + 3, h * 0.2, 90]] : [[w / 2, h * 0.3], [w / 2 + 3, h * 0.8, 90]]); await nap(wait); await d.turn(o); await nap(3000); await d.place(); const r = await d.js(SAID); console.log(r.join('\n')); return r.length; };
  return [
    ['a book', async () => { await toBook(d); await flowing(d); await nap(900); await d.js(`const { gotoPage } = await import('/js/reader.js'); await gotoPage((await import('/js/state.js')).S.reader.part, 40, true); return 1`); await nap(1800); return d.js('return [innerWidth, innerHeight]'); }],
    ['at once', one(60, 'LANDSCAPE')],
    ['and back', one(60, 'PORTRAIT')],
    ['a second and a half later', one(1500, 'LANDSCAPE')],
    ['and back, once more', one(1500, 'PORTRAIT')],
  ];
};
