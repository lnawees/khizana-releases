// PLAT-17: where letters are drawn in whole sizes only (iOS 16): the lines of every kind of text end at the page's edge, read by scrolling, on
// «صفحة كاملة» and in «الأدعية» and «شرح المتون»: { letters' size: [lines, past their page, short of it, the most] }.
import { nap } from '../tools/drive.mjs';
import { toBook } from './reader.mjs';
import inside from './inside.mjs';

const BY = `const by = {}; for (const e of document.querySelectorAll('.pl')) { if (!e.getClientRects().length || e.closest('.pg[data-n]')) continue;
    const q = e.parentElement.getBoundingClientRect(); let l = 1e9, r = -1e9; for (const x of e.querySelectorAll('span, b, mark, i')) if (!x.closest('.shr-side')) for (const c of x.getClientRects()) if (c.width) { l = Math.min(l, c.left); r = Math.max(r, c.right); }
    if (l > 1e8) { const g = document.createRange(); g.selectNodeContents(e); for (const c of g.getClientRects()) if (c.width) { l = Math.min(l, c.left); r = Math.max(r, c.right); } }
    const filled = e.nextElementSibling?.classList.contains('pl') && getComputedStyle(e).textAlign !== 'center', past = Math.max(q.left - l, r - q.right), short = filled ? l - q.left : 0;
    const k = parseFloat(getComputedStyle(e).fontSize).toFixed(2) + (filled ? '' : ' (last)'), o = (by[k] ||= [0, 0, 0, 0]); o[0]++; if (past > 0.7) o[1]++; if (short > 0.9 && short < 14) o[2]++; o[3] = +Math.max(o[3], past, short < 14 ? short : 0).toFixed(1); }`;
const HEAD = `const whole = document.documentElement.classList.contains('wholesizes'), nap = (ms) => new Promise((f) => setTimeout(f, ms)), { S } = await import('/js/state.js');`;
const well = (r) => { const all = Array.isArray(r) ? r : [r]; if (all.some((x) => (x.fit || x.leaf) && x.tall[2] > x.tall[1] + 0.5 || Object.values(x.by).some((o) => o[1] || o[2] > o[0] * 0.03 + 1))) throw new Error(JSON.stringify(r)); return r; };
export default (d) => {
  const [home, matn] = inside(d);
  return [
    ['a book', async () => { const ms = await toBook(d); await nap(900); return ms; }],
    ...(process.env.SIDE ? [['on its side', async () => { await d.turn('LANDSCAPE'); await nap(3000); return d.js('return [innerWidth, innerHeight]'); }]] : []),
    ['its pages by scrolling', async () => { const r = await d.js(`${HEAD} const { gotoPage } = await import('/js/reader.js'), A = (await import('/js/actions.js')).actions; if (!S.scroll) { A.scrollmode(); await nap(1200); }
      const out = []; for (const i of [30, 90, 150]) { await gotoPage(S.reader.part, i, true); await nap(1800); ${BY} out.push({ whole, i, by }); } return out`, 60e3); await d.shot('whole-scroll'); return well(r); }],
    ['whole pages', async () => { const r = await d.js(`${HEAD} const { gotoPage } = await import('/js/reader.js'), A = (await import('/js/actions.js')).actions; if (S.scroll) { A.scrollmode(); await nap(1200); } if (innerWidth < 840 && !S.fitPage) { A.fitpage(); await nap(1200); }
      const out = []; for (const i of [12, 30, 31, 60, 90, 120, 150, 151]) { await gotoPage(S.reader.part, i, true); await nap(900); const p = document.querySelector('.paper.print'), m = document.querySelector('[data-keep=main]'); ${BY} out.push({ i, ps: p?.style.getPropertyValue('--ps') || getComputedStyle(p).fontSize, fit: p?.className.includes('fit'), tall: [Math.round(p.getBoundingClientRect().height), m.clientHeight, m.scrollHeight], by }); } return out`, 60e3); await d.shot('whole-fit'); return well(r); }],
    ['and off again', () => d.js(`${HEAD} const A = (await import('/js/actions.js')).actions; if (S.fitPage) { A.fitpage(); await nap(900); } if (!S.scroll) { A.scrollmode(); await nap(900); } return [S.fitPage, S.scroll]`)],
    ['prayers', async () => { if (process.env.ONLY) { await d.open(); await d.place(); } const out = []; for (const id of ['m126.4', 'm914.3', 'm1062.4', 'm497.6']) { const ok = await d.js(`const m = await import('/js/adiya.js'); try { m.openAdiyaText('${id}'); } catch (e) { return String(e); } return 1`); try { await d.until(`return document.querySelectorAll('.adprint .adp').length > 0 && !document.querySelector('.adp.raw')`, 30e3); } catch { /* */ } await nap(600); out.push(await d.js(`${HEAD} ${BY} return { id: '${id}', whole, by }`)); await d.shot(`whole-${id}`); } return well(out); }],
    home, matn,
    ['the متن by scrolling', async () => well(await d.js(`${HEAD} ${BY} return { whole, by }`))],
    ['its whole pages', async () => { const r = await d.js(`${HEAD} const M = await import('/js/shuruh.js'); M.shrFull(true); await nap(1500);
      const out = []; for (let k = 0; k < 5; k++) { const b = document.querySelector('.shr-leaf'), p = b?.querySelector('.shr-pg'); ${BY} out.push({ top: S.shr.top, ps: p && getComputedStyle(p).fontSize, leaf: innerWidth < 840 && innerHeight > 500 && !!b, tall: b && [Math.round(p.getBoundingClientRect().height), b.clientHeight, b.scrollHeight], by }); M.shrTurn(1); await nap(1300); } return out`, 60e3); await d.shot('whole-matn'); await d.js(`(await import('/js/shuruh.js')).shrFull(false); return 1`); return well(r); }],
    ...(process.env.SIDE ? [['upright again', async () => { await d.turn('PORTRAIT'); await nap(2500); return d.js('return [innerWidth, innerHeight]'); }]] : []),
  ].filter(([n]) => !process.env.ONLY || n.includes(process.env.ONLY));
};
