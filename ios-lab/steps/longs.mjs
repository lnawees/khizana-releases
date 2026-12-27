// PERF-2, PERF-4: a library of a thousand books and as many notes in the real WebKit: each list opens at once, grows under a finger that
// throws it on and on, and holds every row once; a tick in the window that lists the books changes its own row, and what is typed there
// is read from its first. (The books are made up in the page: nothing of them is kept.)
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
export const P = `const { S, home } = await import('/js/state.js'), { render } = await import('/js/app.js'), { actions } = await import('/js/actions.js'), { sortedBooks } = await import('/js/pieces.js'); const act = (n, x = {}) => { const b = document.createElement('button'); Object.assign(b.dataset, x); return actions[n](b); };
  const nap = (ms) => new Promise((r) => setTimeout(r, ms)), rows = () => [...document.querySelectorAll('main [data-row]')], gaps = (n) => new Promise((done) => { const o = []; let t = performance.now(); const f = () => { const x = performance.now(); o.push(Math.round(x - t)); t = x; if (o.length < n) requestAnimationFrame(f); else done(o); }; requestAnimationFrame(f); });`;
const CLOTH = ['#422E20', '#1E3A8A', '#065F46', '#7F1D1D', '#374151'];
export const BOOKS = `S.dialog = null; S.menu = null; S.sort = 'added'; S.libCat = null; S.shelfPath = null; S.books = Array.from({ length: 1000 }, (_, i) => ({ id: 50000 + i, title: 'كتاب في الفقه وأصوله، الرقم ' + (1000 + i), authors: ['الشيخ مؤلف الكتاب ' + (i % 90)], category: 'الفقه', category_path: ['الفقه'], also: [], also_paths: [], added_at: 1798234017 - i, last_read_at: null, last_part: 0, last_page: 0, pages: 300, parts: 1, size: 1000000, source: 'file', source_id: null, scanned: false, pdf_own: false, pdf_size: 0, card: null, cover: { cloth: ${JSON.stringify(CLOTH)}[i % 5], foil: '#D4AF5A', orn: 'vine' } }));`;
export const NOTES = `const note = (i) => ({ id: 7000 + i, part: 0, page: i, label: String(i + 1), kind: ['highlight', 'note', 'bookmark'][i % 3], colour: 'yellow', quote: 'والكلام يقع في جهات ثلاث نذكرها على الترتيب، الموضع ' + (1000 + i), note: i % 3 === 1 ? 'ملاحظة القارئ على هذا الموضع' : null, created: 1798234017 - i * 600 });
  S.notes = { folder: 'all', open: null, list: null, my: { notes: [], folders: [], gone: [], gone_marks: [] } /* (ANN-15's page) */, data: { books: Array.from({ length: 10 }, (_, k) => ({ book: 50000 + k, title: 'كتاب الملاحظات ' + (k + 1), parts: 1, cover: null, items: Array.from({ length: 100 }, (_, i) => note(i * 10 + k)) })), waiting: [] }, filter: 'all', q: '', colour: '', order: 'new', saved: null, max: 0 }; S.view = 'notes'; render(); scrollTo(0, 0);`;
