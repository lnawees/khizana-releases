// NAV-2: what the system tells, and when, as the screen is turned far down a page: each event and each frame in which something changed
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
import { P, BOOKS } from './longs.mjs';

const LOG = `const l = window.kzT = [], t0 = performance.now(), root = document.scrollingElement; let last = '';
  const say = (what) => l.push([Math.round(performance.now() - t0), what, innerWidth, root.clientWidth, Math.round(scrollY), root.scrollHeight, Math.round(document.querySelector('header.top')?.getBoundingClientRect().bottom ?? 0)].join(' '));
  for (const n of ['scroll', 'resize', 'orientationchange', 'touchstart', 'mousedown']) addEventListener(n, () => say(n), { capture: true });
  matchMedia('(orientation: landscape)').addEventListener('change', () => say('media'));
  window.kzOn = true; (function f() { if (!window.kzOn) return; const now = [innerWidth, root.clientWidth, Math.round(scrollY)].join(' '); if (now !== last) { last = now; say('frame'); } requestAnimationFrame(f); })();`;
export default (d) => {
  const list = (what, code) => [what, async () => {
    const [w, h] = await d.js(`${P} ${BOOKS} ${code} await nap(1200); return [innerWidth, innerHeight];`);
    for (let i = 0; i < 4; i++) await d.draw([[w / 2, h * 0.8], [w / 2 + 4, h * 0.25, 70]]);
    await nap(4000); const m = () => d.js(`const { rowNow } = await import('/js/rowkeep.js'); const m = rowNow(); return m && [m.is || m.tag + ':' + m.t.slice(0, 30), m.n, Math.round(m.y), m.w, Math.round(m.top), m.place].join(' ')`);
    const was = await m(); await d.js(`${LOG} return 1`); await d.turn(w < h ? 'LANDSCAPE' : 'PORTRAIT'); await nap(2200); const there = await m(); await d.turn(w < h ? 'PORTRAIT' : 'LANDSCAPE'); await nap(2200); const back = await m();
    const l = await d.js('window.kzOn = false; return window.kzT');
    return `\n  marked: ${was}\n  turned: ${there}\n  back:   ${back}\n  ms what innerWidth clientWidth scrollY height head\n    ${l.join('\n    ')}`;
  }];
  return [
    ['Khizana', async () => { await d.open(); await d.place(); await past(d); return d.js('return [innerWidth, innerHeight, document.body.className]'); }],
    list('the settings', `S.dialog = null; act('settings');`),
    list('«كتبي» as covers', `S.libView = 'covers'; act('mybooks');`),
  ];
};
