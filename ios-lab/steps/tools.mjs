// The tools of «الأدوات العلمية», each opened by its cover: what stands on it, whether it fits, how it scrolls, and back.
import { nap } from '../tools/drive.mjs';
import { follow, past, toHome } from './look.mjs';

const OFF = `const out = []; for (const e of document.querySelectorAll('button, a, input, h1, h2, h3, p, .adp, .pl')) { const r = e.getBoundingClientRect(); if (r.width > 2 && r.height > 2 && r.bottom > 0 && r.top < innerHeight && (r.left < -1 || r.right > innerWidth + 1) && !e.closest('.hrow, .drawer, nav, .tools, [style*="overflow"]')) out.push((e.className || e.tagName) + ' ' + Math.round(r.left) + '…' + Math.round(r.right)); }
  const { S } = await import('/js/state.js'); return { view: S.view, wide: document.documentElement.scrollWidth, off: out.slice(0, 6), first: (document.querySelector('main')?.innerText || '').replace(/\\s+/g, ' ').slice(0, 90) }`;
async function shelf(d) {
  await toHome(d); await d.js('scrollTo(0, 0)'); await nap(300);
  if (await d.js('return innerWidth < 840')) { await d.tapOn('[data-act=drawer]'); await nap(800); }
  await d.tapOn('[data-act=soon]', 'الأدوات العلمية'); await nap(1800);
}
const flick = async (d, n = 3) => { const [w, h] = await d.js('return [innerWidth, innerHeight]'); for (let i = 0; i < n; i++) { await d.draw([[w / 2, h * 0.75], [w / 2 + 3, h * 0.35, 100]]); await nap(300); } };
const tool = (id, name, wait = 3500) => [name, async () => {
  await shelf(d0, id); const t = Date.now();
  await d0.tapOn(`.tcover[data-t="${id}"]`); await nap(wait); await d0.shot(`tool-${id}`);
  const a = await d0.js(OFF), f = await follow(d0, () => flick(d0), { rest: 2500 }); await d0.shot(`tool-${id}-down`);
  return { ms: Date.now() - t, ...a, scroll: f, after: await d0.js(OFF) };
}];
let d0;
export default (d) => { d0 = d; return [
  ['home', async () => { await d.open(); await d.place(); await past(d); await shelf(d); await d.shot('shelf'); return d.js(`return [...document.querySelectorAll('.tcover')].map((e) => (e.dataset.t || 'soon') + ':' + (e.getAttribute('aria-label') || '').slice(0, 40))`); }],
  tool('qiraat', 'القراءات والتفسير', 5000), tool('shuruh', 'شرح الكفاية', 5000), tool('lexicon', 'المعاجم'), tool('sources', 'المصادر'), tool('press', 'المطبعة'),
]; };
