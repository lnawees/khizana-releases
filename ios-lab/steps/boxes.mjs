// Every box one types in, with the keyboard up: the box is in sight, so is the window's button, nothing grows, and the page is back
// in its place as the keyboard goes. A word marked and a note written on it first, as a reader does (ANN-*).
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
import { flowing, toBook } from './reader.mjs';

const BOX = `const a = document.activeElement, r = a?.getBoundingClientRect(), w = a?.closest('.dialog, .sheet, .panel, form'), b = w && [...w.querySelectorAll('.btn.primary')].filter((x) => x.getClientRects().length).at(-1), q = b?.getBoundingClientRect(), f = (x) => x && [Math.round(x.top), Math.round(x.bottom)];
  return { box: a?.dataset?.in || a?.tagName, size: parseFloat(getComputedStyle(a).fontSize), h: innerHeight, vh: Math.round(visualViewport.height), vtop: Math.round(visualViewport.offsetTop), zoom: visualViewport.scale, page: Math.round(scrollY), at: f(r), win: f(w?.getBoundingClientRect()), btn: f(q), v: (a?.value || '').slice(0, 40) }`;
const REST = `return { h: innerHeight, vh: Math.round(visualViewport.height), zoom: visualViewport.scale, over: document.querySelectorAll('.overlay').length, in: document.activeElement?.tagName, most: document.scrollingElement.scrollHeight - document.scrollingElement.clientHeight, page: Math.round(scrollY), fixed: Math.round(document.querySelector('#app')?.getBoundingClientRect().left || 0) }`;
const act = (d, name, data = {}) => d.js(`const { actions } = await import('/js/actions.js'); const b = document.createElement('b'); Object.assign(b.dataset, ${JSON.stringify(data)}); await actions.${name}(b); return 1`);
let full = 0;
/** The box `css` touched, words typed in it, looked at, and `leave`. */
export async function box(d, name, css, words, leave, opts = {}) {
  if (css) await d.tapOn(css); await nap(1500);
  const a = await d.js(BOX); await d.shot(`${name}-keys`);
  if (words) { await d.type(words); await nap(700); }
  const b = await d.js(BOX), bad = [];
  for (const [k, x] of [['empty', a], ['typed', b]]) {
    if (x.box === 'BODY') bad.push(`${k}: no box has the keyboard`);
    else if (x.at[0] < -1 || x.at[1] > x.vh + 1) bad.push(`${k}: the box is out of sight ${x.at} of ${x.vh}`);
    if (x.btn && !opts.long && (x.btn[1] > x.vh + 1 || x.btn[0] < 0)) bad.push(`${k}: the button is out of sight ${x.btn} of ${x.vh}`);
    if (x.vtop > 1) bad.push(`${k}: the page's head is ${x.vtop} px out of sight`);
    if (Math.abs(x.zoom - 1) > 0.01) bad.push(`${k}: grown to ${x.zoom}`);
  }
  if (words && !b.v.includes(words.slice(0, 6).trim())) bad.push(`typed «${b.v}»`);
  await leave(); await nap(1500);
  const c = await d.js(REST); await d.shot(`${name}-after`);
  if (full && c.h !== full && !opts.stays) bad.push(`${c.h} tall after, not ${full}`);
  if (Math.abs(c.zoom - 1) > 0.01) bad.push(`grown to ${c.zoom} after`);
  if (bad.length) throw new Error(`${bad.join('; ')} ${JSON.stringify([a, b, c])}`);
  return [a, b, c];
}
/** A word of the page near the middle, held, and what the bar under it offers. */
export async function word(d) {
  const p = await d.js(`const m = document.querySelector('[data-keep=main]'), w = document.createTreeWalker(m, NodeFilter.SHOW_TEXT); let n, best = null; const H = innerHeight; while ((n = w.nextNode())) { if (!n.parentElement.closest('.paper') || n.parentElement.closest('[data-ann]')) continue; for (const q of n.data.matchAll(/[\\u0621-\\u0652]{4,}/g)) { const r = document.createRange(); r.setStart(n, q.index); r.setEnd(n, q.index + q[0].length); const b = r.getBoundingClientRect(); if (b.top < H * 0.25 || b.bottom > H * 0.7 || !b.width) continue; const c = b.x + b.width / 2, e = Math.abs(c - innerWidth / 2) + Math.abs(b.y - H / 2) / 2; if (!best || e < best.e) best = { e, x: c, y: b.y + b.height / 2, t: q[0] }; } } return best;`);
  if (!p) throw new Error('no word in sight');
  if (d.local) await d.js(`const r = document.caretRangeFromPoint(${p.x}, ${p.y}); getSelection().setBaseAndExtent(r.startContainer, r.startOffset, r.startContainer, r.startOffset); getSelection().modify('move', 'backward', 'word'); getSelection().modify('extend', 'forward', 'word'); return 1`); // (a browser here chooses no word by itself)
  else await d.press(p.x, p.y, 900);
  await d.until(`return !!document.querySelector('.selbar button')`, 6e3); await nap(500);
  return p.t;
}
const MARKS = `return { marks: [...document.querySelectorAll('[data-ann]')].map((e) => [e.className, e.innerText.slice(0, 20), e.style.background]).slice(0, 6), sel: String(getSelection()), over: document.querySelector('.overlay, .ctx, .sheet')?.innerText.replace(/\\s+/g, ' ').slice(0, 160) || '' }`;
export default (d) => [
  ['a book, at a page of text', async () => { await toBook(d); await flowing(d); await d.js(`const { gotoPage } = await import('/js/reader.js'), { S } = await import('/js/state.js'); await gotoPage(S.reader.part, 11, true); return 1`); await nap(2000); full = await d.js('return innerHeight'); return full; }],
  ['a word marked', async () => { const t = await word(d); await d.tapOn('.selbar [data-v=hl]'); await nap(1200); await d.shot('marked'); const r = await d.js(MARKS); if (!r.marks.some((x) => /hl/.test(x[0]))) throw new Error(JSON.stringify([t, r])); return [t, r]; }],
  ['the mark touched: its colours', async () => { await d.tapOn('.ann-hl'); await nap(1100); await d.shot('mark-menu'); return d.js(MARKS); }],
  ['another colour', async () => { const was = await d.js(`return document.querySelector('.ann-hl').style.background`); await d.tapOn('[data-act=annrecolour]:not([aria-pressed=true]):not(.on)'); await nap(1200); const r = await d.js(MARKS); await d.shot('recoloured'); return [was, r]; }],
  ['a note written', async () => { const t = await word(d); await d.tapOn('.selbar [data-v=note]'); await nap(1100); const up = await d.js(BOX);
    const r = await box(d, 'note', up.box === 'noteval' ? '' : '[data-in=noteval]', 'يراجع هذا الموضع في الكافي', () => d.tapOn('[data-act=donote]')); const m = await d.js(MARKS); if (!m.marks.some((x) => /note/.test(x[0]))) throw new Error(JSON.stringify(m)); return [t, up.box, r, m]; }],
  ['the note touched', async () => { await d.tapOn('.ann-note'); await nap(1100); await d.shot('note-menu'); const r = await d.js(MARKS); if (!/الكافي/.test(r.over)) throw new Error(JSON.stringify(r)); await d.tap(200, 60); await nap(900); return r; }],
  ['a page gone to', async () => {
    // (the wide look has the box itself under the page)
    if (await d.js(`return !!document.querySelector('[data-in=pagejump]')?.getClientRects().length`)) {
      const go = await box(d, 'goto', '[data-in=pagejump]', '', async () => { await d.js(`document.querySelector('[data-in=pagejump]').value = ''; return 1`); await d.type('25'); await nap(600); await d.shot('goto-typed'); await d.type('\n'); }), at = await d.js(`return (await import('/js/state.js')).S.reader.page?.label`);
      if (!/^(25|٢٥)$/.test(at)) throw new Error(`page ${at} came, not 25`); return [at, go];
    }
    if (!(await d.js(`return !!document.querySelector('[data-act=gotodlg]')?.getClientRects().length`))) { await d.tap(200, 420); await nap(700); } await d.tapOn('[data-act=gotodlg]'); await nap(1200); const up = await d.js(BOX); return [up.box, await box(d, 'goto', up.box === 'gotopage' ? '' : '[data-in=gotopage]', '25', () => d.tapOn('[data-act=dogoto]')), await d.js(`return document.querySelector('[data-act=gotodlg]')?.innerText`)]; }],
  ['a mistake reported', async () => { await d.js(`const { S } = await import('/js/state.js'); S.dialog = { kind: 'report', what: 'page', book: '1', version: '', title: S.reader.detail.summary.title, part: S.reader.part, vol: 1, page: 25, label: '25', note: '', fix: '' }; (await import('/js/app.js')).render?.(); (await import('/js/state.js')).live.render?.(); return 1`); await nap(900);
    return box(d, 'report', '[data-in=repfix]', 'الصواب هكذا', () => d.tapOn('.overlay [data-act=closedialog]'), { long: true }); }],
  ['details suggested: the last of its boxes', async () => { await d.js(`const { S, live } = await import('/js/state.js'); const now = {}; S.dialog = { kind: 'suggest', id: S.reader.detail.summary.id, site: '', ref: '1', version: '', now, fix: {}, note: '', state: '' }; (await import('/js/app.js')).render?.(); live.render?.(); return 1`); await nap(900);
    return box(d, 'suggest', '[data-in=sgnote]', 'طبعة أخرى', () => d.tapOn('.overlay [data-act=closedialog]'), { long: true }); }],
  ['a shelf named', async () => { await act(d, 'home').catch(() => 0); await nap(1200); await act(d, 'newshelf'); await nap(1300); const up = await d.js(BOX); return [up.box, await box(d, 'shelf', up.box === 'shelfname' ? '' : '[data-in=shelfname]', 'كتب الفقه', () => d.tapOn('.overlay [data-act=closedialog]'))]; }],
  ['the dictionaries', async () => { await act(d, 'lexicon'); await nap(2500); return box(d, 'lexicon', 'main [data-in=lexq]', 'صلاة', () => d.type('\n')); }],
  ['the prayers', async () => { await act(d, 'home'); await nap(900); await act(d, 'adiya'); await nap(3500); return box(d, 'adiya', 'main [data-in=adq]', 'كميل', () => d.type('\n')); }],
  ['my notes', async () => { await act(d, 'home'); await nap(900); await act(d, 'notes'); await nap(1800); await d.shot('notes'); const l = await d.js(`return document.querySelector('main').innerText.replace(/\\s+/g, ' ').slice(0, 300)`); const r = await box(d, 'notes', '[data-in=notesq]', 'الكافي', () => d.type('\n')); return [l, r]; }],
];
