// ANN-22, ANN-24, PLAT-2: words chosen by a finger in a book, its footnotes and the two tools: held, their ends drawn over lines and over a
// page's end, the bar beside them, and what it does. Every frame meanwhile is written down: what is chosen, the bar, the finger.
import { execFileSync, spawn } from 'node:child_process';
import path from 'node:path';
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const WATCH = `const W = window.__w = { on: true, f: [], e: [], t0: performance.now() }; let was = '';
  if (!window.__wEar) { window.__wEar = 1; for (const k of ['touchstart', 'touchend', 'touchcancel', 'contextmenu', 'click', 'selectionchange']) document.addEventListener(k, (ev) => window.__w?.on && __w.e.push([Math.round(performance.now() - __w.t0), k, ev.touches ? ev.touches.length : 0]), true); }
  const see = () => { const s = getSelection(), b = document.querySelector('.selbar'), v = b && !b.classList.contains('sb-away') && getComputedStyle(b).opacity > .3, r = v && b.getBoundingClientRect();
    W.f.push([Math.round(performance.now() - W.t0), s.isCollapsed ? 0 : String(s).length, v ? b.dataset.step + ' ' + Math.round(r.left) + ',' + Math.round(r.top) : '', document.body.classList.contains('mbars') ? 1 : 0]); if (W.on) requestAnimationFrame(see); }; see(); return 1`;
/** What was seen: the longest wait between two frames, how the length of the choice went, when the bar stood, how often it was empty while the finger was down. */
const TOLD = `const W = window.__w; W.on = false; const f = W.f, e = W.e.filter((x) => x[1] !== 'selectionchange'); let gap = [0, 0], late = 0; for (let i = 1; i < f.length; i++) { const g = f[i][0] - f[i - 1][0]; if (g > gap[0]) gap = [g, f[i][0]]; if (g > 50) late++; }
  const runs = (k) => { const o = []; for (const x of f) if (!o.length || o.at(-1)[1] !== x[k]) o.push([x[0], x[k]]); return o; };
  const down = e.find((x) => x[1] === 'touchstart')?.[0], up = e.filter((x) => /touchend|touchcancel/.test(x[1])).at(-1)?.[0], len = runs(1), bar = runs(2), n = len.map((x) => x[1]); let back = 0; for (let i = 2; i < n.length; i++) if (n[i] === n[i - 2] && Math.abs(n[i] - n[i - 1]) > 1) back++;
  return { ms: f.at(-1)[0], frames: f.length, gap, late, down, up, len: len.length > 24 ? [...len.slice(0, 12), '…', ...len.slice(-10)] : len, empty: f.filter((x) => x[0] > (down ?? 0) + 700 && x[0] < (up ?? 1e9) && !x[1]).length, back, bar, under: f.filter((x) => x[2] && x[0] > down + 60 && x[0] < up - 60).length, mbars: runs(3), ev: e.map((x) => x[1] + '@' + x[0] + (x[2] ? '/' + x[2] : '')) };`;
/** The word (its letters, and where they stand) nearest a point of the screen, in \`css\`. */
export const WORD = (css, fx, fy) => `let best = null; for (const m of document.querySelectorAll(${JSON.stringify(css)})) { const box = m.getBoundingClientRect(); if (box.bottom < 0 || box.top > innerHeight) continue; const w = document.createTreeWalker(m, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { if (n.parentElement.closest('button, .fnref, sup, [data-side]')) continue; for (const x of n.data.matchAll(/[\\u0621-\\u0652]{4,}/g)) { const r = document.createRange(); r.setStart(n, x.index); r.setEnd(n, x.index + x[0].length); const b = r.getBoundingClientRect(); if (!b.width || b.top < 60 || b.bottom > innerHeight - 20) continue; const far = Math.hypot(b.x + b.width / 2 - innerWidth * ${fx}, (b.y + b.height / 2 - innerHeight * ${fy}) * 3); if (!best || far < best.far) best = { far, x: b.x + b.width / 2, y: b.y + b.height / 2, h: b.height, t: x[0] }; } } } return best;`;
const SEL = `const s = getSelection(), b = document.querySelector('.selbar'), B = b?.getBoundingClientRect(); const q = s.rangeCount && !s.isCollapsed ? [...s.getRangeAt(0).getClientRects()].filter((r) => r.width > 1 && r.height < 90) : [], f = q[0], l = q.at(-1);
  const gap = B && q.length ? Math.round(Math.max(Math.min(...q.map((r) => r.top)) - B.bottom, B.top - Math.max(...q.map((r) => r.bottom)))) : null, t = String(s).replace(/\\s+/g, ' ');
  return { n: t.length, s: t.length > 60 ? t.slice(0, 28) + ' … ' + t.slice(-28) : t, first: f && [Math.round(f.right), Math.round(f.top), Math.round(f.bottom)], last: l && [Math.round(l.left), Math.round(l.top), Math.round(l.bottom)], step: b?.dataset.step || '', keys: [...document.querySelectorAll('.selbar button')].map((x) => x.dataset.v || x.dataset.c).join(), bar: B && [B.left, B.top, B.right, B.bottom].map(Math.round), gap, out: B ? B.left < 0 || B.top < 0 || B.right > innerWidth || B.bottom > innerHeight : null, mbars: document.body.classList.contains('mbars'), size: innerWidth + 'x' + innerHeight }`;

