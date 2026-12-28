// The version made ready, walked through once by a real finger on Android 15: a new user's first look, words chosen by dragging, the
// footnotes, a note over the keyboard, the bars, an exported book, a cover, a فهرس of the library, the tools.
import fs from 'node:fs';
import { adb, sh, soft, nap, say, shot, step, link, js, until, press, start, webTop, calm, PKG } from './droid.mjs';
const W = 'الكلام في هذه المسألة يقع في مقامين وقد تقدم في المباحث السابقة ما ينفع المقام ثم إن الظاهر من الأخبار هو القول بالجواز مطلقا وأما الاستدلال عليه بالإجماع فغير تام'.split(' ');
const par = (k) => `${W.slice(k).concat(W.slice(0, k)).join(' ')} (1) ${W.slice(3).join(' ')}.`;
fs.writeFileSync('/tmp/book.txt', Array.from({ length: 560 }, (_, p) => `ص ${p + 1}\n${[0, 1, 2].map((k) => par((p + k * 4) % 20)).join('\n')}\n__________\n(1) انظر: فرائد الأصول، ج١، ص٣٢٥، وكفاية الأصول، ص٤٠٢، فقد ذكرا الوجهين مع ما يرد على كل منهما.\n`).join('\n'));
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
const hold = async (n, foot) => { const [x, y] = on(must(await word(n, foot), 'no such word')); sh(`input swipe ${x} ${y} ${x} ${y} 750`); await nap(1300); };
const tap = async (css) => { await press(css); await nap(900); };
/** Held, then drawn at once to another word, in `k` steps. */
const drag = async (a, b, k) => {
  const [x, y] = on(must(await word(a), 'none')), [u, v] = on(must(await word(b), 'none')), l = [`input motionevent DOWN ${x} ${y}`, 'sleep 0.6'];
  for (let i = 1; i <= k; i++) l.push(`input motionevent MOVE ${Math.round(x + (u - x) * i / k)} ${Math.round(y + (v - y) * i / k)}`);
  l.push(`input motionevent UP ${u} ${v}`); sh(l.join('; ')); await nap(1500);
};
const clear = async () => { await js('getSelection().removeAllRanges(); return 1'); await nap(700); };