const WATCH = `const W = window.__w = { on: true, left: [], f: [] }; let t = performance.now(); const step = () => { if (!W.on) return; const n = performance.now(); W.f.push(Math.round(n - t)); t = n; if (document.querySelector('main [data-more]')) W.left.push(Math.round(document.documentElement.scrollHeight - scrollY - innerHeight)); requestAnimationFrame(step); }; requestAnimationFrame(step); return [innerWidth, innerHeight];`;
const SEEN = `const W = window.__w; W.on = false; const l = rows(), names = l.map((e) => e.dataset.row); return { went: Math.round(scrollY), rows: l.length, left: W.left.length ? Math.min(...W.left) : 'all there', twice: names.length - new Set(names).size, empty: document.querySelectorAll('main [data-row]:empty, main article[data-own]:empty').length, frames: W.f.length, over34: W.f.filter((x) => x > 34).length, longest: Math.max(...W.f) };`;
const thrown = async (d, n) => { const [w, h] = await d.js(WATCH); for (let i = 0; i < n; i++) await d.draw([[w / 2, h * 0.8], [w / 2 + 4, h * 0.22, 60]]); await nap(1500); return d.js(P + SEEN); };
const opened = (code) => `${P} ${BOOKS} const t = performance.now(); { ${code} } const j = Math.round(performance.now() - t), g = await gaps(8); await nap(700); return 'opens ' + j + ' | ' + g.join(' ') + ', ' + rows().length + ' rows';`;
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); return d.js('return [innerWidth, innerHeight, document.body.className]'); }],
  ...[['covers', '«كتبي» as covers'], ['list', '«كتبي» as a list']].flatMap(([v, n]) => [
    [n, () => d.js(opened(`S.libView = '${v}'; act('mybooks');`))],
    [`${n}, thrown on and on`, async () => { const r = await thrown(d, 9); d.shot(`longs-${v}`); if (r.left < 1 || r.twice || r.empty || r.rows < 100) throw new Error(JSON.stringify(r)); return r; }],
    [`${n}: the menu of a book down there`, () => d.js(`${P} for (let k = scrollY, i = 0; i < 40; i++) { await nap(150); if (scrollY === k) break; k = scrollY; } const y = scrollY, e = rows().find((x) => { const r = x.getBoundingClientRect(); return r.top > 120 && r.bottom < innerHeight; }), t = performance.now(); S.menu = 'book-' + e.dataset.row; render(); const j = Math.round(performance.now() - t), g = await gaps(8); await nap(500); const same = e.isConnected; S.menu = null; render(); await nap(600); return { opens: j + ' | ' + g.join(' '), same, moved: scrollY - y };`)],
  ]),
  ['«ملاحظاتي», a thousand notes', () => d.js(opened(NOTES))],
  ['«ملاحظاتي», thrown on and on', async () => { const r = await thrown(d, 9); d.shot('longs-notes'); if (r.left < 1 || r.twice || r.empty || r.rows < 90) throw new Error(JSON.stringify(r)); return r; }],
  ['«أضف كتباً» of a shelf', () => d.js(`${opened(`act('mybooks'); S.shelves = { shelves: [{ id: 1, name: 'رف التجربة', books: [50001] }], pins: [] }; S.dialog = { kind: 'shelfbooks', id: 1, q: '', sel: new Set([50001]) }; render();`).replace("rows().length + ' rows'", "document.querySelectorAll('.shbooks [data-id]').length + ' rows'")}`)],
  ['its list thrown', async () => {
    const b = await d.js(`const r = document.querySelector('.shbooks').getBoundingClientRect(); return [r.x + r.width / 2, r.top, r.height];`);
    for (let i = 0; i < 7; i++) await d.draw([[b[0], b[1] + b[2] * 0.9], [b[0] + 3, b[1] + b[2] * 0.1, 60]]);
    await nap(1500); d.shot('longs-window');
    return d.js(`const b = document.querySelector('.shbooks'); return { rows: b.querySelectorAll('[data-id]').length, at: Math.round(b.scrollTop), of: b.scrollHeight, open: !!document.querySelector('.dialog') };`); }],
  ['a tick there', async () => {
    const p = await d.js(`const list = document.querySelector('.shbooks'); for (let k = list.scrollTop, i = 0; i < 40; i++) { await new Promise((r) => setTimeout(r, 150)); if (list.scrollTop === k) break; k = list.scrollTop; } const b = list.getBoundingClientRect(), e = [...document.querySelectorAll('.shbooks [data-id]')].find((x) => { const r = x.getBoundingClientRect(); return r.top > b.top + b.height / 3; }), r = e.getBoundingClientRect(); window.__e = e; window.__y = r.top; return [r.x + r.width / 2, r.y + r.height / 2, e.dataset.id];`);
    await d.tap(p[0], p[1]); await nap(700);
    const r = await d.js(`const { S } = await import('/js/state.js'); return { ticked: S.dialog.sel.has(${p[2]}) && window.__e.getAttribute('aria-checked') === 'true', same: window.__e.isConnected, moved: Math.round(window.__e.getBoundingClientRect().top - window.__y) };`);
    if (!r.ticked || !r.same || r.moved) throw new Error(JSON.stringify(r)); return r; }],
  ['a word typed there', async () => {
    await d.tapOn('[data-in=shelfq]'); await nap(1200); await d.type('1777'); await nap(1600); d.shot('longs-typed');
    const r = await d.js(`const b = document.querySelector('.shbooks'); return { rows: b.querySelectorAll('[data-id]').length, first: b.querySelector('.t')?.textContent, at: b.scrollTop, focus: document.activeElement?.dataset.in, q: document.activeElement?.value };`);
    if (r.rows !== 1 || !/1777/.test(r.first) || r.focus !== 'shelfq') throw new Error(JSON.stringify(r)); return r; }],
  ['closed', () => d.js(`${P} document.activeElement?.blur(); S.dialog = null; render(); home({ ask: false }); await nap(500); return !document.querySelector('.dialog');`)],
];
