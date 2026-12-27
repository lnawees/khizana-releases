// ANN-13 on a tablet on its side: the PDF beside the text, written on by a pen while the hand that holds it lies on the text, on the line between the
// two or on the page; the line drawn by a finger; a thumb that holds the tablet. (A simulator has no Pencil: the page is told that the finger that
// lands where `pen` says is one.)
import { nap } from '../tools/drive.mjs';
import base from './pdfdraw.mjs';

const ST = `const q = (s) => document.querySelector(s), r = (s) => q(s).getBoundingClientRect(), n = (s) => document.querySelectorAll('.pdfpages ' + s).length, g = r('.pdfgrip'), p = r('.pdfpane'), m = q('[data-keep=main]'), c = q('.pmcard')?.getBoundingClientRect(), R = Math.round;
  return { w: innerWidth, h: innerHeight, pane: R(p.width), full: p.width >= innerWidth - 1, top: R(q('.pdfbody').scrollTop), pg: R(r('.pdfpages .pg').width), grip: [g.x + g.width / 2, g.y + g.height / 2], strokes: n('svg path[data-id]:not(.live)'), words: getSelection().toString().trim(), text: R(m.scrollHeight > m.clientHeight ? m.scrollTop : document.scrollingElement.scrollTop), letters: R(q('[data-keep=main] .paper')?.getBoundingClientRect().width || 0), tx: (({ left, right }) => R((left + right) / 2))((q('[data-keep=main] .paper') || m).getBoundingClientRect()), at: q('.pager input')?.value, tool: q('.pdfpages').dataset.tool, zoom: visualViewport.scale, card: c && [R(c.left), R(c.top), R(c.right), R(c.bottom)], on: document.activeElement?.tagName, pens: window.__pens?.p.size || 0 }`;
// (asked of each touch as it lands, by its place; kept by its number)
export const PENS = `if (window.__pens) return 0; const pens = window.__pens = { p: new Set(), t: new Set() }, here = (e) => window.pen?.some(([x, y]) => Math.hypot(e.clientX - x, e.clientY - y) < 4);
  const kind = Object.getOwnPropertyDescriptor(PointerEvent.prototype, 'pointerType').get, of = Object.getOwnPropertyDescriptor(Touch.prototype, 'touchType')?.get;
  window.addEventListener('pointerdown', (e) => { if (here(e)) pens.p.add(e.pointerId); }, true);
  window.addEventListener('touchstart', (e) => { for (const t of e.changedTouches) if (here(t)) pens.t.add(t.identifier); }, { capture: true, passive: true });
  Object.defineProperty(PointerEvent.prototype, 'pointerType', { configurable: true, get() { return pens.p.has(this.pointerId) ? 'pen' : kind.call(this); } });
  Object.defineProperty(Touch.prototype, 'touchType', { configurable: true, get() { return pens.t.has(this.identifier) || here(this) ? 'stylus' : of ? of.call(this) : 'direct'; } });
  return 1`;
/** How the text's column stands: what can be scrolled, what holds it, which pages are drawn. */
export const HOW = `const m = document.querySelector('[data-keep=main]'), c = (e) => { const s = getComputedStyle(e); return [e.className || e.tagName, s.overflowY, s.touchAction, s.pointerEvents, e.scrollHeight, e.clientHeight, Math.round(e.scrollTop)].join(' '); }, { S } = await import('/js/state.js'), f = S.reader?.flow, up = []; for (let e = document.elementFromPoint(innerWidth * 0.62, innerHeight * 0.7); e; e = e.parentElement) up.push(c(e)); return { body: document.body.className, main: c(m), up, flow: f && [f.from, f.to, f.pages.size, !!f.busy, f.over, f.under], arts: [...document.querySelectorAll('[data-keep=main] article[data-pidx]')].map((a) => [a.dataset.pidx, a.offsetHeight]) }`;
export const say = (x) => JSON.stringify(x), need = (ok, x) => { if (!ok) throw new Error(say(x)); return x; };

