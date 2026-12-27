// A long list left for another screen: is the new screen seen, and does a finger find what stands on it? (On iPadOS 16.4 «كتبي» stood empty behind
// a window that no finger moved, after «ملاحظاتي» had been thrown down 42,000 px.) Once while the list still glides, once after it rested.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
import { BOOKS, NOTES, P } from './longs.mjs';

const TOLD = `const r = document.querySelector('main').getBoundingClientRect(), v = visualViewport, h = document.querySelector('.topbar, header')?.getBoundingClientRect(); return { y: Math.round(scrollY), top: Math.round(document.scrollingElement.scrollTop), vv: [Math.round(v.offsetTop), Math.round(v.pageTop), Math.round(v.height)], main: [Math.round(r.top), Math.round(r.height)], head: h && Math.round(h.top), tall: document.documentElement.scrollHeight, rows: rows().length, touches: window.__t || [] };`;
const LISTEN = `window.__t = []; if (!window.__tl) { window.__tl = 1; for (const k of ['touchstart', 'touchmove', 'touchend', 'click']) document.addEventListener(k, (e) => { const p = e.touches?.[0] || e.changedTouches?.[0] || e; if (window.__t.length < 14) window.__t.push(k + ' ' + Math.round(p.clientX) + ',' + Math.round(p.clientY) + ' ' + (e.target.closest?.('[data-act],[data-row],main')?.className || e.target.tagName).toString().slice(0, 24)); }, { capture: true, passive: true }); } return 1;`;
const flicks = async (d, n) => { const [w, h] = await d.js('return [innerWidth, innerHeight]'); for (let i = 0; i < n; i++) await d.draw([[w / 2, h * 0.8], [w / 2 + 4, h * 0.22, 60]]); return [w, h]; };
const one = (d, name, { rest, go }) => [name, async () => {
  await d.js(`${P} ${BOOKS} ${NOTES} await nap(900); ${LISTEN}`); const [w, h] = await flicks(d, 5);
  if (rest) await d.js(`for (let k = -1, i = 0; i < 80; i++) { await new Promise((r) => setTimeout(r, 200)); if (scrollY === k) break; k = scrollY; } return 1`);
  const was = await d.js('return [Math.round(scrollY), document.documentElement.scrollHeight]');
  await d.js(`${P} ${BOOKS} ${go} return 1`); await nap(1600);
  const a = await d.js(P + TOLD); d.shot(`ghost-${name.replace(/\W+/g, '-')}-a`);
  await d.js('window.__t = []; return 1'); await d.draw([[w / 2, h * 0.75], [w / 2 + 3, h * 0.45, 300]]); await nap(1200);
  const b = await d.js(P + TOLD); d.shot(`ghost-${name.replace(/\W+/g, '-')}-b`);
  await d.js(`${P} S.dialog = null; render(); await nap(400); return 1`);
  return { was, after: a, 'after a finger': b };
}];
const LIST = `S.libView = 'list'; act('mybooks');`, WIN = `${LIST} S.shelves = { shelves: [{ id: 1, name: 'رف التجربة', books: [50001] }], pins: [] }; S.dialog = { kind: 'shelfbooks', id: 1, q: '', sel: new Set([50001]) }; render();`;
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); return d.js('return [innerWidth, innerHeight, document.body.className]'); }],
  one(d, 'rested, list', { rest: true, go: LIST }),
  one(d, 'rested, window', { rest: true, go: WIN }),
  one(d, 'gliding, list', { go: LIST }),
  one(d, 'gliding, window', { go: WIN }),
];
