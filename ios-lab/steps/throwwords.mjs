// RDR-11, PLAT-17: a book thrown by a thumb and followed by its WORDS, not by its scroll place: that one jumps by thousands of px as the pages
// come to rest (the room over them is made anew), and the words must not move by one. Also the longest pauses, and what the words did in them.
import { nap } from '../tools/drive.mjs';
import { flowing, toBook } from './reader.mjs';

const MAIN = '[data-keep=main]';
const LOG = `const m = document.querySelector('${MAIN}'), F = window.__tw = { on: true, f: [], t0: performance.now() }; let a = null, y = 0, top = m.scrollTop, t = F.t0;
  const step = () => { const now = performance.now(), r = a?.isConnected ? a.getBoundingClientRect().top : null; F.f.push([Math.round(now - F.t0), Math.round(now - t), r == null ? null : Math.round((y - r) * 10) / 10, Math.round((m.scrollTop - top) * 10) / 10]); t = now; top = m.scrollTop;
    const b = m.getBoundingClientRect(), e = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2)?.closest?.('article[data-pidx]'); if (e) a = e; y = a ? a.getBoundingClientRect().top : 0; if (F.on) requestAnimationFrame(step); };
  requestAnimationFrame(step); return [m.scrollTop, m.className]`;
const END = `const F = window.__tw; F.on = false; const g = F.f.findIndex((x) => x[2]), f = F.f.slice(Math.max(1, g + 1)), out = { frames: f.length, settles: [], back: [], lost: f.filter((x) => x[2] == null).length, pauses: [], far: Math.round(f.reduce((s, x) => s + (x[2] || 0), 0)) }; let dir = 0, still = 0;
  f.forEach((x, i) => { const [at, ms, w, s] = x; if (w != null && Math.abs(w - s) > 1) out.settles.push([at, w, s]); if (ms > 34) out.pauses.push([at, ms, w]);
    if (w != null && Math.abs(w) > 0.6) { const d = Math.sign(w); if (dir && d !== dir && still < 12) out.back.push([at, w, s]); const alone = f.slice(i + 1, i + 13); if (still >= 12 && alone.length === 12 && alone.every((q) => Math.abs(q[2] || 0) <= 0.1)) out.back.push(['a hop at rest', at, w, s]); dir = d; still = 0; } else still++; });
  out.settles = out.settles.slice(0, 8); out.back = out.back.slice(0, 8); out.worst = Math.max(0, ...f.map((x) => x[1])); out.many = out.pauses.length; out.pauses = out.pauses.sort((p, q) => q[1] - p[1]).slice(0, 6); return out;`;
export default (d) => {
  const flicks = async (n, up) => { const [x, h] = await d.js(`const r = document.querySelector('${MAIN}').getBoundingClientRect(); return [r.left + r.width / 2, innerHeight]`); await d.js(LOG);
    // (all in one go: before every touch asked for alone the test's finger reads the whole page as VoiceOver would, 0.2 to 1.5 s in a long book, and nothing is drawn meanwhile)
    const y0 = h * (up ? 0.3 : 0.78), y1 = h * (up ? 0.78 : 0.28), go = []; for (let i = 0; i < n; i++) go.push(d.at(x, y0, i ? 420 : 0), { type: 'pointerDown', button: 0 }, d.at(x + 4, y1, 90), { type: 'pointerUp', button: 0 }); await d.fingers(go); await nap(3000); const r = await d.js(END); if (r.back.length || r.settles.some((s) => Math.abs(s[1]) > 0.4)) throw new Error(JSON.stringify(r)); return r; };
  const at = (p) => d.js(`const R = await import('/js/reader.js'), { S } = await import('/js/state.js'); await R.gotoPage(S.reader.part, ${p}, true); await new Promise((f) => setTimeout(f, 1800)); return [S.reader.idx, S.reader.flow?.over, S.reader.flow?.tall]`);
  const book = (n) => [`book ${n}`, async () => { await toBook(d); if (n) { await d.js(`const { S } = await import('/js/state.js'), R = await import('/js/reader.js'); const l = S.books.filter((b) => !b.pdf_only && b.pages > 150); const b = l[${n} % l.length]; await R.openBook(b.id, 0, 5, null, { fresh: true }); return 1`); await nap(1500); } await flowing(d); return d.js(`const { S } = await import('/js/state.js'); return [S.reader.detail.summary.title, S.reader.detail.parts[S.reader.part].pages, document.querySelector('${MAIN} article.paper')?.className]`); }];
  const from = (p) => [[`thrown down from page ${p}`, async () => { const o = await at(p), r = await flicks(6); return [o, r]; }], [`and up`, async () => flicks(4, true)]];
  return [book(0), ...from(20), ...from(70), book(1), ...from(20), ...from(110), book(2), ...from(14), ...from(60)];
};
