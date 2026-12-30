// QRN-1: on an iPad the mushaf's page alone goes on to the glass' own edge: its room, what the system keeps there, the bars, the sheets
// and the keyboard over its foot, a page turned, the tablet turned and back, and every other page where it was.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const SEE = `const { S } = await import('/js/state.js'); const p = document.createElement('i'); p.style.cssText = 'position:fixed;visibility:hidden;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)'; document.body.append(p); const c = getComputedStyle(p), env = [c.paddingTop, c.paddingRight, c.paddingBottom, c.paddingLeft].join(' '); p.remove();
  const box = (s) => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map(Math.round).join(','); };
  const m = document.querySelector('.mushaf'); return { page: [innerWidth, innerHeight], screen: [screen.width, screen.height], env, cls: document.body.className, mushaf: box('.mushaf'), drawn: m?.kzDrawn || null, foot: box('.mushaf .mfoot'), pager: box('.main > .pager'), top: box('.app > .top'), sheet: box('.menu, .ctx, .dialog, .app.side-open .side'), sizes: (window.__sizes || []).splice(0) }`;
const HEAR = `window.__sizes = []; const t0 = performance.now(); window.addEventListener('resize', () => window.__sizes.push(Math.round(performance.now() - t0) + ':' + innerWidth + 'x' + innerHeight)); return 1`;
const open = (id, set) => `const { S } = await import('/js/state.js'), R = await import('/js/reader.js'), { render } = await import('/js/app.js'); S.dialog = null; S.menu = null; S.drawer = false; ${set}; await R.openBook(${id}, 0, 20, null, { fresh: true }); render(); return 1`;
const FIRST = `const { S } = await import('/js/state.js'); return S.books.find((b) => !b.quran)?.id || 1e9 + 8990`;
const see = async (d, name, wait = 2500) => { await nap(wait); await d.shot(name); return d.js(SEE); };
const js = (code) => `const { S } = await import('/js/state.js'), { render } = await import('/js/app.js'); ${code}; return 1`;
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); await d.turn('PORTRAIT'); await d.js(HEAR); return see(d, 'home'); }],
  ['the Quran, its page alone', async () => { await d.js(open('1e9 + 3442', 'S.fitPage = false')); return see(d, 'quran', 5000); }],
  ['a tap: its bars', async () => { await d.tap(30, 600); return see(d, 'bars'); }],
  ['«Aa»', async () => { await d.js(js(`document.querySelector('[data-menu="raa"]').click()`)); return see(d, 'aa'); }],
  ['the side menu: السور', async () => { await d.js(js('S.menu = null; S.sideOpen = true; render()')); return see(d, 'side'); }],
  ['the search in it, and the keyboard', async () => { await d.js(js('S.sideOpen = false; S.menu = null; render()')); await nap(600); const at = await d.js(`const b = [...document.querySelectorAll('[data-act="rsearch"], [data-act="insearch"], [data-act="booksearch"]')].find((e) => e.getBoundingClientRect().width > 5); if (!b) return null; const r = b.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]`); if (at) await d.tap(...at); return { at, ...(await see(d, 'search', 3500)) }; }],
  ['the bars away, a page turned', async () => { await d.js(js('S.rsearch = null; S.bars = null; render()')); await nap(1500); await d.swipe?.(200, 600, 620, 600, 0.15); return see(d, 'turned', 3500); }],
  ['on its side', async () => { await d.turn('LANDSCAPE'); return see(d, 'wide', 3500); }],
  ['upright again', async () => { await d.turn('PORTRAIT'); return see(d, 'again', 3500); }],
  ['another book, «صفحة كاملة»', async () => { const id = await d.js(FIRST); await d.js(open(id, 'S.fitPage = true; S.scroll = false')); return see(d, 'whole', 3500); }],
  ['the home page', async () => { await d.js(js(`S.fitPage = false; (await import('/js/state.js')).home({ ask: false })`)); return see(d, 'home-after', 3000); }],
];
