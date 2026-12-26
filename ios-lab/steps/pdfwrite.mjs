// ANN-13: a PDF written on by a real finger and with the real keyboard: strokes, two quick dots, two fingers, a note low on the page (does the
// keyboard come, does its window stand above it, is what is typed kept by a tap outside), the eraser and its undoing; then a pen. (A simulator has
// no Pencil: the page is told that the finger is one, by the same two words by which it knows a Pencil, and once by a pen's own events.)
import { nap } from '../tools/drive.mjs';
import base from './pdfdraw.mjs';

const N = `const b = document.querySelector('.pdfbody'), c = document.querySelector('.pmcard')?.getBoundingClientRect(), n = (q) => document.querySelectorAll('.pdfpages ' + q).length;
  return { top: Math.round(b.scrollTop), w: Math.round(document.querySelector('.pdfpages .pg').getBoundingClientRect().width), strokes: n('svg path[data-id]:not(.live)'), live: n('svg .live'), notes: n('.pmnote'), card: c && [Math.round(c.left), Math.round(c.top), Math.round(c.right), Math.round(c.bottom)], on: document.activeElement?.tagName, typed: document.querySelector('.pmcard textarea')?.value, h: innerHeight, cls: document.querySelector('.pdfpages').className }`;
const PEN = (on) => `const kinds = [[PointerEvent.prototype, 'pointerType', 'pen'], [Touch.prototype, 'touchType', 'stylus']]; window.__pen ||= kinds.map(([o, k]) => Object.getOwnPropertyDescriptor(o, k));
  kinds.forEach(([o, k, v], i) => { if (${on}) Object.defineProperty(o, k, { configurable: true, get() { return v; } }); else if (__pen[i]) Object.defineProperty(o, k, __pen[i]); else delete o[k]; }); return ${on}`;
