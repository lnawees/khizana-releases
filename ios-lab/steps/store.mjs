// The App Store's pictures, taken in the app itself: the scenes of Google Play's (project files tools/play-shots/shots-110.js), with
// Khizana's own drawn covers only, on the two sizes Apple asks for (iPhone 6.9", iPad 13").
import fs from 'node:fs';
import path from 'node:path';
import { nap } from '../tools/drive.mjs';

const CSP = `const m = document.createElement('meta'); m.httpEquiv = 'Content-Security-Policy'; m.content = "img-src 'self' data: blob: tauri: asset: kzcover: http://kzcover.localhost"; document.head.append(m);
  // (one that came before this: its address is not given again, so the next drawing has the drawn cover)
  const get = Map.prototype.get; Map.prototype.get = function (k) { const v = get.call(this, k); return typeof v === 'string' && /^https:.*\\/f\\/[0-9a-f]{40}/.test(v) ? '' : v; };
  (await import('/js/app.js')).render(); return 1`;
const BOOKS = [['المكاسب', 'الشيخ مرتضى الأنصاري', 'الفقه'], ['فرائد الأصول', 'الشيخ مرتضى الأنصاري', 'أصول الفقه'], ['كفاية الأصول', 'الآخوند الخراساني', 'أصول الفقه'], ['الكافي', 'الشيخ الكليني', 'الحديث'], ['نهج البلاغة', 'الشريف الرضي', 'الحديث']];
const PAGE = 'والكلام فيها يقع في جهات ثلاث، نذكرها على الترتيب مع بيان ما يرد عليها. ويظهر من بعض الأصحاب القول بالتفصيل بين الصورتين، وهو غير بعيد عن ظاهر الأدلة بعد التأمل فيها.';
const act = (d, name, ds = {}) => d.js(`const { actions } = await import('/js/actions.js'); const el = document.createElement('button'); Object.assign(el.dataset, ${JSON.stringify(ds)}); Promise.resolve(actions[${JSON.stringify(name)}](el)).catch((e) => console.log('act', String(e))); return 1`);
const settled = async (d, ms = 60e3) => {
  await d.until(`return !document.querySelector('[aria-busy="true"], .sk')`, ms).catch(() => null);
  await d.until(`return [...document.images].every((i) => i.complete)`, 20e3).catch(() => null);
  await nap(1200);
};
const wait = (d, css, ms = 90e3) => d.until(`return !!document.querySelector(${JSON.stringify(css)})`, ms);
const home = async (d) => {
  if (await d.allow?.(500)) await nap(800);
  for (let i = 0; i < 3; i++) { await d.js(`document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', bubbles: true, cancelable: true })); return 1`); await nap(350); } // (a sheet or a window of the scene before)
  await d.js(`localStorage.setItem('khizana.keepBack', JSON.stringify('close')); return 1`);
  await act(d, 'home'); await nap(500);
  await d.js(`localStorage.removeItem('khizana.keepBack'); const { S } = await import('/js/state.js'); S.winNote = null; S.scroll = true; document.querySelector('.toast.winnote')?.remove(); return 1`);
  await settled(d);
};
const openOnline = (d, book, idx, over = '') => d.js(`const { S } = await import('/js/state.js'), { api } = await import('/js/api.js'), { openBook } = await import('/js/reader.js'); ${over}
  api('net_online_open', { book: '${book}', part: 0 }).then((at) => openBook(at.id, 0, ${idx})).catch((e) => { window.__bad = String(e); }); return 1`);
/** The screen as it is, point for point. */
async function pic(d, name) {
  await d.js(`document.activeElement?.blur?.(); return 1`);
  await nap(500);
  if (await d.allow?.(1500)) await nap(1200); // (the system's question of notifications, which comes when it will)
  if (d.local) return d.shot(name);
  const f = path.join(d.out, `store-${d.kind}-${name}.png`);
  d.sim('io', '$', 'screenshot', '--type=png', f);
  return path.basename(f);
}
const outside = (d) => d.js(`return [...document.images].filter((i) => i.getBoundingClientRect().width && i.naturalWidth).map((i) => i.currentSrc).filter((u) => /^https:/.test(u)).map((u) => u.slice(0, 90))`);
const only = (process.env.ONLY || '').split(' ').filter(Boolean);
const scene = (d, name, go) => [name, async () => {
  if (only.length && !only.includes(name)) return 'not now';
  await home(d); const more = await go(), f = await pic(d, name), from = await outside(d);
  if (from.length) throw new Error(`${from.length} pictures from outside in it`);
  return [f, more ?? ''];
}];

