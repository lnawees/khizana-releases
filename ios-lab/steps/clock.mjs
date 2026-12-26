// The clock's line in every «full screen» of an iPad (RDR-16, RDR-20, QRN-1): the page's room, and a picture of the whole screen.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const SEE = `const { S } = await import('/js/state.js'); return { page: [innerWidth, innerHeight], screen: [screen.width, screen.height], cls: document.body.className, calm: !!S.calm, fit: !!S.fitPage, scroll: !!S.scroll }`;
const open = (id, set) => `const { S } = await import('/js/state.js'), R = await import('/js/reader.js'), { render } = await import('/js/app.js'); S.dialog = null; S.menu = null; S.drawer = false; ${set}; await R.openBook(${id}, 0, 20, null, { fresh: true }); render(); return 1`;
const FIRST = `const { S } = await import('/js/state.js'); return S.books.find((b) => !b.quran)?.id || 1e9 + 8990`;
const see = async (d, name) => { await nap(3500); await d.shot(name); return d.js(SEE); };
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); return see(d, 'home'); }],
  ['upright: the Quran, its page alone', async () => { await d.turn('PORTRAIT'); await d.js(open('1e9 + 3442', 'S.fitPage = false')); await nap(3000); return see(d, 'quran'); }],
  ['a tap: its bars', async () => { await d.tap(200, 500); return see(d, 'quran-bars'); }],
  ['upright: a book, «صفحة كاملة»', async () => { const id = await d.js(FIRST); await d.js(open(id, 'S.fitPage = true; S.scroll = false')); return see(d, 'whole'); }],
  ['upright: a book read by scrolling', async () => { const id = await d.js(FIRST); await d.js(open(id, 'S.fitPage = false; S.scroll = true')); return see(d, 'scrolled'); }],
  ['on its side: a book', async () => { await d.turn('LANDSCAPE'); return see(d, 'side'); }],
  ['on its side: «ملء الشاشة»', async () => { await d.js(`const { setCalm } = await import('/js/reader.js'); setCalm(true); return 1`); return see(d, 'side-calm'); }],
  ['on its side: the Quran, «ملء الشاشة»', async () => { await d.js(open('1e9 + 3442', 'S.fitPage = false')); await nap(2000); await d.js(`const { setCalm } = await import('/js/reader.js'); setCalm(true); return 1`); return see(d, 'side-quran-calm'); }],
  ['back', async () => { await d.js(`const { setCalm } = await import('/js/reader.js'); setCalm(false); return 1`); await d.turn('PORTRAIT'); return see(d, 'back'); }],
];