const say = (x) => JSON.stringify(x);
export default (d) => {
  let W = 402, H = 778; const st = () => d.js(N), tool = async (k) => { await d.tapOn(`[data-p=tool][data-v=${k}]`); await nap(500); };
  const keys = (a) => d.local || a.h < H - 100; // (the keyboard took its room)
  const need = (ok, x) => { if (!ok) throw new Error(say(x)); return x; };
  return [
    // (in this container's browser: a small PDF of its own, book 1)
    ...(d.local ? [['a PDF', async () => { await d.open(); await nap(900); await d.js(`localStorage.setItem('khizana.firsts', JSON.stringify({ off: true })); const { S } = await import('/js/state.js'); S.welcome = null; S.dialog = null; const { openBook } = await import('/js/reader.js'); await openBook(1, 0, 2); await fetch('/api/net_pdf_marks_save', { method: 'POST', body: JSON.stringify({ book: 1, part: 0, file: 0, pages: Array.from({ length: 40 }, (_, i) => i), marks: [] }) }); (await import('/js/actions.js')).actions.pdf(); return 1`); await d.until(`return !!document.querySelector('.pdfpages .pg :is(img, canvas)')`, 20e3); await nap(1200); await d.tapOn('.pdfbar [data-p=tools]'); await nap(400); }]] : base(d).slice(0, 3)),
    ['the page', async () => { [W, H] = await d.js('return [innerWidth, innerHeight]'); return st(); }],
    ['the pen by a finger', async () => { await tool('pen'); const a = await st(); await d.draw([[W * 0.3, H * 0.4], [W * 0.5, H * 0.45, 200], [W * 0.6, H * 0.5, 200]], 40); await nap(500); const b = await st(); await d.shot('pen'); return need(b.strokes === a.strokes + 1 && b.top === a.top, [a, b]); }],
    ['two quick dots', async () => { const a = await st(); await d.double(W * 0.4, H * 0.6); await nap(1200); const b = await st(); await d.shot('dots'); return need(b.w === a.w && b.strokes === a.strokes + 2, [a, b]); }],
    ['two fingers', async () => { const a = await st(); await d.pinch(W / 2, H * 0.55, 60, 150); await nap(1500); const b = await st(); await d.shot('zoomed'); need(b.w > a.w * 1.3 && b.strokes === a.strokes && !b.live, [a, b]); await d.pinch(W / 2, H * 0.55, 160, 50); await nap(1500); const c = await st(); return need(c.strokes === a.strokes, [a, b, c]); }],
    ['a note low on the page', async () => { await tool('note'); await d.tap(W * 0.4, H - 90); await nap(1600); const a = await st(); await d.shot('note'); return need(a.on === 'TEXTAREA' && keys(a) && a.card && a.card[1] >= 0 && a.card[3] <= a.h, a); }],
    ['what is typed in it', async () => { await d.type('ملاحظة أولى'); await nap(500); const a = await st(); return need(a.typed.endsWith('ملاحظة أولى'), a); }], // (walked twice in one app, the note is there already)
    ['a tap outside', async () => { const c = (await st()).card; await d.tap(c[0] > 60 ? c[0] / 2 : (c[2] + W) / 2, c[1] + 60); await nap(1500); const a = await st(); await d.shot('kept'); return need(!a.card && a.notes >= 1 && a.h === H, a); }],
    ['a double tap for another', async () => { const n = (await st()).notes; await d.double(W * 0.3, H * 0.35); await nap(1600); const a = await st(); need(a.card && a.on === 'TEXTAREA' && keys(a), a); await d.type('ثانية'); await nap(300); await tool('eraser'); const b = await st(); return need(b.notes === n + 1 && !b.card, [a, b]); }],
    ['its icon, read again and more written', async () => { await tool('browse'); const p = await d.js(`const r = document.querySelector('.pdfpages .pmnote').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]`); await d.tap(...p); await nap(1600); const a = await st(); await d.shot('again'); need(a.card && a.on === 'TEXTAREA', a); await d.type(' وزيادة'); await nap(300); const b = await st(); await d.tapOn('.pmcard [data-n=save]'); await nap(900); return need(/ وزيادة$/.test(b.typed) && !(await st()).card, b); }],
    ['a press beside the pages puts it away', async () => {
      await tool('browse'); const p = await d.js(`const r = document.querySelector('.pdfpages .pmnote').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]`); const n = (await st()).notes;
      await d.tap(...p); await nap(1500); const a = await st(); need(a.card, a);
      const side = await d.js(`const b = document.querySelector('.pdfbody'), r = b.getBoundingClientRect(); for (const p of document.querySelectorAll('.pdfpages .pg')) { const y = p.getBoundingClientRect().bottom + 4; if (y > r.top + 20 && y < r.bottom - 10) for (const x of [r.left + b.clientWidth / 2, 14, r.left + b.clientWidth - 14]) { const e = document.elementFromPoint(x, y); if (e && b.contains(e) && !e.closest('.pg')) return [x, y]; } } for (let y = r.top + 20; y < r.bottom - 10; y += 6) for (const x of [r.left + 3, r.left + b.clientWidth - 3]) { const e = document.elementFromPoint(x, y); if (e && b.contains(e) && !e.closest('.pg')) return [x, y]; } return null`);
      need(side, 'no place beside the pages in sight'); await d.tap(...side); await nap(1200); const b = await st(); await d.shot('beside'); return need(!b.card && b.notes === n, [side, a, b]);
    }],
    ['the eraser, and undone', async () => { await tool('eraser'); const a = await st(); await d.draw([[W * 0.45, H * 0.36], [W * 0.46, H * 0.62, 250]], 40); await nap(500); const b = await st(); for (let i = b.strokes; i < a.strokes; i++) { await d.tapOn('[data-p=undo]'); await nap(250); } const c = await st(); return need(b.strokes < a.strokes && c.strokes === a.strokes, [a.strokes, b.strokes, c.strokes]); }],
    ['a pen writes', async () => { await tool('pen'); await d.js(PEN(true)); const a = await st(); await d.draw([[W * 0.3, H * 0.7], [W * 0.5, H * 0.66, 150], [W * 0.7, H * 0.72, 150]], 40); await nap(400); await d.draw([[W * 0.3, H * 0.76], [W * 0.32, H * 0.86, 150]], 20); await nap(500); const b = await st(); await d.js(PEN(false)); return need(b.strokes === a.strokes + 2 && b.top === a.top && /bypen/.test(b.cls), [a, b]); }],
    ['a finger then moves the pages', async () => { const a = await st(); await d.draw([[W * 0.5, H * 0.75], [W * 0.5, H * 0.35, 200]], 20); await nap(1500); const b = await st(); await d.shot('moved'); return need(b.top > a.top + 150 && b.strokes === a.strokes, [a, b]); }],
    ['a tap and a double tap of it write nothing and zoom nothing', async () => { const a = await st(); await d.tap(W * 0.5, H * 0.5); await nap(300); await d.double(W * 0.5, H * 0.5); await nap(1000); const b = await st(); return need(b.strokes === a.strokes && b.w === a.w, [a, b]); }],
    ['two fingers zoom', async () => { const a = await st(); await d.pinch(W / 2, H * 0.55, 60, 150); await nap(1500); const b = await st(); await d.pinch(W / 2, H * 0.55, 160, 50); await nap(1500); return need(b.w > a.w * 1.3 && b.strokes === a.strokes, [a, b]); }],
    ['the pen again, in the middle of the page', async () => { await d.js(PEN(true)); const a = await st(); await d.draw([[W * 0.3, H * 0.5], [W * 0.34, H * 0.7, 200]], 20); await nap(500); const b = await st(); await d.js(PEN(false)); return need(b.strokes === a.strokes + 1 && Math.abs(b.top - a.top) < 2, [a, b]); }],
    // (does this browser wait for the pages' answer by itself, or only when the document listens too: pdfview.js, `byWhom`?)
    ['a pen\'s strokes one after another', async () => {
      const out = {};
      for (const deaf of [true, false]) {
        await tool('pen');
        await d.js(`if (${deaf}) document.addEventListener = function (n, f, o) { if (/^touch/.test(n) && o && o.passive === false && !o.capture) return; EventTarget.prototype.addEventListener.call(this, n, f, o); }; else delete document.addEventListener; return 1`);
        await d.js(PEN(true)); const a = await st(), at = [];
        for (let i = 0; i < 5; i++) { await d.draw([[W * (0.25 + i * 0.1), H * 0.62], [W * (0.27 + i * 0.1), H * 0.42, 140]], 20); await nap(350); at.push((await st()).top); }
        const b = await st(); await d.js(PEN(false)); out[deaf ? 'the pages alone' : 'the document too'] = [b.strokes - a.strokes, a.top, ...at]; await d.shot(deaf ? 'pens-deaf' : 'pens');
      }
      const [n, top, ...at] = out['the document too']; return need(n === 5 && at.every((v) => v === top), out);
    }],
    ['a tool chosen by a finger: it writes', async () => { await tool('mark'); const a = await st(); await d.draw([[W * 0.3, H * 0.4], [W * 0.7, H * 0.4, 250]], 40); await nap(500); const b = await st(); await d.shot('mark'); return need(b.strokes === a.strokes + 1 && b.top === a.top, [a, b]); }],
    ['the tools closed: a finger only moves', async () => { await d.tapOn('.pdfbar [data-p=tools]'); await nap(600); const a = await st(); await d.tap(W * 0.5, H * 0.5); await nap(400); await d.draw([[W * 0.5, H * 0.5], [W * 0.5, H * 0.7, 200]], 20); await nap(1200); const b = await st(); return need(b.strokes === a.strokes && b.top < a.top - 80, [a, b]); }],
    ['closed and opened again: all of it is in the file', async () => { const a = await st(); await nap(1200); await d.tapOn('.pdfbar [data-p=close]'); await nap(900); await d.js(`const { actions } = await import('/js/actions.js'); actions.pdf(document.createElement('b')); return 1`); await d.until(`return !!document.querySelector('.pdfpages .pg :is(img, canvas)')`, 30e3); await nap(2000); const n = await d.js(`return document.querySelector('.pdflistb b')?.textContent`); await d.shot('opened'); return [a, n, await st()]; }],
    ['a press with the tools never opened', async () => { const a = await st(); await d.tap(W * 0.5, H * 0.5); await nap(700); const b = await st(); return need(b.strokes === a.strokes, [a, b]); }],
  ];
};