await step('a new user: the welcome, five pages, nothing new', async () => {
  adb('install', '-r', '/tmp/khizana.apk'); start(); await link(); await until('return !!document.querySelector("[data-act=welgo]")', 60000); await nap(1500); shot('welcome');
  const asked = soft('dumpsys activity activities | grep -m1 topResumed'); await js(`const i = document.querySelector('[data-in="welname"]'); if (i) { i.value = 'محمد'; i.dispatchEvent(new Event('input', { bubbles: true })); } return 1`);
  await press('[data-act="welgo"]'); await until('return !!document.querySelector(".gd-page")'); await nap(900); shot('first-page');
  const head = await js('return document.querySelector(".gd-kicker").textContent'), n = await js('return document.querySelectorAll(".gd-dot").length');
  for (let i = 0; i < n; i++) { if (i === 2) shot('page-read'); await press('.gd-next'); await nap(600); }
  await nap(2500); shot('after-pages'); must(head === 'تعرّف على تطبيق خزانة' && n === 5, { head, n });
  return { head, n, before: asked.trim().slice(0, 120), after: soft('dumpsys activity activities | grep -m1 topResumed').trim().slice(0, 160) };
});
await step('a long book added', async () => {
  soft(`pm grant ${PKG} android.permission.POST_NOTIFICATIONS`); soft('input keyevent 4'); await calm(); await js('location.reload(); return 1').catch(() => 0); await nap(3000); await link(); await until('return !!document.querySelector("[data-act]")');
  const F = `/data/data/${PKG}/files`; soft('mkdir -p /data/local/tmp/kz'); adb('push', '/tmp/book.txt', '/data/local/tmp/kz/book.txt'); soft(`mkdir -p ${F}; cp /data/local/tmp/kz/book.txt ${F}/book.txt; chmod 666 ${F}/book.txt; chcon $(ls -Zd ${F} | cut -d' ' -f1) ${F}/book.txt; chown $(stat -c %U /data/data/${PKG}) ${F}/book.txt`);
  return js(`${imports} await api('add_book', { book: { title: 'كتاب التجربة', authors: ['المؤلف'], editors: [], category: 'أصول الفقه', also: [], publisher: null, year: null, edition: null, remarks: null, cover: null }, paths: ['${F}/book.txt'] }); S.books = await api('books'); const { openBook } = await import('/js/reader.js'); await openBook(S.books[0].id, 0, 1); return S.books[0].id`, 120000);
});
await nap(2500); shot('page');
for (const [a, b, k, what] of [[4, 30, 24, 'down, slow'], [4, 30, 5, 'down, quick'], [34, 8, 16, 'up']]) await step(`held and drawn at once: ${what}`, async () => { await drag(a, b, k); const t = await chosen(), s = JSON.parse(await seen()); shot(`drag-${what.replace(/\W+/g, '-')}`); must(t.split(/\s+/).length > 12, { words: t.split(/\s+/).length, t: t.slice(0, 80), s }); must(await bar() === 'first', `the bar: «${await bar()}»`); await clear(); return { words: t.split(/\s+/).length, ...s }; });
await step('highlighted, the red line, the bar in its place', async () => { await hold(6); const a = JSON.parse(await seen()); shot('held'); await tap('.selbar [data-v="hl"]'); const b = JSON.parse(await seen()); await tap('.selbar [data-c="line"]'); shot('line'); const m = await marks(); must(/"line"/.test(m), m); await clear(); return { a: a.bar, b: b.bar }; });
await step('⋯ a small list', async () => { await hold(14); await tap('.selbar button:last-of-type'); shot('more'); const s = await bar(); await clear(); soft('true'); return s; });
await step('in the footnotes', async () => { await hold(3, true); shot('foot-held'); must(await bar() === 'first', await bar()); await tap('.selbar [data-v="hl"]'); shot('foot-hl'); const m = JSON.parse(await marks()); must(m.some((x) => x[3]), m); await clear(); return m; });
await step('a note over the keyboard', async () => { await hold(20); await tap('.selbar [data-v="note"]'); await nap(1200); sh('input text "see%schapter"'); await nap(1500); shot('note'); const n = JSON.parse(await note() || '{}'); must(n.v === 'see chapter', n); const k = keys(); sh('input keyevent 4'); await nap(900); if (await note()) { sh('input keyevent 4'); await nap(900); } must(!(await note()), 'still open'); must((await marks()).includes('see chapter'), 'not kept'); return { ...n, keyboard: k }; });
await step('scrolled: no bars; a tap: the bars', async () => { const v = () => js(`const e = document.querySelector('.rbar, header.rtop, .phonebar'); return document.body.className`); sh('input swipe 540 1600 540 700 300'); await nap(900); sh('input swipe 540 900 540 1300 300'); await nap(900); shot('scrolled-up'); const a = await v(); const [x, y] = on(await word(12)); sh(`input tap ${x} ${y}`); await nap(900); shot('tapped'); return { a, b: await v() }; });
await step('560 pages as a PDF', async () => {
  const r = await js(`${imports} const { bookPdf } = await import('/js/bookout.js'); const b = S.books[0], t = performance.now(); await bookPdf(b, { notes: true, highlights: true, bookmarks: true, part: null }, '/data/data/${PKG}/files/out.pdf'); return { s: Math.round(performance.now() - t) / 1000, b: b.title }`, 400000);
  fs.writeFileSync('/tmp/out.pdf', ''); soft(`cp /data/data/${PKG}/files/out.pdf /data/local/tmp/kz/out.pdf; chmod 644 /data/local/tmp/kz/out.pdf`); adb('pull', '/data/local/tmp/kz/out.pdf', `${process.env.OUT}/out.pdf`); return { ...r, bytes: fs.statSync(`${process.env.OUT}/out.pdf`).size };
});
await step('the export window, saved by the phone', async () => { await js(`${imports} const { actions } = await import('/js/actions.js'); const el = document.createElement('button'); el.dataset.id = S.books[0].id; await actions.exportdlg(el); return 1`); await nap(900); shot('export'); await press('[data-act="doexport"]'); await nap(12000); shot('export-saving'); const w = soft('dumpsys activity activities | grep -m1 topResumed').trim(); sh('input keyevent 4'); await nap(1500); shot('export-back'); return w.slice(0, 160); });
await step('the library, a cover', async () => { await js(`${imports} S.dialog = null; return 1`); await act('klib'); await until('return document.querySelectorAll("main img, main .cover, main .cv").length > 6', 90000); await nap(5000); shot('library'); const c = await js(`const e = [...document.querySelectorAll('main .cvbtn, main .cover, main .cv, main img')].find((x) => { const r = x.getBoundingClientRect(); return r.width > 50 && r.top > 160 && r.bottom < innerHeight - 100; }); const r = e?.getBoundingClientRect(); return e && { x: (r.x + r.width / 2) * devicePixelRatio, y: (r.y + r.height / 2) * devicePixelRatio, c: e.className }`); must(c, 'no cover'); const [x, y] = on(c); sh(`input tap ${x} ${y}`); await nap(4000); shot('cover-tapped'); return js(`${imports} return JSON.stringify({ dialog: S.dialog?.kind, win: document.querySelector('.bookcard, .dialog')?.className, view: S.view })`); });
await step('منية الطالبين: its فهرس online', async () => js(`${imports} S.dialog = null; const { openBook } = await import('/js/reader.js'); const n = []; const at = await api('net_online_open', { book: '23555', part: 0 }); await openBook(at.id, 0, 0); for (const p of [0, 1, 2]) { await api('net_online_open', { book: '23555', part: p }).catch(() => 0); const d = await api('book', { id: at.id }); n.push(d.toc.filter((t) => t.part === p).length); } return n`, 240000));
await nap(1500); shot('minya');
for (const [k, code] of Object.entries({ tools: `(await import('/js/actions.js')).actions.soon(Object.assign(document.createElement('button'), { }));`, notes: `(await import('/js/actions.js')).actions.notes(document.createElement('button'));` })) await step(k, async () => { if (k === 'tools') await act('soon', { v: 'tools' }); else await js(`${code} return 1`); await nap(2500); shot(k); });
await step('opened again: where it was, and no error', async () => { sh(`am force-stop ${PKG}`); start(); await link(); await until('return !!document.querySelector("[data-act]")', 60000); await nap(3000); shot('again'); return soft(`logcat -d -b crash | tail -5`).slice(0, 400); });
await step('memory', async () => soft(`dumpsys meminfo ${PKG} | grep -E "TOTAL PSS|TOTAL:"`).trim());
process.exit(0);
