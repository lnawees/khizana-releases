// ANN-3 (1.1.2): words highlighted already, chosen again by a finger: another colour, the bin, «تراجع»; ones an older program hid under another.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
import { TEXT, FOOT, book, hold, letGo, marks, press, pull, sel } from './sel.mjs';
const MARK = (root) => `[...document.querySelectorAll(${JSON.stringify(root)})].flatMap((x) => [...x.querySelectorAll('[data-ann], .ann-hl, .ann-line, .shr-hl')])`;
const look = (d, root = 'article.paper') => d.js(`return [...new Set(${MARK(root)}.map((e) => (e.classList.contains('ann-line') ? 'line' : (e.style.background.match(/--hl-(\\w+)/) || [])[1] || '?')))].join()`);
const words = (d, root = 'article.paper') => d.js(`return ${MARK(root)}.map((e) => e.textContent).join('')`);
const onMark = async (d, ms, root = 'article.paper') => { await letGo(d, .85); await nap(500); const p = await d.js(`const r = ${MARK(root)}.flatMap((e) => [...e.getClientRects()]).filter((r) => r.width > 24 && r.top > 70 && r.bottom < innerHeight - 40)[0]; return r && [r.x + r.width / 2, r.y + r.height / 2]`); if (!p) throw new Error('no mark in sight'); if (d.local && ms) await d.js(`const r = document.caretRangeFromPoint(${p[0]}, ${p[1]}), n = r.startContainer; let a = r.startOffset, b = a; while (a > 0 && /\\S/.test(n.data[a - 1])) a--; while (b < n.length && /\\S/.test(n.data[b])) b++; getSelection().setBaseAndExtent(n, a, n, b); return 1`); else await d.press(p[0], p[1], ms || 60);
  await nap(1300); return sel(d); };
