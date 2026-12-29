// 1.1.2 tried by a real finger on Android 15: words highlighted already, chosen again: another colour, the bin, «تراجع»; ones an older program hid.
import fs from 'node:fs';
import { adb, sh, soft, nap, say, shot, step, link, js, until, press, start, webTop, calm, PKG } from './droid.mjs';
const W = 'الكلام في هذه المسألة يقع في مقامين وقد تقدم في المباحث السابقة ما ينفع المقام ثم إن الظاهر من الأخبار هو القول بالجواز مطلقا وأما الاستدلال عليه بالإجماع فغير تام'.split(' ');
const par = (k) => `${W.slice(k).concat(W.slice(0, k)).join(' ')} (1) ${W.slice(3).join(' ')}.`;
fs.writeFileSync('/tmp/book.txt', Array.from({ length: 40 }, (_, p) => `ص ${p + 1}\n${[0, 1, 2].map((k) => par((p + k * 4) % 20)).join('\n')}\n__________\n(1) انظر: فرائد الأصول، ج١، ص٣٢٥، وكفاية الأصول، ص٤٠٢، فقد ذكرا الوجهين مع ما يرد على كل منهما.\n`).join('\n'));
const imports = `const { S } = await import('/js/state.js'); const { api } = await import('/js/api.js');`;
const act = (name, data = {}) => js(`const { actions } = await import('/js/actions.js'); const el = document.createElement('button'); Object.assign(el.dataset, ${JSON.stringify(data)}); await actions[${JSON.stringify(name)}](el); return 1`);
const must = (ok, v) => { if (!ok) throw new Error(typeof v === 'string' ? v : JSON.stringify(v)); return v; };
const keys = () => /mInputShown=true/.test(soft('dumpsys input_method | grep mInputShown'));
const bar = () => js(`return document.querySelector('.selbar')?.dataset.step || ''`);
const chosen = () => js(`return getSelection().toString()`);
const seen = () => js(`const b = document.querySelector('.selbar')?.getBoundingClientRect(), s = getSelection(), l = s.rangeCount ? [...s.getRangeAt(0).getClientRects()].filter((r) => r.width > 1) : []; return JSON.stringify({ bar: b && [b.left, b.top, b.right, b.bottom].map(Math.round), words: l.length && [Math.round(Math.min(...l.map((r) => r.top))), Math.round(Math.max(...l.map((r) => r.bottom)))], screen: [innerWidth, innerHeight], reader: !document.body.classList.contains('barsoff') && document.body.className })`);
const marks = () => js(`${imports} return JSON.stringify((await api('annotations', { book: S.reader.detail.summary.id })).map((m) => [m.kind, m.colour, m.note, m.foot || 0, m.quote]))`);
const note = () => js(`const d = document.querySelector('.dialog.nswin'), t = d?.querySelector('textarea'), r = d?.getBoundingClientRect(); return d ? JSON.stringify({ v: t.value, on: document.activeElement === t, clear: Math.round((window.visualViewport?.height || innerHeight) - r.bottom) }) : ''`);
/** Where words stand on the glass: the n-th of the text (or of the footnotes) in sight. */
const word = (n, foot) => js(`const l = [...document.querySelectorAll('article.paper ${'${foot}'}')]; const all = []; for (const e of l) { const w = document.createTreeWalker(e, 4); for (let t = w.nextNode(); t; t = w.nextNode()) for (const m of t.data.matchAll(/[\\u0621-\\u064A]{4,}/g)) { const r = document.createRange(); r.setStart(t, m.index); r.setEnd(t, m.index + m[0].length); const b = r.getBoundingClientRect(); if (b.width && b.top > 130 && b.bottom < innerHeight - 90) all.push({ w: m[0], x: (b.x + b.width / 2) * devicePixelRatio, y: (b.y + b.height / 2) * devicePixelRatio }); } } return all[Math.min(${n}, all.length - 1)] || null`.replace('${foot}', foot ? '.notes' : '[data-text]'));
const on = (p) => [Math.round(p.x), Math.round(p.y + webTop())];
const there = (p) => { if (!p) throw new Error('no such word'); return p; };
const hold = async (n, foot) => { const [x, y] = on(there(await word(n, foot))); sh(`input swipe ${x} ${y} ${x} ${y} 750`); await nap(1300); };
const tap = async (css) => { await press(css); await nap(900); };
/** Held, then drawn at once to another word, in `k` steps. */
const drag = async (a, b, k) => {
  const [x, y] = on(there(await word(a))), [u, v] = on(there(await word(b))), l = [`input motionevent DOWN ${x} ${y}`, 'sleep 0.6'];
  for (let i = 1; i <= k; i++) l.push(`input motionevent MOVE ${Math.round(x + (u - x) * i / k)} ${Math.round(y + (v - y) * i / k)}`);
  l.push(`input motionevent UP ${u} ${v}`); sh(l.join('; ')); await nap(1500);
};
const clear = async () => { await js('getSelection().removeAllRanges(); return 1'); await nap(700); };


