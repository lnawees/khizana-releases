// the owner, 2026-12-27: «when something pops up with swiping why can I on the pop-up window with my finger right to left and everything moves with it?» (a verse's window in
// مصحف القراءات, a place's in شرح كفاية): a slow finger across it, a quick one each way, and one that pulls it down, filmed, with what moved. And «when I swipe right or left
// while reading on full screen mode, the footnotes for a split second they are under the last line»: pages turned by quick fingers, the footnotes looked at frame by frame.
import { nap } from '../tools/drive.mjs';
import { past, toHome } from './look.mjs';
import { film } from './leaves.mjs';

const P = `const { S, home } = await import('/js/state.js'), { render } = await import('/js/app.js'), { actions } = await import('/js/actions.js'), { api } = await import('/js/api.js'), { openBook } = await import('/js/reader.js'); const nap = (ms) => new Promise((r) => setTimeout(r, ms)), act = (n, x = {}) => { const e = document.createElement('button'); Object.assign(e.dataset, x); return actions[n](e); };`;
const WATCH = `window.kzW = []; window.kzGo = true; (function f() { const d = document.querySelector('.dialog.shrdlg'), b = d?.querySelector('.shr-pbody'); const s = d ? [Math.round(d.scrollLeft), Math.round(b.getBoundingClientRect().left - d.getBoundingClientRect().left)].join() : 'closed'; if (s !== window.kzW[window.kzW.length - 1]) window.kzW.push(s); if (window.kzGo) requestAnimationFrame(f); })(); return 1`;
const AT = `window.kzGo = false; const d = document.querySelector('.dialog.shrdlg'); return [d ? d.querySelector('.shr-navt')?.textContent.trim() : 'closed', d ? d.scrollWidth - d.clientWidth : null, window.kzW.slice(0, 12).join(' | ') + (window.kzW.length > 12 ? ' … ' + window.kzW.length : '')]`;
const across = (d, name) => [`${name}: a finger across its window`, async () => {
  const [w, h] = await d.js('return [innerWidth, innerHeight]'), y = h * 0.62, out = {};
  const go = async (what, points) => { await d.js(WATCH); await d.draw(points, 0, 10); await nap(700); out[what] = await d.js(AT); };
  out.before = await d.js(`window.kzW = []; ${AT}`);
  await film(d, `finger-${name}`, async () => {
    await go('slow to the left', [[w * 0.72, y], [w * 0.28, y + 8, 900]]);
    await go('slow to the right', [[w * 0.28, y], [w * 0.72, y - 8, 900]]);
    await go('hard to the right', [[w * 0.3, y], [w * 0.72, y + 10, 110]]);
    await go('hard to the left', [[w * 0.72, y], [w * 0.3, y - 10, 110]]);
    await go('pulled down', [[w * 0.5, h * 0.34], [w * 0.5, h * 0.9, 320]]);
  });
  await d.js(`${P} S.dialog = null; render(); return 1`); await nap(500);
  return JSON.stringify(out);
}];
const notes = (d, look) => [`«${look}»: pages turned by quick fingers, their footnotes`, async () => {
  const from = await d.js(`${P} S.dialog = null; S.calm = false; home({ ask: false }); await nap(500);
    if (!window.kzNotes) { let best = null; for (const bk of S.books) { if (bk.title === 'القرآن الكريم') continue; const q = await api('book', { id: bk.id }), n = Math.min(80, q.parts[0].pages - 2); let k = 0;
      for (let i = 4; i < n; i++) { const g = await api('page', { book: bk.id, part: 0, idx: i, q: '', wide: false, variants: [], peek: true }); if (g.notes) { k++; if (!best || k > best[2]) best = [bk.id, i - k + 1, k]; } else k = 0; if (k > 9) break; } if (best?.[2] > 9) break; } window.kzNotes = best; }
    S.scroll = false; S.fitPage = true; S.look = '${look}'; await openBook(window.kzNotes[0], 0, window.kzNotes[1]); await nap(1200); return window.kzNotes;`, 90e3);
  const [w, h] = await d.js('return [innerWidth, innerHeight]');
  await d.js(`window.kzN = new Map(); window.kzGo = true; (function f() { for (const a of document.querySelectorAll('[data-keep="main"] > .paper, .pgturns .paper')) { const n = a.querySelector('.notes'), i = a.querySelector('[data-idx]')?.dataset.idx; if (!n || i == null) continue; const y = Math.round((n.getBoundingClientRect().top - a.getBoundingClientRect().top) / (a.currentCSSZoom || 1)), l = window.kzN.get(i) || []; if (!l.length || Math.abs(l[l.length - 1] - y) > 1) l.push(y); window.kzN.set(i, l); } if (window.kzGo) requestAnimationFrame(f); })(); return 1`);
  const f = await film(d, `finger-notes-${look}`, async () => { for (let k = 0; k < 5; k++) { await d.draw([[w * 0.3, h * 0.4], [w * 0.75, h * 0.4 + 6, 130]], 0, 10); await nap(k % 2 ? 250 : 900); } });
  const got = await d.js(`window.kzGo = false; return [...window.kzN].map(([i, l]) => 'page ' + i + ': ' + l.join(' → '))`);
  const hops = got.filter((x) => x.includes('→')); if (hops.length) throw new Error(`the footnotes move: ${hops.join('; ')} (${f})`);
  return [from, f, got.join('; ')];
}];
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); await toHome(d); return d.js('return [innerWidth, innerHeight, document.body.className]'); }],
  ['a verse of مصحف القراءات', async () => d.js(`${P} localStorage.setItem('khizana.qtSeen', 'true'); await act('qtool'); await nap(700); await act('qtgo', { s: '2', a: '10' }); await nap(1500); (await import('/js/qtafsir.js')).openVerse(16); await nap(1800); return [S.view, !!document.querySelector('.dialog.shrdlg')]`)],
  across(d, 'verse'),
  ['a place in شرح كفاية', async () => d.js(`${P} home({ ask: false }); await nap(600); await act('shuruh', { v: '194' }); await nap(2500); for (const m of ['use', 'pick']) if (S.shr.mode === m) { (m === 'use' ? document.querySelector('.shr-use button') : document.querySelector('[data-act=shrpickgo]'))?.click(); await nap(1500); }
    act('shrtoc', { v: '9' }); await nap(2500); const l = [...document.querySelectorAll('.shr-lk')].filter((e) => e.getClientRects().length); const e = l[Math.min(3, l.length - 1)]; e?.scrollIntoView({ block: 'center' }); await nap(200); e?.click(); await nap(1800); return [S.view, S.shr.mode, l.length, !!document.querySelector('.dialog.shrdlg')]`)],
  across(d, 'place'),
  ...['print', 'novel', 'old'].map((look) => notes(d, look)),
  ['home', async () => { await d.js(`${P} S.scroll = true; S.fitPage = false; S.look = 'print'; home({ ask: false }); return 1`); await toHome(d); return 1; }],
];
