// Words chosen in a book by a real finger: the bar and its steps, a note's window over the real keyboard, its sign.
import fs from 'node:fs';
import { adb, sh, soft, nap, say, shot, step, link, js, until, press, start, webTop, calm, PKG } from './droid.mjs';
const W = 'الكلام في هذه المسألة يقع في مقامين وقد تقدم في المباحث السابقة ما ينفع المقام ثم إن الظاهر من الأخبار هو القول بالجواز مطلقا وأما الاستدلال عليه بالإجماع فغير تام'.split(' ');
const page = (p) => `ص ${p}\n${[0, 1, 2].map((k) => `${W.slice(k * 4).concat(W.slice(0, k * 4)).join(' ')}.`).join('\n')}\n`;
fs.writeFileSync('/tmp/book.txt', [1, 2, 3, 4].map(page).join('\n'));
const imports = `const { S } = await import('/js/state.js'); const { api } = await import('/js/api.js');`;
/** Where the n-th plain word in sight stands, on the glass. */
const word = async (n) => { const p = await js(`const l = [...document.querySelectorAll('article.paper [data-text] [data-o]')].map((e) => e.firstChild).filter((t) => t?.nodeType === 3 && !t.parentElement.closest('[data-ann]')); const all = []; for (const t of l) for (const m of t.data.matchAll(/[\\u0621-\\u064A]{4,}/g)) { const r = document.createRange(); r.setStart(t, m.index); r.setEnd(t, m.index + m[0].length); const b = r.getBoundingClientRect(); if (b.top > 90 && b.bottom < innerHeight - 140) all.push({ x: (b.x + b.width / 2) * devicePixelRatio, y: (b.y + b.height / 2) * devicePixelRatio, w: m[0] }); } return all[${n}];`); return { ...p, y: p.y + webTop() }; };
const hold = async (n) => { const p = await word(n), x = Math.round(p.x), y = Math.round(p.y); sh(`input swipe ${x} ${y} ${x} ${y} 750`); await nap(1100); return p.w; };
const bar = () => js(`return document.querySelector('.selbar')?.dataset.step || ''`);
const marks = () => js(`${imports} return JSON.stringify((await api('annotations', { book: S.reader.detail.summary.id })).map((m) => [m.kind, m.colour, m.note, m.quote]))`);
const note = () => js(`const d = document.querySelector('.dialog.nswin'), t = d?.querySelector('textarea'), r = d?.getBoundingClientRect(); return d ? JSON.stringify({ v: t.value, on: document.activeElement === t, clear: Math.round((window.visualViewport?.height || innerHeight) - r.bottom), head: d.querySelector('.ns-t').innerText }) : ''`);
const tap = async (css) => { await press(css); await nap(900); };
const must = (ok, v) => { if (!ok) throw new Error(typeof v === 'string' ? v : JSON.stringify(v)); return v; };
const keys = () => /mInputShown=true/.test(soft('dumpsys input_method | grep mInputShown'));