await step('the program', async () => { adb('install', '-r', '/tmp/khizana.apk'); start(); await link(); await until('return !!document.querySelector("[data-act=welgo]")', 60000); await nap(5000); await calm(); });
await step('a long book added', async () => {
  soft(`pm grant ${PKG} android.permission.POST_NOTIFICATIONS`); await calm(); await nap(1500); sh(`am force-stop ${PKG}`); await nap(1500); start(); await link(); await until('return !!document.querySelector("[data-act]")', 60000); await nap(2000);
  const F = `/data/data/${PKG}/files`; soft('mkdir -p /data/local/tmp/kz'); adb('push', '/tmp/book.txt', '/data/local/tmp/kz/book.txt'); soft(`mkdir -p ${F}; cp /data/local/tmp/kz/book.txt ${F}/book.txt; chmod 666 ${F}/book.txt; chcon $(ls -Zd ${F} | cut -d' ' -f1) ${F}/book.txt; chown $(stat -c %U /data/data/${PKG}) ${F}/book.txt`);
  return js(`${imports} await api('add_book', { book: { title: 'كتاب التجربة', authors: ['المؤلف'], editors: [], category: 'أصول الفقه', also: [], publisher: null, year: null, edition: null, remarks: null, cover: null }, paths: ['${F}/book.txt'] }); S.books = await api('books'); const { openBook } = await import('/js/reader.js'); await openBook(S.books[0].id, 0, 1); return S.books[0].id`, 120000);
});

await nap(2500); shot('page');
const kept = async () => JSON.parse(await marks()), look = () => js(`return [...new Set([...document.querySelectorAll('article.paper [data-ann]')].map((e) => (e.classList.contains('ann-line') ? 'line' : (e.style.background.match(/--hl-(\\w+)/) || [])[1])))].join()`);
/** A finger on the marked words, near their middle: held (chosen again) or a tap. */
const onMark = async (ms) => { const p = there(await js(`const r = [...document.querySelectorAll('article.paper [data-ann]')].flatMap((e) => [...e.getClientRects()]).filter((r) => r.width > 24)[0]; return r && { x: (r.x + r.width / 2) * devicePixelRatio, y: (r.y + r.height / 2) * devicePixelRatio }`)), [x, y] = on(p); sh(ms ? `input swipe ${x} ${y} ${x} ${y} ${ms}` : `input tap ${x} ${y}`); await nap(1300); };
await step('highlighted', async () => { await drag(4, 14, 14); await tap('.selbar [data-v="hl"]'); await nap(600); shot('highlighted'); const m = await kept(); must(m.length === 1, m); await clear(); return [m[0][1], await look()]; });
const words = (await kept())[0]?.[4];
await step('a word of it held, highlighted again, blue, pink', async () => { await onMark(750); must(await bar() === 'first', await bar()); await tap('.selbar [data-v="hl"]'); await tap('.selbar [data-c="blue"]'); shot('again-blue'); const a = await look(); await tap('.selbar [data-c="pink"]'); shot('again-pink'); const b = await look(), m = await kept(); must(a === 'blue' && b === 'pink' && m.length === 1 && m[0][4] === words, { a, b, m }); return { a, b }; });
await step('the bin, then «تراجع»', async () => { await tap('.selbar [data-v="unmark"]'); shot('bin'); must(await look() === '' && !(await kept()).length, await marks()); await tap('.toast [data-act="undo"]'); await nap(700); must(await look() === 'pink' && (await kept()).length === 1, await marks()); });
await step('a tap on it, green, the bin', async () => { await onMark(0); must(await bar() === 'mark', await bar()); await tap('.selbar [data-c="green"]'); must(await look() === 'green', await look()); await tap('.selbar [data-v="unmark"]'); must(await look() === '', await look()); });
await step('three an older program hid under one another', async () => {
  await js(`${imports} const id = S.reader.detail.summary.id; for (const colour of ['green', 'purple', 'blue']) await api('add_annotation', { book: id, part: 0, page: S.reader.idx, kind: 'highlight', colour, start: 20, end: 90 }); const { refreshMarks } = await import('/js/reader.js'); await refreshMarks(); return 1`); await nap(1200); shot('three');
  const a = await look(); await onMark(0); await tap('.selbar [data-c="pink"]'); const b = await look(); await tap('.selbar [data-v="unmark"]'); shot('three-bin'); const c = await look(); must(a === 'blue' && b === 'pink' && c === '' && !(await kept()).length, { a, b, c, m: await marks() }); return { a, b };
});
await step('opened again, and no error', async () => { sh(`am force-stop ${PKG}`); start(); await link(); await until('return !!document.querySelector("[data-act]")', 60000); await nap(3000); shot('again'); return soft('logcat -d -b crash | tail -5').slice(0, 400); });
process.exit(0);
