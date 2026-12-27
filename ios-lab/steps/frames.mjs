// PERF-4: every window, sheet and page of the program opened and left, in the real WebKit: `js` the ms our own code took, then the
// first frames after it. A screen whose frames are far over the others' is one that lags.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const DO = (code) => `const { S, home } = await import('/js/state.js'), app = await import('/js/app.js'), { render } = app, { actions } = await import('/js/actions.js'), sh = await import('/js/sheets.js'); const act = (n, d = {}) => { const b = document.createElement('b'); Object.assign(b.dataset, d); return actions[n](b, {}); };
  const nap = (ms) => new Promise((r) => setTimeout(r, ms)), now = () => performance.now();
  const gaps = (n) => new Promise((done) => { const o = []; let t = now(); const f = () => { const x = now(); o.push(Math.round(x - t)); t = x; if (o.length < n) requestAnimationFrame(f); else done(o); }; requestAnimationFrame(f); }); ${code}`;
const BOOK = (id, i) => `const { openBook } = await import('/js/reader.js'); await openBook(${id}, 0, ${i}, null, { fresh: true })`;
// [name, what opens it, what closes it]
const SHUT = `S.dialog = null; S.menu = null; S.sideOpen = false; render()`;
const IN_BOOK = [
  ['الفهرس', `S.sideOpen = true; render()`, SHUT],
  ['«Aa»', `S.menu = 'raa'; render()`, SHUT],
  ['⋮ of the book', `S.menu = 'more'; render()`, SHUT],
  ['«عن الكتاب»', `act('aboutbook')`, SHUT],
  ['«النوافذ»', `act('wins')`, SHUT],
  ['the bars come and go', `S.bars = true; render()`, `S.bars = null; render()`],
  ['the home page and back', `home({ ask: false })`, `(await import('/js/state.js')).back()`],
];
const OUT = [
  ['the side menu', `act('drawer')`, SHUT],
  ['«كتبي»', `act('mybooks')`, `home({ ask: false })`],
  ['«الكتب»', `act('allbooks')`, `home({ ask: false })`],
  ['«الأدوات العلمية»', `act('soon', { v: 'all' })`, `home({ ask: false })`],
  ['«ملاحظاتي»', `act('notes')`, `home({ ask: false })`],
  ['«التنزيلات»', `act('downloads')`, `home({ ask: false })`],
  ['«الإشعارات»', `act('news')`, `home({ ask: false })`],
  ['«الإعدادات»', `act('settings')`, `home({ ask: false })`],
  ['«إضافة كتاب»', `act('add')`, SHUT],
  ['«المعاجم اللغوية»', `act('lexicon')`, `home({ ask: false })`],
  ['«القرآن الكريم بالقراءات»', `act('qtool')`, `home({ ask: false })`],
  ['«صفحة المصادر»', `act('sources')`, `home({ ask: false })`],
  ['«المطبعة»', `act('press')`, `home({ ask: false })`],
  ['«الأدعية والأعمال»', `act('adiya')`, `home({ ask: false })`],
];
const time = ([n, open, close]) => [n, (d) => d.js(DO(`const o = []; for (let i = 0; i < 3; i++) { let t = now(); { ${open} } const j1 = Math.round(now() - t), a = await gaps(10); await nap(900); t = now(); { ${close} } const j2 = Math.round(now() - t), b = await gaps(10); await nap(700); o.push('opens ' + j1 + ' | ' + a.join(' ') + '   goes ' + j2 + ' | ' + b.join(' ')); } return o`))];
const ONLY = (process.env.ONLY || '').split('|').filter(Boolean), some = (l) => ONLY.length ? l.filter(([n]) => ONLY.some((o) => n.includes(o))) : l;
// a book read by scrolling: every frame of 240 steps of 60 px; pages come and go above and below as it goes
const roll = async (d) => d.js(DO(`const m = document.querySelector('[data-keep="main"]') || document.querySelector('main'); const was = m.scrollTop; const o = []; let t = now(); for (let i = 0; i < 240; i++) { m.scrollTop += 60; await new Promise((r) => requestAnimationFrame(r)); const x = now(); o.push(Math.round(x - t)); t = x; } return { went: Math.round(m.scrollTop - was), pages: m.querySelectorAll('[data-page], .page, article').length, over34: o.filter((x) => x > 34), longest: Math.max(...o), middle: [...o].sort((a, b) => a - b)[120] }`));
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); await d.turn('PORTRAIT'); await nap(1500); return d.js('return [innerWidth, innerHeight, document.body.className]'); }],
  ['home', async () => { await d.js(DO(`S.dialog = null; S.menu = null; home({ ask: false }); const st = document.createElement('style'); st.textContent = ${JSON.stringify(process.env.CSS || '')}; document.head.append(st); await nap(1200)`)); return process.env.CSS || 'as it is'; }],
  ...some(OUT).map(time),
  ['a book', async () => { await d.js(DO(`S.dialog = null; S.scroll = true; ${BOOK('1e9 + 8990', 6)}; await nap(3000)`)); return d.js(`return document.querySelector('main')?.innerText.length`); }],
  ['the book scrolled', roll], ['the book scrolled on', roll], ['and on', roll],
  ...some(IN_BOOK).map(time),
].map(([n, f]) => [n, () => f(d)]);
