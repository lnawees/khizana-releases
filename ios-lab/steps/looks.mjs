// «الوضع الليلي», «صفحة كاملة» and «حجم خط البرنامج»: the clock's line and the foot of the screen with them, nothing off the screen.
import { nap } from '../tools/drive.mjs';
import { past, toHome } from './look.mjs';
import { toBook } from './reader.mjs';

const OFF = `const out = []; for (const e of document.querySelectorAll('button, a, input, h1, h2, h3, p, span, b, small')) { const r = e.getBoundingClientRect(); if (r.width > 2 && r.height > 2 && r.top >= 0 && r.top < innerHeight && (r.left < -1 || r.right > innerWidth + 1) && !e.closest('.hrow, .drawer, nav, .main') && getComputedStyle(e).visibility !== 'hidden') out.push((e.innerText || e.className).slice(0, 30) + ' ' + Math.round(r.left) + '…' + Math.round(r.right)); }
  const cut = []; for (const e of document.querySelectorAll('button, .btn, .seg button, h1, h2')) { const r = e.getBoundingClientRect(); if (r.width > 2 && r.top >= 0 && r.top < innerHeight && e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).overflowX !== 'visible') cut.push((e.innerText || e.className).slice(0, 30) + ' ' + e.clientWidth + '/' + e.scrollWidth); }
  return { off: out.slice(0, 8), cut: cut.slice(0, 8), wide: document.documentElement.scrollWidth - innerWidth, cls: document.body.className, letters: getComputedStyle(document.querySelector('main p, main h2, main b') || document.body).fontSize };`;
const drawer = async (d) => { if (await d.js('return innerWidth < 840')) { await toHome(d); await d.js('scrollTo(0, 0)'); await nap(250); await d.tapOn('[data-act=drawer]'); await nap(900); } };
const say = async (d, name) => { await d.shot(name); return d.js(OFF); };
export default (d) => [
  ['home at night', async () => { await d.open(); await d.place(); await past(d); await drawer(d); await d.tapOn('[data-act=night]'); await nap(700); await d.shot('night-menu'); if (await d.js('return innerWidth < 840')) { await d.tap(16, 500); await nap(900); } await d.js('scrollTo(0, 0)'); await nap(400); return say(d, 'night-home'); }],
  ['a book at night', async () => { await toBook(d); await nap(500); return say(d, 'night-book'); }],
  ['its page alone', async () => { await d.tapOn('.pager [data-act], .pager button', 'صفحة كاملة'); await nap(1300); const a = await say(d, 'night-whole'); await d.draw([[100, 400], [320, 405, 160]]); await nap(900); await d.shot('night-whole-next'); return a; }],
  ['by day', async () => { await d.js(`const { S, store } = await import('/js/state.js'); S.night = false; store.set('night', false); (await import('/js/app.js')).render(); return 1`); await nap(900); return say(d, 'day-whole'); }],
  ['a tap: the bars', async () => { const [w, h] = await d.js('return [innerWidth, innerHeight]'); await d.tap(w / 2, h / 2); await nap(900); return say(d, 'whole-bars'); }],
  ['and off', async () => { await d.tapOn('.pager [data-act], .pager button', 'صفحة كاملة'); await nap(1200); return say(d, 'whole-off'); }],
  ...[['1.25', 'biggest'], ['0.9', 'smallest'], ['1', 'usual']].map(([v, name]) => [`letters ${v}`, async () => {
    const o = {};
    await drawer(d); await d.tapOn('[data-act=settings]'); await nap(1300); await d.tapOn(`[data-act=uiscale][data-v="${v}"]`); await nap(900); o.settings = await say(d, `${name}-settings`);
    await toHome(d); await nap(900); o.home = await say(d, `${name}-home`);
    if (v !== '1') { await toBook(d); await nap(500); o.book = await say(d, `${name}-book`); }
    return o;
  }]),
];
