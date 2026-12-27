// RDR-38: «شكل الصفحة»: «رواية», «رقمي» and «كتاب» chosen by a finger in «Aa»; each then read: the words that were being read stay, nothing
// jumps or runs past its page, the words a finger holds are the page's own, page by page as well, turned on its side, and after a new start.
import { nap } from '../tools/drive.mjs';
import { follow } from './look.mjs';
import { flowing, toBook } from './reader.mjs';

const MAIN = '[data-keep=main]';
const NAMES = { print: 'كتاب', novel: 'رواية', old: 'رقمي' };
/** How far the words at the head have moved since `a` was asked for, in px. */
const SPOT = `const R = await import('/js/reader.js'); return R.readSpot(document.querySelector('${MAIN}'))`;
const moved = (d, a) => d.js(`const R = await import('/js/reader.js'); const m = R.spotMoved(document.querySelector('${MAIN}'), ${JSON.stringify(a)}); return m == null ? null : Math.round(m)`);
/** What stands wrong on the pages in sight: words past their sheet, the letters not yet the look's own. */
const PAST = `const out = { looks: new Set(), past: [], font: '' }, m = document.querySelector('${MAIN}');
  for (const a of m.querySelectorAll('article.paper')) { const s = a.getBoundingClientRect(); if (s.bottom < 0 || s.top > innerHeight) continue; out.looks.add(['novel', 'old', 'print'].find((c) => a.classList.contains(c)) || a.className);
    if (m.scrollWidth > m.clientWidth + 1) out.past.push('the page is wider than the screen: ' + m.scrollWidth + '/' + m.clientWidth);
    for (const e of a.querySelectorAll('.text p, .text h3, .text .vh, .notes p')) { const r = document.createRange(); r.selectNodeContents(e); for (const q of r.getClientRects()) if (q.width > 1 && (q.left < s.left - 1 || q.right > s.right + 1)) { out.past.push(e.textContent.slice(0, 40) + ' ' + Math.round(q.left) + '…' + Math.round(q.right)); break; } } }
  const p = m.querySelector('article.paper .text p'); out.font = p ? getComputedStyle(p).fontFamily.split(',')[0] + ' ' + getComputedStyle(p).fontSize + ' ' + document.fonts.check('400 20px "Noto Naskh Arabic"', 'ابت') : 'no words';
  return { looks: [...out.looks], past: out.past.slice(0, 5), font: out.font }`;
const right = (r, v) => { if (r.looks.join() !== v || r.past.length) throw new Error(`${v}: ${JSON.stringify(r)}`); return r; };
const WORD = `const m = document.querySelector('${MAIN}'), w = document.createTreeWalker(m, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { const s = n.data.search(/[\\u0621-\\u064A]{4,}/); if (s < 0) continue; const r = document.createRange(); r.setStart(n, s); r.setEnd(n, s + 4); const b = r.getBoundingClientRect(); if (b.width > 8 && b.top > innerHeight * 0.4 && b.bottom < innerHeight * 0.7 && b.left > 30 && b.right < innerWidth - 30) return { x: b.x + b.width / 2, y: b.y + b.height / 2, t: n.data.slice(s, s + 14) }; } return null`;

