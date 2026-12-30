// A book of the reader's own, read: scrolled as one long page, turned page by page, words chosen, the bars.
import { nap } from '../tools/drive.mjs';
import { LOOK, follow, past, toHome } from './look.mjs';

const MAIN = '[data-keep=main]';
const AT = `const m = document.querySelector('[data-keep=main]'); return (document.querySelector('[data-act=gotodlg]')?.innerText || '?') + ' | ' + (m?.innerText || '').replace(/\\s+/g, ' ').slice(0, 60)`;
/** The first line in sight and where it stands: what the eye is on. */
const EYE = `const m = document.querySelector('[data-keep=main]').getBoundingClientRect(); for (const p of document.querySelectorAll('.paper p, .paper h1, .paper h2, .paper h3, .paper .ln')) { const r = p.getBoundingClientRect(); if (r.height && r.top >= m.top + 60) return [p.innerText.slice(0, 30), Math.round(r.top)]; } return null;`;

export async function toBook(d, words = '') {
  await d.open(); await d.place(); await past(d);
  if (await d.js(`return (await import('/js/state.js')).S.view !== 'library' || !!document.querySelector('.overlay, .menu')`)) await toHome(d); // (PLAT-17: begun again where the last walk left it, in a book)
  if (await d.js(`return innerWidth < 840`)) { await d.tapOn('[data-act=drawer]'); await nap(800); } // (on its side an iPad has them in its rail)
  await d.tapOn('[data-act=mybooks]'); await nap(1200);
  const t = Date.now();
  await d.tapOn('main [data-act=open]', words);
  await d.until(`return !!document.querySelector('.reader ${MAIN}')?.innerText.trim()`, 20e3, 60);
  const ms = Date.now() - t; await nap(900);
  return ms;
}
/** The book as one long page (a monkey may have left it page by page). */
export const flowing = async (d) => { if (await d.js(`const { S } = await import('/js/state.js'); if (S.scroll) return false; (await import('/js/actions.js')).actions.scrollmode(); return true`)) await nap(1500); };
export default (d) => [
  ['open a book', async () => { const ms = await toBook(d); await flowing(d); await d.shot('reader'); return { ms, at: await d.js(AT) }; }],
  ['its lines', async () => {
    // (RDR-34: none past its page, and the letters stretched joined to their word: an older system cannot, and stretches none)
    const r = await d.js(`const { gotoPage } = await import('/js/reader.js'), { S } = await import('/js/state.js'); await gotoPage(S.reader.part, 11, true); await new Promise((f) => setTimeout(f, 2500));
      const l = [...document.querySelectorAll('.pl')].filter((e) => e.getClientRects().length), far = (e) => { const b = e.parentElement.getBoundingClientRect(); return [...e.querySelectorAll('span, b, mark')].some((x) => [...x.getClientRects()].some((c) => c.width && (c.left < b.left - 2 || c.right > b.right + 2))); };
      const e = document.createElement('div'); e.style.cssText = 'position:fixed;top:0;visibility:hidden;white-space:pre;font:400 100px "Khizana Print", Amiri, serif;font-kerning:none'; e.innerHTML = '<span>\u0628\u0640\u0647</span> <span>\u0628<i class="ks" data-k="\u0640"></i>\u0647</span>'; document.documentElement.append(e); const w = [...e.children].map((x) => x.getBoundingClientRect().width); e.remove();
      const o = { lines: l.length, stretched: document.querySelectorAll('.ks').length, joins: Math.abs(w[1] - w[0]) < w[0] * 0.05, w, past: l.filter(far).slice(0, 4).map((x) => x.innerText.slice(0, 60)) };
      await gotoPage(S.reader.part, 0, true); await new Promise((f) => setTimeout(f, 1200)); return o`);
    if (!r.lines || r.past.length || r.joins !== r.stretched > 0) throw new Error(JSON.stringify(r));
    return r; }],
  ['what is on it', () => d.js(LOOK)],
  ['down slowly', () => follow(d, () => d.draw([[200, 600], [205, 300, 600]], 200), { css: MAIN, rest: 700 })],
  ['down with a flick', () => follow(d, () => d.draw([[200, 620], [205, 260, 110]]), { css: MAIN, rest: 2600 })],
  ['and five more, one after the other', () => follow(d, async () => { for (let i = 0; i < 5; i++) { await d.draw([[200, 620], [205, 200, 90]]); await nap(250); } }, { css: MAIN, rest: 3000 })],
  ['where', async () => { await d.shot('scrolled'); return d.js(AT); }],
  ['up with flicks: nothing jumps', () => follow(d, async () => { for (let i = 0; i < 5; i++) { await d.draw([[200, 220], [205, 640, 90]]); await nap(250); } }, { css: MAIN, rest: 3000 })],
  ['at rest nothing moves', async () => { const a = await d.js(EYE); await nap(1500); const b = await d.js(EYE); return [a, b]; }],
  ['a tap in the middle: the bars', async () => { const c = 'return document.body.className'; const a = await d.js(c); await d.tap(200, 420); await nap(700); const b = await d.js(c); await d.shot('bars'); await d.tap(200, 420); await nap(700); return [a, b, await d.js(c)]; }],
  ['page by page', async () => {
    if (!(await d.js(`return !!document.querySelector('[data-act=menu][data-menu]') && document.body.classList.contains('mbars')`))) { await d.tap(200, 420); await nap(600); }
    await d.tapOn('[data-act=menu]', 'الخط'); await nap(800); await d.shot('font'); const l = await d.js(LOOK);
    await d.tapOn('[data-act=scrollmode]', 'صفحة'); await nap(1000);
    await d.tap(200, 150); await nap(800); await d.shot('page'); return l.acts; }],
  ['turn it by a swipe', async () => { const a = await d.js(AT); await d.draw([[100, 400], [320, 405, 160]]); await nap(900); const b = await d.js(AT); await d.shot('turned'); return [a, b]; }],
  ['three more, quickly', async () => { for (let i = 0; i < 3; i++) { await d.draw([[100, 400], [320, 405, 110]]); await nap(200); } await nap(900); return d.js(AT); }],
  ['a swipe taken back', async () => { const a = await d.js(AT); await d.draw([[100, 400], [220, 404, 250], [110, 404, 250]], 60); await nap(800); const b = await d.js(AT); return a === b ? 'stays' : ['MOVED', a, b]; }],
  ['hold a word', async () => {
    // (the first pages are titles, with no word in the middle of the screen: a page of text)
    const word = () => d.js(`const m = document.querySelector('[data-keep=main]'); const w = document.createTreeWalker(m, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { const s = n.data.search(/[\\u0621-\\u064A]{4,}/); if (s < 0) continue; const r = document.createRange(); r.setStart(n, s); r.setEnd(n, s + 4); const b = r.getBoundingClientRect(); if (b.width > 10 && b.top > 200 && b.bottom < innerHeight - 200 && n.parentElement.closest('.paper')) return { x: b.x + b.width / 2, y: b.y + b.height / 2, t: n.data.slice(s, s + 12) }; } return null;`);
    let p; for (let i = 40; i < 46 && !p; i++) { await d.js(`const { gotoPage } = await import('/js/reader.js'), { S } = await import('/js/state.js'); await gotoPage(S.reader.part, ${i}, true); return 1`); await nap(1500); p = await word(); }
    if (!p) throw new Error('no word in sight');
    await d.press(p.x, p.y, 900); await nap(900); await d.shot('chosen');
    return { held: p.t, sel: await d.js(`return { s: String(getSelection()), bar: [...document.querySelectorAll('.selbar button')].filter((b) => b.getClientRects().length).map((b) => b.innerText.trim()) }`) };
  }],
  ['copy', async () => { await d.tapOn('.selbar button', 'نسخ'); await nap(900); await d.shot('copied'); return d.js(`return { s: String(getSelection()), toast: document.querySelector('.toast')?.innerText || '' }`); }],
  ['the choice goes by a tap', async () => { await d.tap(200, 650); await nap(600); return d.js(`return { s: String(getSelection()), bar: document.querySelectorAll('.selbar').length }`); }],
  ['back to one long page', async () => { await d.js(`if (!document.body.classList.contains('mbars')) return 0; return 1`); if (!(await d.js(`return document.body.classList.contains('mbars')`))) { await d.tap(200, 420); await nap(600); } await d.tapOn('[data-act=menu]', 'الخط'); await nap(800); await d.tapOn('[data-act=scrollmode]', 'متصل'); await nap(900); await d.tap(200, 150); await nap(700); return d.js(AT); }],
];
