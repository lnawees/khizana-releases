// NAV-2: what the system tells, and when, as the screen is turned far down a page: each event and each frame in which something changed
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
import { P, BOOKS } from './longs.mjs';

const LOG = `const { rowNow } = await import('/js/rowkeep.js'), l = window.kzT = [], t0 = performance.now(), root = document.scrollingElement; window.kzRow = null; let last = '';
  const head = () => { const h = document.querySelector('header.top'), r = h.getBoundingClientRect(); return [Math.round(r.top), Math.round(r.bottom), Math.round(r.height), getComputedStyle(h).top].join(' '); }, at = (e) => e ? Math.round(10 * (e.getBoundingClientRect().top + root.scrollTop)) / 10 : '-';
  const row = () => { const r = window.kzRow, e = r && document.querySelector(r), a = document.querySelectorAll('main [data-row]'); return e ? ['on the page', at(e), 'on the screen', Math.round(10 * e.getBoundingClientRect().top) / 10, 'the first row', at(a[0]), 'rows', a.length].join(' ') : '-'; };
  const say = (what) => l.push([Math.round(performance.now() - t0), what, innerWidth, innerHeight, root.clientWidth, Math.round(scrollY), root.scrollHeight, '| head', head(), '| row', row()].join(' '));
  for (const n of ['scroll', 'resize', 'orientationchange']) addEventListener(n, () => say(n), { capture: true });
  window.kzOn = true; (function f() { if (!window.kzOn) return; const now = [innerWidth, root.clientWidth, Math.round(scrollY), head(), row()].join(' '); if (now !== last) { last = now; say('frame'); } requestAnimationFrame(f); })();`;
export default (d) => {
  const list = (what, code) => [what, async () => {
    const [w, h] = await d.js(`${P} ${BOOKS} ${code} await nap(1200); return [innerWidth, innerHeight];`);
    for (let i = 0; i < 4; i++) await d.draw([[w / 2, h * 0.8], [w / 2 + 4, h * 0.25, 70]]);
    await d.js(`${LOG} return 1`); await d.draw([[w / 2, h * 0.8], [w / 2 + 4, h * 0.25, 70]]); await nap(4000); const m = () => d.js(`const { rowNow } = await import('/js/rowkeep.js'); const m = rowNow(); return m && [m.is || m.tag + ':' + m.t.slice(0, 30), m.n, Math.round(m.y), m.w, Math.round(m.top), m.place].join(' ')`);
    const was = await m(); await d.js(`window.kzRow = ${JSON.stringify(was.startsWith('[data-row') ? was.slice(0, was.indexOf(']') + 1) : null)}; window.kzT.push('--- turned'); return 1`); await d.turn(w < h ? 'LANDSCAPE' : 'PORTRAIT'); await nap(2200); const there = await m(); await d.js(`window.kzT.push('--- turned back'); return 1`); await d.turn(w < h ? 'PORTRAIT' : 'LANDSCAPE'); await nap(2200); const back = await m();
    const l = await d.js('window.kzOn = false; return window.kzT');
    return `\n  marked: ${was}\n  turned: ${there}\n  back:   ${back}\n  ms what innerWidth innerHeight clientWidth scrollY height | the head: top bottom height its top | the row marked\n    ${(l.length > 150 ? [...l.slice(0, 20), '…', ...l.slice(-130)] : l).join('\n    ')}`;
  }];
  return [
    ['Khizana', async () => { await d.open(); await d.place(); await past(d); return d.js('return [innerWidth, innerHeight, document.body.className]'); }],
    list('the settings', `S.dialog = null; act('settings');`),
    list('«كتبي» as covers', `S.libView = 'covers'; act('mybooks');`),
    list('«كتبي» as a list', `S.libView = 'list'; act('mybooks');`),
  ].filter(([n]) => !process.env.LISTS || n === 'Khizana' || process.env.LISTS.split(',').some((x) => n.includes(x)));
};