export default (d) => {
  const size = () => d.js('return [innerWidth, innerHeight]');
  const menu = async () => {
    const there = () => d.js(`return [...document.querySelectorAll('[data-act=menu]')].some((e) => /الخط/.test(e.textContent + (e.getAttribute('aria-label') || '')) && e.getClientRects().length && e.getBoundingClientRect().top >= 0 && e.getBoundingClientRect().bottom <= innerHeight && getComputedStyle(e.closest('.phonebar, .bar, header, footer') || e).visibility !== 'hidden')`);
    if (!(await there())) { const [w, h] = await size(); await d.tap(w / 2, h * 0.55); await nap(700); }
    await d.tapOn('[data-act=menu]', 'الخط'); await nap(800);
  };
  const choose = async (v, shot) => {
    await menu(); const a = await d.js(SPOT); if (shot) await d.shot(shot);
    const t = Date.now(); await d.tapOn(`[data-act=pagelook][data-v=${v}]`); await d.until(`return !!document.querySelector('${MAIN} article.paper.${v}')`, 5e3, 30); const ms = Date.now() - t; await nap(900);
    const by = await moved(d, a), on = await d.js(`return [...document.querySelectorAll('.looks [aria-checked=true]')].map((e) => e.innerText.trim()).join()`);
    await d.shot(`${v}-menu`);
    const [w] = await size(); await d.tap(w / 2, 130); await nap(800);
    if (await d.js(`return !!document.querySelector('.menu, .raamenu')`)) throw new Error('«Aa» stays open');
    if (on !== NAMES[v] || Math.abs(by) > 60) throw new Error(`«${on}», the words moved ${by} px`);
    return { by, ms, ...right(await d.js(PAST), v) };
  };
  const flicks = async (n, up) => { const [w, h] = await size(); return follow(d, async () => { for (let i = 0; i < n; i++) { await d.draw([[w / 2, h * (up ? 0.3 : 0.75)], [w / 2 + 4, h * (up ? 0.75 : 0.3), 100]]); await nap(260); } }, { css: MAIN, rest: 2900 }); };
  const read = (v) => [
    [`«${NAMES[v]}»: down and up by a thumb`, async () => { const down = await flicks(5), up = await flicks(3, true); await d.shot(`${v}-read`); if (down.back || up.back) throw new Error(`it jumped: ${JSON.stringify([down, up])}`); return { down, up, ...right(await d.js(PAST), v) }; }],
    [`«${NAMES[v]}»: a word held`, async () => { const p = await d.js(WORD); if (!p) throw new Error('no word in sight'); await d.press(p.x, p.y, 900); await nap(900); await d.shot(`${v}-held`);
      const s = await d.js(`return String(getSelection())`); const [w, h] = await size(); await d.tap(w / 2, h * 0.9); await nap(700); if (!s || !p.t.includes(s.trim().slice(0, 4))) throw new Error(`held «${p.t}», chosen «${s}»`); return { held: p.t, s, left: await d.js('return String(getSelection())') }; }],
    [`«${NAMES[v]}»: page by page`, async () => {
      await menu(); await d.tapOn('[data-act=scrollmode]', 'صفحة'); await nap(1100); const [w, h] = await size(); if (await d.js(`return !!document.querySelector('.menu, .raamenu')`)) { await d.tap(w / 2, 130); await nap(800); }
      const at = `const { S } = await import('/js/state.js'); return S.reader.idx`, a = await d.js(at); await d.shot(`${v}-page`); const one = right(await d.js(PAST), v);
      await d.draw([[w * 0.25, h * 0.5], [w * 0.8, h * 0.505, 160]]); await nap(1000); const b = await d.js(at); await d.shot(`${v}-turned`); const two = right(await d.js(PAST), v);
      await menu(); await d.tapOn('[data-act=scrollmode]', 'تمرير').catch(() => d.js(`(await import('/js/actions.js')).actions.scrollmode(); return 1`)); await nap(1200); if (await d.js(`return !!document.querySelector('.menu, .raamenu')`)) { await d.tap(w / 2, 130); await nap(800); }
      if (b !== a + 1) throw new Error(`a swipe turned page ${a} to ${b}`); return { a, b, one, two }; }],
  ];
  return [
    ['a book, further in', async () => { await toBook(d); await flowing(d); await d.js(`const R = await import('/js/reader.js'), { S } = await import('/js/state.js'); await R.gotoPage(S.reader.part, 24, true); return 1`); await nap(2200); return d.js(PAST); }],
    ['«رواية» chosen', () => choose('novel', 'looks')], ...read('novel'),
    ['turned on its side and back: the same words', async () => { const a = await d.js(SPOT); await d.turn('LANDSCAPE'); await nap(1800); const x = await moved(d, a), side = right(await d.js(PAST), 'novel'); await d.shot('novel-side'); await d.turn('PORTRAIT'); await nap(1800); const y = await moved(d, a); if (Math.abs(y) > 60) throw new Error(`moved ${x}, then ${y} px`); return { x, y, side }; }],
    ['a new start: the look is kept, and the letters are there from the first', async () => {
      const id = await d.js(`const { S } = await import('/js/state.js'); return S.reader.detail.summary.id`);
      await d.open(); await d.until(`return document.body?.innerText.length > 20`); await nap(900);
      const r = await d.js(`const { openBook } = await import('/js/reader.js'); const seen = [], font = document.fonts.check('400 20px "Noto Naskh Arabic"', 'ابت'); let on = true; const step = () => { const p = document.querySelector('${MAIN} article.paper.novel .text[data-idx="30"] p'); if (p) { const h = Math.round(p.closest('article').getBoundingClientRect().height * 10) / 10; if (seen.at(-1) !== h) seen.push(h); } if (on) requestAnimationFrame(step); }; requestAnimationFrame(step); await openBook(${id}, 0, 30, null, { fresh: true }); await new Promise((f) => setTimeout(f, 2500)); on = false; return { font, heights: seen.slice(0, 12) }`);
      await d.shot('novel-again'); return { ...r, ...right(await d.js(PAST), 'novel') }; }],
    ['«رقمي» chosen', () => choose('old')], ...read('old'),
    ['«كتاب» again', () => choose('print')], ...read('print').slice(0, 1),
  ];
};
