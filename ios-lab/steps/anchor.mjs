// Whether this iPhone's WebKit holds the page still by itself (scroll anchoring), and what `scrollBy` does right after a height changed.
import { nap } from '../tools/drive.mjs';
import { toBook } from './reader.mjs';

const M = `const m = document.querySelector('[data-keep=main]'), st = m.querySelector('.stretch[data-of="over"]'), h = (px) => { st.style.height = px + 'px'; }, two = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))), out = [], say = (k) => out.push(k + ' top ' + Math.round(m.scrollTop) + ' h ' + st.offsetHeight + ' sh ' + m.scrollHeight); m.style.setProperty('overflow-anchor', '');`;
const GO = (i) => `const R = await import('/js/reader.js'); const { S } = await import('/js/state.js'); await R.gotoPage(S.reader.part, ${i}); return 1`;
export default (d) => [
  ['a book', () => toBook(d)],
  ['what it knows', () => d.js(`return [CSS.supports('overflow-anchor', 'none'), CSS.supports('overflow-anchor: auto'), 'onscrollend' in window, getComputedStyle(document.querySelector('[data-keep=main]')).overflowAnchor, navigator.userAgent]`)],
  ['to 150', async () => { await d.js(GO(150)); await nap(2500); return 1; }],
  ['only the height', async () => { const a = await d.js(`${M} say('before'); h(st.offsetHeight - 1000); say('at once'); await two(); say('two drawings after'); await new Promise((r) => setTimeout(r, 400)); say('later'); h(st.offsetHeight + 1000); await two(); say('put back'); return out;`); return a; }],
  ['the height, then scrollBy', async () => { const a = await d.js(`${M} say('before'); h(st.offsetHeight - 1000); m.scrollBy(0, -1000); say('at once'); await two(); say('two drawings after'); await new Promise((r) => setTimeout(r, 400)); say('later'); h(st.offsetHeight + 1000); m.scrollBy(0, 1000); await two(); say('put back'); return out;`); return a; }],
  ['the height, a layout, then scrollBy', async () => { const a = await d.js(`${M} say('before'); h(st.offsetHeight - 1000); void m.scrollHeight; m.scrollBy(0, -1000); say('at once'); await two(); say('two drawings after'); await new Promise((r) => setTimeout(r, 400)); say('later'); h(st.offsetHeight + 1000); m.scrollBy(0, 1000); await two(); say('put back'); return out;`); return a; }],
  ['the height, then scrollTop', async () => { const a = await d.js(`${M} say('before'); const t = m.scrollTop; h(st.offsetHeight - 1000); m.scrollTop = t - 1000; say('at once'); await two(); say('two drawings after'); await new Promise((r) => setTimeout(r, 400)); say('later'); const u = m.scrollTop; h(st.offsetHeight + 1000); m.scrollTop = u + 1000; await two(); say('put back'); return out;`); return a; }],
  ['only scrollBy', async () => { const a = await d.js(`${M} say('before'); m.scrollBy(0, -1000); say('at once'); await two(); say('two drawings after'); await new Promise((r) => setTimeout(r, 400)); say('later'); m.scrollBy(0, 1000); await two(); say('put back'); return out;`); return a; }],
  ['scrollBy, then the height', async () => { const a = await d.js(`${M} say('before'); m.scrollBy(0, -1000); h(st.offsetHeight - 1000); say('at once'); await two(); say('two drawings after'); await new Promise((r) => setTimeout(r, 400)); say('later'); m.scrollBy(0, 1000); h(st.offsetHeight + 1000); await two(); say('put back'); return out;`); return a; }],
];
