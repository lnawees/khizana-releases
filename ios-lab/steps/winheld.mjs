// A finger held on a window's ground, between its rows and on its words (khizana PLAT-2): on the ground an iPhone on its side chose every word of the window (a set of books),
// its buttons' too, and the next tap only let them go. Nothing is chosen there now, and the tap after it does its work; the words of a paragraph still can be.
import { nap } from '../tools/drive.mjs';
import { past, toHome } from './look.mjs';

const P = `const { S, home } = await import('/js/state.js'), { render } = await import('/js/app.js'); const nap = (ms) => new Promise((r) => setTimeout(r, ms));`;
const WINS = {
  set: `S.dialog = { kind: 'set', q: '', picked: new Set(['1']), info: { title: 'موسوعة للتجربة', author: 'أحد العلماء (ت ١٤٠٠ هـ)', volumes: 12, have: 0, count: 4, gaps: ['الجزء الثامن'] }, items: [1, 2, 3, 4].map((n) => ({ id: String(n), title: 'كتاب من الموسوعة رقمه ' + n, author: 'أحد العلماء', parts: n, owned: null, inset: { range: String(n) } })) };`,
  notice: `S.dialog = { kind: 'notice', text: 'هذا تنبيه للتجربة: كلمات تُقرأ في نافذة، ويمكن أن تُنسخ منها كلمة أو أكثر.' };`,
  delete: `S.dialog = { kind: 'delete', id: 0, title: 'كتاب للتجربة' };`,
};
// places of the window that hold no words of their own and are no part of a button or a row one presses, nor so near one that the system gives it the tap (it does, within some 30 px); and the middle of a word of a paragraph
const GROUND = `const d = document.querySelector('.overlay .dialog'), r = d.getBoundingClientRect(), out = [], near = (x, y) => [...d.querySelectorAll('button, label, input')].some((e) => { const q = e.getBoundingClientRect(); return x > q.left - 40 && x < q.right + 40 && y > q.top - 40 && y < q.bottom + 40; }), own = (e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.nodeValue.trim()); for (let y = Math.max(r.top, 60) + 14; y < Math.min(r.bottom, innerHeight - 30) && out.length < 40; y += 11) for (const fx of [.03, .5, .97]) { const x = r.left + r.width * fx, e = document.elementFromPoint(x, y); if (!e || !d.contains(e) || e.closest('button, label, input, summary, p, h2, .notice, .muted') || own(e)) continue; if (near(x, y)) continue; out.push({ x, y, on: e.className || e.tagName }); } const n = Math.max(1, Math.floor(out.length / 4)); return out.filter((_, i) => i % n === 0).slice(0, 4);`;
const WORD = `const p = document.querySelector('.overlay .dialog p, .overlay .dialog h2'), w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { const m = /[\\u0621-\\u0652]{4,}/.exec(n.data); if (!m) continue; const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); const b = r.getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2, w: m[0] }; } return null;`;
const SEL = 'return String(getSelection()).length';
const one = (d, kind) => [`a window: ${kind}`, async () => {
  const out = [];
  const open = () => d.js(`${P} getSelection().removeAllRanges(); ${WINS[kind]} render(); await nap(700); return 1`);
  await open();
  for (const g of await d.js(GROUND)) {
    await d.press(g.x, g.y, 900); await nap(900);
    const n = await d.js(SEL), c = await d.js(`const b = [...document.querySelectorAll('.overlay .dialog [data-act=closedialog]')].at(-1); if (!b) return null; const r = b.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }`);
    if (!c) { out.push(`${g.on}: ${n} letters, the window is gone`); await open(); continue; }
    await d.tap(c.x, c.y); await nap(700);
    const shut = await d.js(`${P} return !S.dialog`); out.push(`${String(g.on).split(' ')[0]} at ${Math.round(g.y)}: ${n} letters${shut ? ', closed by the next tap' : ', THE NEXT TAP LOST'}`);
    await open();
  }
  const w = await d.js(WORD); let words = 'no word';
  if (w) { await d.press(w.x, w.y, 900); await nap(900); words = await d.js('return String(getSelection())'); }
  await d.js(`${P} getSelection().removeAllRanges(); S.dialog = null; render(); return 1`); await nap(500);
  if (!out.length) out.push('no ground far enough from a button: 0 letters, closed'); const bad = out.filter((o) => !/: 0 letters, closed/.test(o)); if (bad.length) throw new Error(bad.join(' | '));
  return [out.join(' | '), `«${w?.w}» held: «${words}»`];
}];
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); await toHome(d); return d.js('return [innerWidth, innerHeight, document.body.className]'); }],
  ...Object.keys(WINS).map((k) => one(d, k)),
];