export const sel = (d) => d.js(SEL);
export async function seen(d, move, rest = 1300) { await d.js(WATCH); await move(); await nap(rest); return d.js(TOLD); }
/** A word held till it is chosen. */
export async function hold(d, css, fx = .5, fy = .4, ms = 900) {
  await letGo(d); await nap(400);
  const p = await d.js(WORD(css, fx, fy)); if (!p) throw new Error('no word in ' + css);
  if (d.local) { // (a browser here chooses nothing for a made finger)
    const w = await seen(d, () => d.js(`const r = document.caretRangeFromPoint(${p.x}, ${p.y}), n = r.startContainer; let a = r.startOffset, b = a; while (a > 0 && /\\S/.test(n.data[a - 1])) a--; while (b < n.length && /\\S/.test(n.data[b])) b++; getSelection().setBaseAndExtent(n, a, n, b); return 1`));
    return { word: p.t, ...await sel(d), w };
  }
  const w = await seen(d, () => d.press(p.x, p.y, ms));
  return { word: p.t, ...await sel(d), w };
}
/** The choice's end (or its beginning) drawn by its handle: \`pts\` how far from where it stands, and in how long. */
export async function pull(d, which, pts, rest = 250, first = 220) {
  const a = await sel(d); if (!a.n) throw new Error('nothing chosen');
  const [x, y] = which === 'end' ? [a.last[0] - 1, a.last[2] + 6] : [a.first[0] + 1, a.first[1] - 6];
  const w = await seen(d, () => d.draw([[x, y], ...pts.map(([dx, dy, ms]) => [Math.max(6, Math.min(x + dx, 5000)), y + dy, ms])], rest, first));
  const b = await sel(d);
  return { from: a.n, to: b.n, s: b.s, step: b.step, bar: b.bar, gap: b.gap, out: b.out, mbars: b.mbars, w };
}
export const press = async (d, v) => { const p = await d.js(`const r = document.querySelector('.selbar [data-v="${v}"], .selbar [data-c="${v}"]')?.getBoundingClientRect(); return r && [r.x + r.width / 2, r.y + r.height / 2]`); if (!p) throw new Error(`no «${v}» on the bar: ${JSON.stringify(await sel(d))}`); await d.tap(...p); await nap(900); return sel(d); };
export const marks = (d) => d.js(`const { S } = await import('/js/state.js'); const { api } = await import('/js/state.js').then((m) => m.api ? m : import('/js/api.js')); const l = await api('annotations', { book: S.reader.detail.summary.id }); return l.map((m) => [m.kind, m.colour, (m.quote || '').slice(0, 30), m.note, m.foot || null, m.link ? 'linked' : ''])`);
/** A place of the page with no mark, no button and no number of a footnote under it. */
const QUIET = (fy) => `for (const y of [${fy}, ${fy} - .08, ${fy} - .16, ${fy} - .3, .2]) for (const x of [.5, .35, .65, .2, .8]) { const e = document.elementFromPoint(innerWidth * x, innerHeight * y); if (e && !e.closest('.selbar, [data-ann], .fnref, button, a, [data-act]:not(main, article), .dialog')) return [innerWidth * x, innerHeight * y]; } return [innerWidth / 2, innerHeight * .78]`;
/** Nothing chosen and no bar on the screen, by a finger on the page as a reader does it. */
export const letGo = async (d, fy = .78) => { for (let i = 0; i < 3; i++) { const s = await sel(d); if (!s.n && !s.step && !s.mbars) return; await d.tap(...await d.js(QUIET(fy))); await nap(700); } };
export async function film(d, name, move) {
  if (d.local) return move();
  const f = path.join(d.out, `${d.kind}-${name}.mp4`), p = spawn('xcrun', ['simctl', 'io', d.udid, 'recordVideo', '--codec=h264', '--force', f], { stdio: 'ignore' });
  await nap(2000); let r; try { r = await move(); } finally { p.kill('SIGINT'); await new Promise((k) => { p.on('exit', k); setTimeout(k, 60e3); }); }
  try { execFileSync('avconvert', ['--preset', 'Preset1280x720', '--source', f, '--output', f.replace('.mp4', '-small.mp4'), '--replace'], { stdio: 'ignore' }); execFileSync('rm', [f]); } catch { /* as it is */ }
  return r;
}
export const TEXT = 'article.paper [data-text]', FOOT = 'article.paper .notes';
export async function book(d, scroll = true, page = 4) {
  await d.js(`const { S } = await import('/js/state.js'), { openBook } = await import('/js/reader.js'); S.scroll = ${scroll}; await openBook(1, 0, ${page}, null, { fresh: true }); return 1`);
  await d.until(`return document.querySelectorAll('article.paper [data-text]').length > 0`, 20e3); await nap(1800);
}
export default (d) => [
  ['the app', async () => { await d.open(); await d.place(); await past(d); await book(d); await d.shot('book'); return d.js(`const { S } = await import('/js/state.js'); return [innerWidth, innerHeight, S.books?.length, document.body.className]`); }],
  ['a word held', async () => { const r = await hold(d, TEXT); await d.shot('held'); return r; }],
  ['its end drawn over five lines', async () => { const r = await film(d, 'end', () => pull(d, 'end', [[-20, 40, 350], [-60, 90, 450], [10, 150, 500]])); await d.shot('end-drawn'); return r; }],
  ['its beginning drawn up three lines', async () => { const r = await pull(d, 'start', [[20, -35, 300], [40, -95, 450]]); await d.shot('start-drawn'); return r; }],
  ['its end drawn, the finger waiting twice on the way', async () => { const r = await pull(d, 'end', [[10, 30, 300], [10, 30, 900], [-40, 60, 300], [-40, 60, 900]]); await d.shot('waited'); return r; }],
  ['drawn back up again', () => pull(d, 'end', [[0, -60, 400], [30, -120, 400]])],
  ['drawn quickly', () => pull(d, 'end', [[-60, 110, 160]], 120, 120)],
  ['the bars', async () => { const a = await sel(d); await d.tap(...await d.js('return [innerWidth / 2, innerHeight * .78]')); await nap(700); const b = await sel(d); await d.tap(...await d.js('return [innerWidth / 2, innerHeight * .78]')); await nap(700); const c = await sel(d); await d.shot('bars'); await d.tap(...await d.js('return [innerWidth / 2, innerHeight * .78]')); await nap(700); return { chosen: [a.n, a.mbars], tap: [b.n, b.step, b.mbars], again: [c.n, c.mbars], third: (await sel(d)).mbars }; }],
  ['held and drawn on without letting go', async () => { const p = await d.js(WORD(TEXT, .6, .4)); const w = await seen(d, () => d.draw([[p.x, p.y], [p.x - 60, p.y + 50, 500], [p.x - 80, p.y + 90, 400]], 200, 800)); const s = await sel(d); await d.shot('drawn-on'); return { word: p.t, ...s, w }; }],
  ['over the end of a page', async () => {
    await letGo(d); const at = await d.js(`const a = [...document.querySelectorAll('article.paper')], p = a.find((x) => x.getBoundingClientRect().bottom > innerHeight * .4) || a.at(-1), m = document.querySelector('[data-keep=main]'); const dy = p.getBoundingClientRect().bottom - innerHeight * .55; (m.scrollHeight > m.clientHeight + 4 ? m : document.scrollingElement).scrollBy(0, dy); await new Promise((f) => setTimeout(f, 900)); const t = p.querySelector('[data-text]').getBoundingClientRect(), n = p.nextElementSibling; return { end: Math.round(t.bottom), page: Math.round(p.getBoundingClientRect().bottom), h: innerHeight }`);
    const h = await d.js('return innerHeight'), r = await hold(d, TEXT, .5, Math.max(.12, (at.end - 40) / h)); await d.shot('page-end-held');
    const p = await pull(d, 'end', [[0, 60, 400], [0, at.page - r.last[2] + 70, 900], [-30, at.page - r.last[2] + 120, 500]]); await d.shot('page-end-drawn'); return { at, word: r.s, p, bar: await sel(d) }; }],
  ['highlighted over both pages', async () => { if (!(await sel(d)).step) return 'no bar'; const a = await press(d, 'hl'); await d.shot('both-marked'); return { a, marks: await marks(d) }; }],
  ['copied', async () => { await letGo(d); await book(d, true, 8); const h = await hold(d, TEXT, .5, .4); const p = await pull(d, 'end', [[-60, 40, 400]]); const s = await d.js('return String(getSelection())'), a = await press(d, 'copy'); await d.shot('copied'); let c = ''; try { c = d.sim('pbpaste', '$'); } catch (e) { c = 'pbpaste: ' + e.message.slice(0, 80); } return { chosen: s, clip: c, same: c.trim() === s.trim(), held: h.w.bar, before: p.bar, a }; }],
  ['highlighted, and another colour', async () => { await letGo(d); const h = await hold(d, TEXT, .5, .4), a = await press(d, 'hl'); await d.shot('marked'); const b = await press(d, 'line'); await d.shot('line'); return { h: h.bar, a, b, marks: await marks(d) }; }],
  ['the mark pressed', async () => { await letGo(d); const p = await d.js(`const r = [...document.querySelectorAll('article.paper [data-ann]')].flatMap((e) => [...e.getClientRects()]).find((r) => r.top > 60 && r.bottom < innerHeight - 40 && r.width > 8); return r && [r.x + r.width / 2, r.y + r.height / 2]`); await d.tap(...p); await nap(900); await d.shot('mark-pressed'); return sel(d); }],
  ['a note', async () => { await letGo(d); const h = await hold(d, TEXT, .5, .62); await press(d, 'note'); await nap(900);
    const w = `const w = document.querySelector('.dialog.nswin'), t = w?.querySelector('textarea'), r = w?.getBoundingClientRect(); return w && { on: document.activeElement === t, v: t.value, at: [r.left, r.top, r.right, r.bottom].map(Math.round), see: [innerHeight, Math.round(visualViewport.height), Math.round(visualViewport.offsetTop)], head: w.querySelector('.ns-t b')?.textContent }`;
    const a = await d.js(w); await d.shot('note'); if (!d.local || a?.on) await d.type('ينظر الباب'); await nap(1300); const b = await d.js(w); await d.shot('note-typed'); return { h: h.s, a, b, marks: await marks(d) }; }],
  ['its window closed', async () => { const c = await d.js(`return [...document.querySelectorAll('.dialog.nswin button')].map((b) => (b.dataset.act || b.className) + ':' + (b.innerText || b.getAttribute('aria-label') || ''))`); await d.tap(...await d.js('return [innerWidth / 2, 90]')); await nap(1200); const open = await d.js(`return !!document.querySelector('.dialog.nswin')`); await d.shot('note-closed'); return { c, open, marks: await marks(d), s: await sel(d) }; }],
  ['«⋯»', async () => { if (await d.js(`return !!document.querySelector('.dialog')`)) { await d.js(`document.querySelector('.dialog [data-act="closedlg"], .dialog .x, .dialog button')?.click(); return 1`); await nap(900); } await letGo(d); const h = await hold(d, TEXT, .5, .45); const a = await press(d, 'more'); await d.shot('list'); const dark = await d.js(`return [...document.querySelectorAll('.overlay, .scrim, .shade')].map((e) => e.className)`); return { h: h.bar, a, dark, words: await d.js(`return [...document.querySelectorAll('.selbar button')].map((b) => b.innerText.trim())`) }; }],
  ['the footnotes: held and drawn over three lines', async () => { await letGo(d); await d.js(`const n = [...document.querySelectorAll('article.paper .notes')].find((e) => e.getBoundingClientRect().bottom > 0); n.scrollIntoView({ block: 'center' }); return 1`); await nap(900); const h = await hold(d, FOOT, .6, .45); await d.shot('foot-held'); const p = await pull(d, 'end', [[-30, 30, 350], [-60, 62, 400]]); await d.shot('foot-drawn'); return { h, p }; }],
  ['the footnotes: highlighted', async () => { const a = await press(d, 'hl'); await d.shot('foot-marked'); return { a, marks: (await marks(d)).filter((m) => m[4]) }; }],
  ['the footnotes: a note', async () => { const h = await hold(d, FOOT, .5, .6); await press(d, 'note'); await nap(900); if (!d.local) await d.type('حاشية'); await nap(1300); await d.shot('foot-note'); await d.tap(...await d.js('return [innerWidth / 2, 90]')); await nap(1000); await d.shot('foot-note-closed'); return { h: h.s, marks: (await marks(d)).filter((m) => m[4]) }; }],
  ['page by page: held and drawn', async () => { await book(d, false, 12); const h = await hold(d, TEXT, .5, .35); const p = await pull(d, 'end', [[-20, 40, 350], [-60, 110, 500]]); await d.shot('paged'); return { h: h.s, held: h.bar, p, at: await d.js(`const { S } = await import('/js/state.js'); return S.reader.idx`) }; }],
];