export const EARS = `window.__told ||= []; __told.length = 0; if (!window.__ears2) { __ears2 = 1; const last = {}; for (const k of ['pointerdown', 'pointermove', 'pointerup', 'pointercancel', 'touchstart', 'touchmove', 'touchend', 'touchcancel', 'mousedown', 'click']) window.addEventListener(k, (e) => { const p = e.changedTouches ? [...e.changedTouches].map((t) => t.identifier + (t.touchType === 'stylus' ? 'pen' : '') + '@' + Math.round(t.clientX) + ',' + Math.round(t.clientY)).join('+') : e.pointerId + e.pointerType + '@' + Math.round(e.clientX) + ',' + Math.round(e.clientY); if (/move/.test(k)) { if (last.k === k) { last.n++; last.to = p; return; } } if (last.n) __told.push('   … ' + last.n + ' more, to ' + last.to); last.k = k; last.n = 0; __told.push(Math.round(performance.now()) + ' ' + k + ' ' + p + ' ' + (e.target.closest?.('.pdfpane') ? 'pdf' : 'text')); }, true); } return 1`;
/** The page's state, its tool, and a pen that writes while a hand rests. */
export const hands = (d) => {
  const st = () => d.js(ST), tool = async (k) => { if (await d.js(`return document.querySelector('.pdftools').hidden`)) { await d.tapOn('.pdfbar [data-p=tools]'); await nap(600); } await d.tapOn(`[data-p=tool][data-v=${k}]`); await nap(500); };
  /** The hand lands at (x, y) and rests; three strokes of the pen, the hand going along with each; it leaves. Each moment is as long for both. (The
   *  driver's finger is on the glass from its first place on: whoever comes later begins with pauses, and is put in its place as it lands.) */
  const write = async (x, y, rest, at, n = 3) => {
    const none = (ms) => ({ type: 'pause', duration: ms }), down = { type: 'pointerDown', button: 0 }, up = { type: 'pointerUp', button: 0 }, hand = [], pen = [], both = (a, b) => { hand.push(a); pen.push(b); };
    const from = (i) => [at[0] + i * 55, at[1]];
    await d.js(`window.pen = ${say([...Array(n)].map((_, i) => from(i)))}; return 1`);
    both(d.at(x, y), none(0)); both(down, none(0)); both(none(rest), none(rest));
    for (let i = 0; i < n; i++) { const [px, py] = from(i), hx = x + i * 10, hy = y - i * 10;
      if (i) both(none(120), none(120));
      both(none(0), d.at(px, py)); both(none(0), down); both(none(30), none(30));
      for (let k = 1; k <= 4; k++) both(d.at(hx + k * 2, hy - k * 2, 60), d.at(px + k * 9, py + (k % 2) * 26, 60));
      both(none(0), up); }
    both(none(150), none(150)); both(up, none(0));
    await d.fingers(hand, pen); await d.js('window.pen = null; return 1');
  };
  return { st, tool, write };
};