const must = (ok, v) => { if (!ok) throw new Error(JSON.stringify(v)); return v; };
const undo = async (d) => { await d.tapOn('.toast [data-act="undo"]'); await nap(1000); };
const act = (d, a, v) => d.js(`const { actions } = await import('/js/actions.js'); actions[${JSON.stringify(a)}]({ dataset: ${JSON.stringify(v ? { v } : {})} }); return 1`);
const wipe = (d) => d.js(`const { S } = await import('/js/state.js'), { api } = await import('/js/api.js'), { refreshMarks } = await import('/js/reader.js'); for (const m of await api('annotations', { book: S.reader.detail.summary.id })) await api('delete_annotation', { id: m.id }).catch(() => 0); await refreshMarks(); return (await api('annotations', { book: S.reader.detail.summary.id })).length`);
let was = '';
const again = (d, name, css, root) => async () => {
  await hold(d, css, .5, .42); await pull(d, 'end', [[-20, 30, 350]]).catch(() => 0); await press(d, 'hl'); const w = await words(d, root), first = await look(d, root);
  const s = await onMark(d, 900, root); must(s.step === 'first', { held: s, first }); await press(d, 'hl'); await press(d, 'blue'); const a = await look(d, root); await d.shot(`hl2-${name}-blue`);
  await press(d, 'pink'); const b = await look(d, root), w2 = await words(d, root); was = w2;
  must(a === 'blue' && b === 'pink' && w2.includes(w.trim().slice(0, 12)), { first, a, b, w, w2 }); return { first, chosen: s.s, a, b, same: w === w2 };
};
const bin = (d, name, root) => async () => { await press(d, 'unmark'); const a = await look(d, root); await d.shot(`hl2-${name}-bin`); must(a === '', { left: a }); return 'bare'; };
export default (d) => [
  ['the app', async () => { await d.open(); await d.place(); await past(d); for (let i = 0; i < 4 && await d.js(`return !!document.querySelector('[data-act=welgo]')`); i++) { await d.js(`document.activeElement?.blur(); document.querySelector('[data-act=welgo]').click(); return 1`); await nap(2500); await past(d); } await book(d, true, 4); console.log('     asked over the book: ' + await d.allow(15e3)); await nap(800); if (await d.js(`return !!document.querySelector('[data-act=welgo], .dialog')`)) throw new Error('a window stands over the book'); return d.js(`const { S } = await import('/js/state.js'); return [S.version, await (await import('/js/api.js')).api('app_info').then((x) => x.version).catch(() => ''), innerWidth, innerHeight]`); }],
  ['the marks of before are off', () => wipe(d)],
  ['a book: highlighted, its words held and highlighted again, blue, pink', again(d, 'book', TEXT)],
  ['one highlight in the library', async () => { const m = await marks(d); must(m.length === 1 && m[0][1] === 'pink', m); return m; }],
  ['the bin', bin(d, 'book')],
  ['«تراجع»', async () => { await undo(d); const a = await look(d), w = await words(d); await d.shot('hl2-undo'); must(a === 'pink' && w === was, { a, w, was }); return a; }],
  ['a tap on it, green, the bin', async () => { const s = await onMark(d, 0); must(s.step === 'mark', s); await press(d, 'green'); const a = await look(d); must(a === 'green', a); await press(d, 'unmark'); must(await look(d) === '', await look(d)); return a; }],
  ['three an older program hid under one another', async () => {
    await letGo(d); await d.js(`const { S } = await import('/js/state.js'), { api } = await import('/js/api.js'), { refreshMarks } = await import('/js/reader.js'); const page = S.reader.idx; for (const colour of ['green', 'purple', 'blue']) await api('add_annotation', { book: S.reader.detail.summary.id, part: 0, page, kind: 'highlight', colour, start: 20, end: 90 }); await refreshMarks(); await new Promise((f) => setTimeout(f, 900)); const e = document.querySelector('article.paper [data-ann]'); e?.scrollIntoView({ block: 'center' }); return !!e`); await nap(1000);
    const a = await look(d); await onMark(d, 0); await press(d, 'pink'); const b = await look(d); await d.shot('hl2-three'); await press(d, 'unmark'); const c = await look(d), m = await marks(d); must(a === 'blue' && b === 'pink' && c === '' && !m.length, { a, b, c, m }); return { a, b }; }],
  ['the footnotes: again, blue, pink', async () => { await letGo(d); await d.js(`const n = [...document.querySelectorAll('article.paper .notes')].find((e) => e.getBoundingClientRect().bottom > 0); n.scrollIntoView({ block: 'center' }); return 1`); await nap(900);
    await hold(d, FOOT, .5, .5); await press(d, 'hl'); await onMark(d, 900); await press(d, 'hl'); await press(d, 'blue'); const a = await look(d); await press(d, 'pink'); const b = await look(d), m = await marks(d); await d.shot('hl2-foot'); must(a === 'blue' && b === 'pink' && m.length === 1 && m[0][4], { a, b, m }); await press(d, 'unmark'); must(await look(d) === '', await look(d)); return { a, b }; }],
  ['«شرح المتون»', async () => { await d.open(); await d.place(); await past(d); await act(d, 'shuruh', '194'); await nap(2500); if (await d.js(`return (await import('/js/state.js')).S.shr?.mode !== 'start'`)) { await act(d, 'shrpickgo').catch(() => {}); await nap(2500); } await act(d, 'shrtoc', '9'); await d.until(`return !!document.querySelector('.shr-t')?.innerText.trim()`, 40e3); await nap(2500); await d.shot('hl2-sharh'); return 1; }],
  ['«شرح المتون»: again, blue, pink', again(d, 'sharh', '.shr-t', 'main')],
  ['«شرح المتون»: the bin', bin(d, 'sharh', 'main')],
  ['«الأدعية»', async () => { await d.js(`(await import('/js/adiya.js')).openAdiyaText('m126.4'); return 1`); await d.until(`return document.querySelectorAll('.adprint [data-o]').length > 3`, 40e3); await nap(2500); return 1; }],
  ['«الأدعية»: again, blue, pink', again(d, 'dua', '.adprint', '.adprint')],
  ['«الأدعية»: the bin', bin(d, 'dua', '.adprint')],
  ['opened again', async () => { await d.open(); await nap(5000); await d.shot('hl2-again'); return d.js('return document.body.className'); }],
];
