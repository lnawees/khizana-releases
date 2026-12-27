// An iPad whose apps are windows (iPadOS 26, tools/windowed.sh on): the system's three dots by Khizana's own bars, and Khizana in a
// window made smaller and larger by its corner.
import { nap } from '../tools/drive.mjs';

const APP = 'org.khizanalibrary.app';
const SEE = `const p = document.createElement('div'); p.style.cssText = 'position:fixed;top:env(safe-area-inset-top);bottom:env(safe-area-inset-bottom);left:env(safe-area-inset-left);right:env(safe-area-inset-right);visibility:hidden'; document.body.append(p); const r = p.getBoundingClientRect(); p.remove();
  const bar = [...document.querySelectorAll('header button, .rail button, .rbar button, .top button, .phonebar button')].filter((b) => b.getClientRects().length).slice(0, 12).map((b) => { const q = b.getBoundingClientRect(); return [(b.getAttribute('aria-label') || b.textContent).trim().slice(0, 14), Math.round(q.left), Math.round(q.top), Math.round(q.width), Math.round(q.height)].join(' '); });
  return { w: innerWidth, h: innerHeight, screen: [screen.width, screen.height], free: [r.top, innerWidth - r.right, innerHeight - r.bottom, r.left].map(Math.round), phone: document.body.classList.contains('phone'), dpr: devicePixelRatio, over: document.documentElement.scrollWidth - innerWidth, bar };`;
/** Every element of the system's own by the window's corner. */
const dots = async (d) => { try { const x = String((await d.ask('GET', `${d.s}/source`)).value); return [...x.matchAll(/<XCUIElementType(\w+)[^>]*?label="([^"]*)"[^>]*?x="(-?\d+)" y="(-?\d+)" width="(\d+)" height="(\d+)"/g)].map((m) => m.slice(1, 7).join(' ')).filter((s) => /close|minimi|zoom|window|resize|إغلاق/i.test(s)).slice(0, 12); } catch (e) { return String(e.message).slice(0, 200); } };
async function drag(d, a, b, ms = 900) { d.off = { x: 0, y: 0 }; await d.draw([a, [...b, ms]], 400, 350); await nap(2200); }
export default (d) => [
  ['Khizana opened', async () => { d.sim('launch', '$', APP); await nap(14000); await d.shot('opened'); await d.session(); return { see: await d.js(SEE), dots: await dots(d) }; }],
  ['made smaller by its corner', async () => { const s = await d.js(SEE), [w, h] = s.screen; await drag(d, [w - 5, h - 5], [w * 0.7, h * 0.72]); await d.shot('corner'); return { see: await d.js(SEE), dots: await dots(d) }; }],
  ['by its other corner', async () => { const s = await d.js(SEE), [w, h] = s.screen; if (s.w < w - 40) return 'done already'; await drag(d, [5, h - 5], [w * 0.3, h * 0.72]); await d.shot('corner-2'); return d.js(SEE); }],
  ['a book in it', async () => { await d.js(`const R = await import('/js/reader.js'), { S } = await import('/js/state.js'); if (S.books[0]) await R.openBook(S.books[0].id, 0, 7); return 1`); await nap(1800); await d.shot('book'); return d.js(SEE); }],
  ['the first page in it', async () => { await d.js(`const s = await import('/js/state.js'); s.home({ ask: false }); return 1`); await nap(1200); await d.shot('home'); return d.js(SEE); }],
];