export default (d) => {
  const { st, tool, write } = hands(d);
  const MARKS = `const { S } = await import('/js/state.js'); const r = S.reader; const m = [...document.querySelectorAll('.pdfpages svg path[data-id]:not(.live)')]; return m.map((p) => [p.dataset.id, p.closest('.pg')?.dataset.g, (p.getAttribute('d') || '').slice(0, 40), (p.getAttribute('d') || '').length])`;
  const same = (a, b, n) => a.pane === b.pane && a.top === b.top && a.pg === b.pg && a.letters === b.letters && a.text === b.text && a.at === b.at && !b.words && b.strokes >= a.strokes + n && b.strokes - a.strokes === b.pens - a.pens; // (as many strokes as the pen came down: the driver presses once more now and then)
  let F;
  return [
    ...(d.local ? [['a PDF', async () => { await d.open(); await nap(900); await d.js(`localStorage.setItem('khizana.firsts', JSON.stringify({ off: true })); const { S } = await import('/js/state.js'); S.welcome = null; S.dialog = null; const { openBook } = await import('/js/reader.js'); await openBook(1, 0, 2); const { actions } = await import('/js/actions.js'); actions.pdf(document.createElement('b')); return 1`); await d.until(`return !!document.querySelector('.pdfpages .pg :is(img, canvas)')`, 30e3); }]] : [base(d)[0], ['no marks on it from before', async () => d.js(`const { api } = await import('/js/api.js'), { S } = await import('/js/state.js'); try { await api('net_pdf_marks_save', { book: S.reader.detail.summary.id, part: 0, file: 0, pages: Array.from({ length: 300 }, (_, i) => i), marks: [] }); return 'none left'; } catch (e) { return String(e && e.message || e).slice(0, 120); }`)], base(d)[1]]),
    ['turned on its side: the PDF stands beside the text', async () => { if (!d.local) { await d.turn('LANDSCAPE'); await nap(1800); await d.place(); } await d.js(PENS); await nap(1500); F = await st(); await d.shot('beside'); return need(!F.full && F.pane > 300 && F.w - F.pane > 300 && F.zoom === 1, F); }],
    ...[...Array(+process.env.ROUNDS || 1)].flatMap((_, n) => [
    ['what the page is told', async () => { await tool('pen'); const a = await st(), m = await d.js(MARKS); await d.js(EARS); await write(a.tx, a.h * 0.3, 150, [a.pane * 0.35, a.h * 0.6]); await nap(1200); const told = await d.js('return __told.splice(0)'), n = await d.js(MARKS), had = new Set(m.map((x) => x[0])); return '\n     ' + told.join('\n     ') + '\n     ' + n.filter((x) => !had.has(x[0])).map((x) => JSON.stringify(x)).join('\n     '); }],
    ['its hand on the text, a tap’s time before', async () => { await tool('pen'); const a = await st(); await write(a.tx, a.h * 0.3, 150, [a.pane * 0.35, a.h * 0.6]); await nap(1200); const b = await st(); await d.shot('hand-text'); return need(same(a, b, 3), [a, b]); }],
    ['its hand on the text, a second before', async () => { const a = await st(); await write(a.tx, a.h * 0.5, 1000, [a.pane * 0.35, a.h * 0.45]); await nap(1200); const b = await st(); await d.shot('hand-text-long'); return need(same(a, b, 3), [a, b]); }],
    ['its hand on the line', async () => { const a = await st(); await write(...a.grip, 200, [a.pane * 0.35, a.h * 0.7]); await nap(1200); const b = await st(); await d.shot('hand-line'); return need(same(a, b, 3), [a, b]); }],
    ['its hand on the page', async () => { const a = await st(); await write(a.pane * 0.8, a.h * 0.8, 200, [a.pane * 0.3, a.h * 0.4]); await nap(1200); const b = await st(); await d.shot('hand-page'); return need(same(a, b, 3), [a, b]); }],
    ['a finger then scrolls the text, and the pages', async () => { const a = await st(), x = a.tx, how = await d.js(HOW); await d.js(EARS); await d.draw([[x, a.h * 0.7], [x, a.h * 0.35, 220]], 60); await nap(1500); const b = await st();
      // (it moved nothing: what the page was told, how it stood, and whether the next ones move it)
      if (b.text <= a.text + 100) { const told = await d.js('return __told.splice(0)'), more = []; for (let i = 0; i < 3; i++) { const p = await st(); await d.draw([[x, a.h * 0.7], [x, a.h * 0.35, 220]], 60); await nap(1500); more.push((await st()).text - p.text); } console.log(`     the first flick moved ${b.text - a.text} px, the next ones ${more}\n     before: ${say(how)}\n     after: ${say(await d.js(HOW))}\n     ${told.join('\n     ')}`); }
      await d.draw([[a.pane / 2, a.h * 0.7], [a.pane / 2, a.h * 0.4, 220]], 60); await nap(1500); const c = await st(); return need(b.text > a.text + 100 && c.top > b.top + 80 && c.pg === a.pg, [a, b, c]); }],
    ].map(([k, f], i) => [n ? `${k}, ${n + 1}` : k, n && !i ? async () => { await d.js(`const m = document.querySelector('[data-keep=main]'); (m.scrollHeight > m.clientHeight ? m : document.scrollingElement).scrollTop = 0; return 1`); await nap(700); return f(); } : f])),
    ['a finger draws the line aside, and back', async () => { const a = await st(), [x, y] = a.grip; await d.draw([[x + 9, y + 25], [x - 40, y + 25, 150], [x - 131, y + 25, 250]], 80); await nap(1200); const b = await st(); await d.shot('narrower'); await d.draw([[b.grip[0] + 9, y + 25], [b.grip[0] + 149, y + 25, 300]], 80); await nap(1200); const c = await st(); return need(Math.abs(a.pane - b.pane - 140) < 14 && Math.abs(c.pane - a.pane) < 14, [a, b, c]); }],
    // (WebKit itself scrolls nothing for a finger while another rests on another part, in a plain page too: thumbs.mjs. Asked here: no pinch, nothing turned)
    ['a thumb on the text, a finger on the pages', async () => { await tool('browse'); const a = await st(), y = a.h * 0.7; const none = (ms) => ({ type: 'pause', duration: ms }), down = { type: 'pointerDown', button: 0 }, up = { type: 'pointerUp', button: 0 };
      await d.js(EARS); await d.fingers([d.at(a.w - 24, y), down, none(200), none(0), none(30), none(250), none(60), none(0), none(200), up], [none(0), none(200), d.at(a.pane / 2, y), down, none(30), d.at(a.pane / 2, y - 220, 250), none(60), up, none(200), none(0)]); await nap(1500); const b = await st();
      return need(b.pg === a.pg && b.letters === a.letters && b.pane === a.pane , [a, b, await d.js('return __told.splice(0)')]); }],
    ['a thumb on the pages, a finger on the text', async () => { const a = await st(), y = a.h * 0.7, x = a.tx; const none = (ms) => ({ type: 'pause', duration: ms }), down = { type: 'pointerDown', button: 0 }, up = { type: 'pointerUp', button: 0 };
      await d.js(EARS); await d.fingers([d.at(22, y), down, none(200), none(0), none(30), none(250), none(60), none(0), none(200), up], [none(0), none(200), d.at(x, y), down, none(30), d.at(x, y - 220, 250), none(60), up, none(200), none(0)]); await nap(1500); const b = await st(); await d.shot('thumbs');
      return need(b.pg === a.pg && b.letters === a.letters && b.pane === a.pane , [a, b, await d.js('return __told.splice(0)')]); }],
    ['two fingers on the pages, and on the text', async () => { const a = await st(), x = a.tx; await d.js(EARS); await d.pinch(a.pane / 2, a.h * 0.55, 60, 130); await nap(1500); const b = await st(), told = await d.js('return __told.splice(0)'); await d.double(a.pane / 2, a.h * 0.55); await nap(1500); const c = await st(); await d.pinch(x, a.h * 0.5, 60, 90); await nap(1500); const e = await st(); await d.shot('text-bigger');
      await d.js(`(await import('/js/pagezoom.js')).setPage(1); return 1`); await nap(900); const f = await st(); return need(b.pg > a.pg * 1.3 && Math.abs(c.pg - a.pg) < 3 && b.letters === a.letters && e.letters > a.letters * 1.1 && f.letters === a.letters && e.pg === c.pg, [...[a, b, c, e, f].map((v) => [v.pg, v.letters]), told]); }],
    ['the PDF alone, and a note with the keyboard', async () => { await d.tapOn('.pdfbar [data-p=full]'); await nap(1200); await tool('note'); const a = await st(); await d.tap(a.w / 2 - 60, a.h * 0.8); await nap(1800); const b = await st(); await d.shot('note'); await d.type('كلمة'); await nap(400); await tool('browse'); await nap(1500); const c = await st(); await d.shot('note-gone');
      need(a.full && b.on === 'TEXTAREA' && b.card && b.card[1] >= 0 && b.card[3] <= b.h + 1 && (d.local || b.h < a.h - 100), [a, b, c]); return need(b.pg === a.pg && c.pg === a.pg && Math.abs(c.top - a.top) < 3 && c.h === a.h, [a, b, c]); }],
    ['upright again', async () => { await d.tapOn('.pdfbar [data-p=close]'); await nap(900); if (!d.local) { await d.turn('PORTRAIT'); await nap(1500); } return 1; }],
  ];
};
