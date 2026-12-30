// A finger on one of every kind of thing that can be pressed, on every page, menu and window: does a tap give its click the first time, and how
// soon? The clicks are taken before Khizana hears them, so the page stays as it is. (WebKit gives none for a finger that brought something to press
// on the screen as it landed.)   SIDE=1: held on its side; ONLY=«part of a page's name,…», TIMES=n: these pages, again and again
import { nap } from '../tools/drive.mjs';
import { past, toHome } from './look.mjs';

const P = `const { S, home } = await import('/js/state.js'), { actions } = await import('/js/actions.js'), { render } = await import('/js/app.js'); const nap = (ms) => new Promise((r) => setTimeout(r, ms)); const act = (n, x = {}) => { const b = document.createElement('button'); Object.assign(b.dataset, x); return actions[n](b); };`;
const EAR = `if (!window.__tp) { const T = window.__tp = { on: false, clicks: [], ends: 0, end: 0 };
  addEventListener('touchend', () => { T.end = performance.now(); T.ends++; }, true);
  for (const k of ['click', 'change', 'input']) addEventListener(k, (e) => { if (!T.on) return; if (k === 'click') T.clicks.push([Math.round(performance.now() - T.end), e.target.closest('[data-act],[data-menu],button,a,input,label')?.dataset?.act || e.target.tagName]); e.stopImmediatePropagation(); e.preventDefault(); }, true); } return 1`;
// one of each kind in sight, where a finger would reach it
const LIST = `const seen = new Set(), out = []; for (const e of document.querySelectorAll('[data-act], [data-menu], .overlay button, .menu button, header button, input[type=checkbox], input[type=radio]')) {
    const kind = [e.tagName, e.dataset.act || e.dataset.menu || '', [...e.classList].filter((c) => !/^(on|cur|sel|active|last|first)$/.test(c)).slice(0, 2).join('.')].join(' '); if (seen.has(kind) || e.disabled) continue;
    const r = e.getBoundingClientRect(), w = Math.min(r.right, innerWidth) - Math.max(r.left, 0), h = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0); if (w < 12 || h < 12) continue;
    const x = Math.max(r.left, 0) + w / 2, y = Math.max(r.top, 0) + h / 2, t = document.elementFromPoint(x, y); if (!t || !(e === t || e.contains(t))) continue; seen.add(kind); out.push({ kind, x, y, t: (e.getAttribute('aria-label') || e.textContent || '').trim().replace(/\\s+/g, ' ').slice(0, 26) }); } return out`;
const PAGES = [['the home page', `home({ ask: false }); scrollTo(0, 0)`], ['… lower', `scrollTo(0, 900)`], ['«الكتب»', `await act('klib'); await nap(2500)`], ['«كتبي»', `await act('mybooks')`], ['«كتبي» as a list', `S.libList = !S.libList; render()`], ['the tools', `S.libList = !S.libList; await act('soon', { v: 'tools' })`],
  ['«ملاحظاتي»', `await act('notes')`], ['«الإعدادات»', `await act('settings')`], ['«الإشعارات»', `await act('news')`], ['the downloads', `await act('downloads')`], ['«صفحة المصادر»', `await act('sources'); await nap(1200)`], ['«شرح المتون»', `await act('shuruh', { v: '194' }); await nap(2500)`],
  ['«المعاجم»', `await act('lexicon'); await nap(1200)`], ['«المطبعة»', `await act('press'); await nap(1200)`], ['«الأدعية»', `await act('adiya'); await nap(1500)`], ['a prayer', `await (await import('/js/adiya.js')).openAdiyaText('m126.4'); await nap(2500)`],
  ['a book', `await act('mybooks'); await nap(700); document.querySelector('main [data-act=open]')?.click(); await nap(3000)`], ['«Aa»', `S.menu = 'raa'; render()`], ['«عن الكتاب»', `S.menu = null; await act('aboutbook')`], ['a results page', `S.dialog = null; render(); await (await import('/js/results.js')).searchAll('الصلاة'); await nap(2500)`],
  ['the windows', `S.dialog = null; await act('wins'); await nap(600)`]];
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); await toHome(d); if (process.env.SIDE) { await d.turn('LANDSCAPE'); await nap(1500); await d.place(); } await d.js(EAR); return d.js('return [innerWidth, innerHeight, document.body.className]'); }],
  ...Array.from({ length: +(process.env.TIMES || 1) }, () => PAGES.filter(([n]) => !process.env.ONLY || process.env.ONLY.split(',').some((x) => n.includes(x)))).flat().map(([name, code]) => [name, async () => {
    await d.js(`window.__tp.on = false; ${P} S.menu = S.menu === 'raa' ? null : S.menu; ${code}; await nap(900); return S.view`, 40e3); const list = (await d.js(LIST)).slice(0, 34), lost = [], late = [], times = [];
    for (const a of list) {
      const n = await d.js('window.__tp.on = true; window.__tp.clicks.length = 0; return window.__tp.ends'); await d.tap(a.x, a.y); await nap(420);
      let r = await d.js('return [window.__tp.clicks[0] || null, window.__tp.ends]'); if (!r[0]) { await nap(500); r = await d.js('return [window.__tp.clicks[0] || null, window.__tp.ends]'); }
      if (!r[0]) lost.push(`${a.kind} «${a.t}»${r[1] === n ? ' (no finger seen)' : ''}`); else { times.push(r[0][0]); if (r[0][0] > 120) late.push(`${a.kind} «${a.t}» ${r[0][0]} ms`); }
    }
    await d.js('window.__tp.on = false; return 1'); const said = { taps: list.length, slowest: Math.max(0, ...times), ...(late.length ? { late } : {}) }; if (lost.length) { await d.shot(`lost-${name.replace(/[^\p{L}]+/gu, '-')}`); throw new Error(`${lost.length} of ${list.length} lost: ${lost.join(' | ')} ${JSON.stringify(said)}`); } return said;
  }]),
  ['as it was', async () => { await d.js(`window.__tp.on = false; ${P} S.dialog = null; S.menu = null; S.ctx = null; home({ ask: false }); return 1`); if (process.env.SIDE) await d.turn('PORTRAIT'); return 1; }],
];