export default (d) => [
  ['as one who has it', async () => {
    if (!d.local) d.sim('status_bar', '$', 'override', '--time', '9:41', '--dataNetwork', 'wifi', '--wifiMode', 'active', '--wifiBars', '3', '--cellularMode', 'active', '--cellularBars', '4', '--operatorName', '', '--batteryState', 'charged', '--batteryLevel', '100');
    await d.open(); await d.place();
    await d.until('return document.body?.innerText.length > 20');
    await d.js(`localStorage.setItem('khizana.welcomed', 'true'); localStorage.setItem('khizana.firsts', JSON.stringify({ off: true })); localStorage.setItem('khizana.guide', JSON.stringify((await import('/js/guide.js')).GUIDE_ID)); localStorage.setItem('khizana.usage', JSON.stringify({ ...JSON.parse(localStorage.getItem('khizana.usage') || '{}'), off: true })); setTimeout(() => location.reload(), 50); return 1`);
    await nap(2500); await d.until('return document.body?.innerText.length > 20');
    // (no picture from outside: every book wears the cover Khizana draws)
    await d.js(CSP);
    await d.allow?.(8e3);
    // (some books of the reader's own, as in the pictures of Google Play: one who has none is offered the bundles first)
    if (!(await d.js(`const { api } = await import('/js/api.js'); return (await api('books')).length`))) for (const [i, [title, author, category]] of BOOKS.entries()) {
      const f = `/tmp/store-${i}.txt`;
      fs.writeFileSync(f, Array.from({ length: 6 }, (_, p) => `ص ${p + 1}\n${PAGE}\n\n${PAGE}\n`).join('\n'));
      await d.js(`const { api } = await import('/js/api.js'); await api('add_book', { book: ${JSON.stringify({ title, authors: [author], editors: [], category, also: [], publisher: null, year: null, edition: null, remarks: null, cover: null })}, paths: [${JSON.stringify(f)}] }); return 1`);
    }
    await d.js(`setTimeout(() => location.reload(), 50); return 1`); await nap(2500); await d.until('return document.body?.innerText.length > 20'); await nap(800); await d.js(CSP);
    await wait(d, '.hm-klib .hm-tile'); await settled(d); return d.js(`return [innerWidth, innerHeight, devicePixelRatio, document.body.className]`);
  }],
  scene(d, 'home', async () => { await d.js('scrollTo(0, 0); return 1'); await nap(600); }),
  scene(d, 'search', async () => {
    await d.js(`const { searchAll } = await import('/js/results.js'); searchAll('حجية خبر الواحد'); return 1`);
    await nap(5000);
    const v = await d.until(`const b = [...document.querySelectorAll('[data-act="restab"]')].find((x) => x.textContent.includes('كل الكتب')); return b?.dataset.v`, 30e3);
    await act(d, 'restab', { v }); await settled(d); await nap(5000); await settled(d);
  }),
  scene(d, 'tools', async () => { await act(d, 'soon', { v: 'tools' }); await nap(800); await settled(d); }),
  scene(d, 'kifaya', async () => {
    await act(d, 'soon', { v: 'tools' }); await nap(1500);
    await act(d, 'shuruh', { v: '194' }); await wait(d, '.shr-use, [data-act=shrtoc]', 150e3);
    if (await d.js(`return !!document.querySelector('.shr-use')`)) { // (chosen in an earlier try already)
    await act(d, 'shruse', { v: 'online' });
    await wait(d, '.shr-pk', 150e3);
    const books = await d.js(`return [...document.querySelectorAll('.shr-pk[data-lib]')].map((b) => [b.dataset.lib, b.querySelector('b')?.textContent || '', b.getAttribute('aria-checked')])`);
    for (const w of ['نهاية النهاية', 'مصباح الأصول', 'محاضرات في أصول الفقه']) { const b = books.find(([, n, on]) => n.includes(w) && on !== 'true'); if (b) { await act(d, 'shrtoggle', { lib: b[0] }); await nap(500); } }
    await act(d, 'shrmasadir'); await nap(300); await act(d, 'shrpickgo'); await settled(d);
    }
    const i = await d.until(`const { S } = await import('/js/state.js'); const n = S.shr?.info?.matn?.labels?.indexOf('23'); return n > 0 ? String(n) : null`, 60e3);
    await act(d, 'shrtoc', { v: i }); await wait(d, '.shr-lk', 60e3); await settled(d); await nap(2500);
    await pic(d, 'kifaya-text');
    const n = await d.js(`return [...document.querySelectorAll('.shr-lk')].map((e) => e.textContent.replace(/\\u0640/g, '')).findIndex((t) => /غاية ما يمكن/.test(t))`);
    const at = await d.js(`const e = [...document.querySelectorAll('.shr-lk')][${n}]; e.scrollIntoView({ block: 'center' }); await new Promise((r) => setTimeout(r, 900)); const r = [...e.getClientRects()].sort((a, b) => b.width - a.width)[0]; return [r.x + r.width / 2, r.y + r.height / 2]`);
    await d.tap(at[0], at[1]);
    await wait(d, '.shr-panel .shr-card', 60e3); await settled(d); await nap(1500); return n;
  }),
  scene(d, 'qiraat', async () => {
    await d.js(`for (const k of ['qtSeen', 'qtRiw', 'qtTaf', 'qtPage']) localStorage.removeItem('khizana.' + k); return 1`);
    await act(d, 'qtool'); await wait(d, '.qt-bk'); await act(d, 'qtpickgo'); await settled(d);
    await act(d, 'qtgo', { s: '1', a: '1' }); await wait(d, '.mushaf .mtext .mw'); await settled(d); await nap(3000);
    await act(d, 'qtverse', { v: '3' }); await wait(d, '.qt-head', 60e3); await wait(d, '.qt-tf .shr-card').catch(() => null); await settled(d); await nap(2500);
  }),
  scene(d, 'verse', async () => {
    await openOnline(d, 3442, 41, 'S.scroll = false; S.sideHidden = true;');
    await wait(d, '.mushaf .mtext .mw'); await settled(d); await nap(3500);
    const p = await d.js(`const b = document.querySelectorAll('.mushaf .mtext .mw')[3].getBoundingClientRect(); return [b.x + 5, b.y + 5]`);
    await d.tap(p[0], p[1]); await nap(900);
    const n = await d.js(`getSelection().removeAllRanges(); return String(await (await import('/js/mushaf-core.js')).chooseVerse(42, 2, 255))`); await nap(800);
    await d.js(`const b = await import('/js/phonebars.js'); if (b.barsShown()) (await import('/js/mushaf-core.js')).hooks.tap(); return 1`); await nap(1500); return n;
  }),
  scene(d, 'hold', async () => {
    await openOnline(d, 194, 6); await wait(d, '.reader .paper, [data-keep=main] .paper'); await settled(d); await nap(4000);
    const range = `(function () { const w = document.createTreeWalker(document.querySelector('main') || document.body, NodeFilter.SHOW_TEXT); let n, all = ''; const at = []; while ((n = w.nextNode())) for (let i = 0; i < n.data.length; i++) { if (n.data[i] === '\\u0640') continue; all += n.data[i]; at.push([n, i]); } const i = all.indexOf('موضوع كل علم'), j = all.indexOf('الذاتية', i) + 6; return i < 0 ? null : [at[i], at[j]]; })()`;
    const p = await d.js(`const x = ${range}; if (!x) return null; const r = document.createRange(); r.setStart(...x[0]); r.setEnd(x[0][0], x[0][1] + 3); const b = r.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]`);
    if (!p) throw new Error('the words are not there');
    await d.press(p[0], p[1], 900); await nap(700);
    await d.js(`const [A, B] = ${range}; getSelection().setBaseAndExtent(A[0], A[1], B[0], B[1] + 1); return 1`); await nap(1500); return p;
  }),
  scene(d, 'adiya', async () => { await act(d, 'adiya'); await nap(1500); await settled(d); await d.js('scrollTo(0, 0); return 1'); }),
];