await step('opens', async () => {
  adb('install', '-r', '/tmp/khizana.apk'); soft(`pm grant ${PKG} android.permission.POST_NOTIFICATIONS`); start(); await link(); await until('return !!document.querySelector("#app")?.children.length'); await calm(); await js('location.reload(); return 1').catch(() => 0); await nap(3000); await link(); await until('return !!document.querySelector("[data-act]")');
  soft('mkdir -p /data/local/tmp/kz'); adb('push', '/tmp/book.txt', '/data/local/tmp/kz/book.txt'); soft(`mkdir -p /data/data/${PKG}/files; cp /data/local/tmp/kz/book.txt /data/data/${PKG}/files/book.txt; chmod 666 /data/data/${PKG}/files/book.txt; chcon $(ls -Zd /data/data/${PKG}/files | cut -d' ' -f1) /data/data/${PKG}/files/book.txt; chown $(stat -c %U /data/data/${PKG}) /data/data/${PKG}/files/book.txt`);
  return js(`${imports} const id = await api('add_book', { book: { title: 'كتاب التجربة', authors: ['المؤلف'], editors: [], category: 'أصول الفقه', also: [], publisher: null, year: null, edition: null, remarks: null, cover: null }, paths: ['/data/data/${PKG}/files/book.txt'] }); S.books = await api('books'); const { openBook } = await import('/js/reader.js'); await openBook(S.books[0].id, 0, 0); return JSON.stringify(id)`);
});
await nap(2500); shot('page');
await step('a word held: the bar', async () => { const w = await hold(1); shot('held'); return must(await bar() === 'first', `${w}: «${await bar()}»`); });
await step('highlighted at one press', async () => { await press('.selbar [data-v="hl"]'); shot('highlighted-at-once'); await nap(900); shot('highlighted'); must(await bar() === 'mark', await bar()); return marks(); });
await step('the red line', async () => { await tap('.selbar [data-c="line"]'); shot('line'); const m = await marks(); must(/"line"/.test(m), m); must(await bar() === 'mark', 'the bar went'); });
await step('copied, then with the source', async () => { await hold(6); await tap('.selbar [data-v="copy"]'); shot('copied'); must(await bar() === 'copied', await bar()); await tap('.selbar [data-v="ref"]'); shot('copied-ref'); });
await step('the search asks where', async () => { await hold(6); await tap('.selbar [data-v="find"]'); shot('find'); must(await bar() === 'find', await bar()); sh('input keyevent 4'); await nap(600); must(!(await bar()), 'the back button leaves the bar'); });
await step('a note: the window and the keyboard', async () => { await hold(9); await tap('.selbar [data-v="note"]'); await nap(1200); shot('note'); const n = JSON.parse(await note() || '{}'); must(n.on, n); return { ...n, keyboard: keys() }; });
await step('written', async () => { sh('input text "see%schapter%stwo"'); await nap(1500); shot('note-written'); const n = JSON.parse(await note()); must(n.v === 'see chapter two', n); const m = await marks(); must(m.includes('see chapter two'), m); return n; });
await step('back closes the keyboard, then the window', async () => { sh('input keyevent 4'); await nap(900); const one = await note(); if (one) { sh('input keyevent 4'); await nap(900); } shot('note-closed'); must(!(await note()), 'still open'); return { presses: one ? 2 : 1 }; });
await step('its sign opens it', async () => {
  const p = await js(`const e = document.querySelector('article.paper .nsg'); const r = e.getClientRects()[0]; for (let x = innerWidth - 1; x > r.right; x--) if (document.elementFromPoint(x, r.y + r.height / 2) === e) return { x: (x - 4) * devicePixelRatio, y: (r.y + r.height / 2) * devicePixelRatio }; return null`); must(p, 'no sign');
  sh(`input tap ${Math.round(p.x)} ${Math.round(p.y + webTop())}`); await nap(1500); shot('sign'); const n = JSON.parse(await note() || '{}'); must(n.v === 'see chapter two', n); return { ...n, keyboard: keys() };
});
await step('pulled down', async () => {
  if (keys()) { sh('input keyevent 4'); await nap(900); } if (!(await note())) return 'the back button had closed it';
  const y = await js(`return (document.querySelector('.dialog.nswin').getBoundingClientRect().top + 14) * devicePixelRatio`), x = 540; sh(`input swipe ${x} ${Math.round(y + webTop())} ${x} ${Math.round(y + webTop() + 900)} 350`); await nap(1000); shot('pulled'); must(!(await note()), 'still open');
});
await step('Khizana put away while a note is written keeps it', async () => { await hold(14); await tap('.selbar [data-v="note"]'); await nap(900); sh('input text "kept"'); sh('input keyevent 3'); await nap(1200); sh(`am force-stop ${PKG}`); start(); await link(); await until('return !!document.querySelector("[data-act]")', 60000); await nap(1500); await until(`${imports} return S.books?.length`); await nap(2500); shot('again'); const m = await js(`${imports} return JSON.stringify((await api('annotations', { book: S.books[0].id })).map((m) => [m.kind, m.note]))`); must(m.includes('kept'), m); return m; });
process.exit(0);
