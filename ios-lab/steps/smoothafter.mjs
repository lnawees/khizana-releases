// After a smooth scroll of WebKit's own, does a scroller still stay where it is told, when what is in it becomes shorter? The page itself, a box, a
// box wider than it is (a PDF made bigger); and the same led there step by step.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const MAKE = (kind) => `document.getElementById('lab-box')?.remove(); document.getElementById('lab-tall')?.remove();
  const wide = ${/wide/.test(kind)}, page = ${/page/.test(kind)}, t = document.createElement('div'); t.id = 'lab-tall'; t.style.cssText = 'position:relative;height:30000px;width:' + (wide ? '200%' : '100%') + ';background:repeating-linear-gradient(#eee 0 100px,#ccd 100px 200px)';
  if (page) document.body.append(t); else { const b = document.createElement('div'); b.id = 'lab-box'; b.style.cssText = 'position:fixed;inset:120px 40px 80px;overflow:auto;z-index:9999;background:#fff'; b.append(t); document.body.append(b); }
  const s = window.__s = page ? document.scrollingElement : document.getElementById('lab-box'); s.scrollTop = 19000; if (${/side/.test(kind)}) s.scrollLeft = -300; window.__side = ${/side/.test(kind)}; return 1`;
const PAGES = `const T = document.getElementById('lab-tall'), t0 = performance.now(); let n = 0; const g = () => { const p = document.createElement('div'); p.className = 'lp'; p.style.cssText = 'position:absolute;left:10px;width:300px;height:900px;background:#fff;box-shadow:0 1px 3px #0003;top:' + (19000 + 950 * (n % 4)) + 'px'; p.textContent = n; T.append(p); if (n > 3) T.querySelector('.lp').remove(); n++; if (performance.now() - t0 < 700) setTimeout(g, 60); }; g();`;
const LEAD = (way) => (way === 'smooth pages' ? PAGES + LEAD('smooth') : way === 'smooth' ? `__s === document.scrollingElement ? window.scrollTo({ top: 20000, behavior: 'smooth' }) : __s.scrollTo({ top: 20000, behavior: 'smooth' }); return 1`
  : way === 'steps' ? `const s = __s, t0 = performance.now(), f = (n) => { const k = Math.min(1, Math.max(0, (n - t0) / 300)); s.scrollTop = 19000 + 1000 * (1 - (1 - k) ** 3); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); return 1` : `__s.scrollTop = 20000; return 1`);
const SHRINK = (h, y) => `const s = __s, L = window.__l = [], t0 = performance.now(); document.getElementById('lab-tall').style.height = '${h}px'; document.getElementById('lab-tall').style.width = ${h} < 20000 || !window.__side ? '100%' : '200%'; s.scrollTop = ${y}; if (window.__side) s.scrollLeft = ${h} < 20000 ? 0 : -300; L.push(Math.round(s.scrollTop));
  let was = s.scrollTop; const f = () => { if (s.scrollTop !== was) { was = s.scrollTop; L.push([Math.round(performance.now() - t0), Math.round(was)]); } if (performance.now() - t0 < 900) requestAnimationFrame(f); }; requestAnimationFrame(f); return 1`;
const cases = process.env.CASES ? process.env.CASES.split(',').map((c) => c.split('/')) : ['box', 'box wide', 'page'].flatMap((k) => ['told', 'smooth', 'steps'].map((w) => [k, w]));
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); return 1; }],
  ...cases.map(([kind, way]) => [`${kind}, ${way}`, async () => {
    const out = [];
    for (let i = 0; i < 2; i++) {
      await d.js(MAKE(kind)); await nap(500); await d.js(LEAD(way)); await nap(1100);
      const y0 = await d.js('return Math.round(__s.scrollTop)');
      await d.js(SHRINK(15000, 9000)); await nap(1000); const a = await d.js('return [__l, Math.round(__s.scrollTop)]');
      await d.js(SHRINK(30000, 21000)); await nap(1000); const b = await d.js('return [__l, Math.round(__s.scrollTop)]');
      out.push({ y0, shorter: a, longer: b });
    }
    await d.js(`document.getElementById('lab-box')?.remove(); document.getElementById('lab-tall')?.remove(); window.scrollTo(0, 0); return 1`);
    const s = JSON.stringify(out); if (out.some((o) => o.shorter[1] !== 9000 || o.longer[1] !== 21000)) throw new Error(s); return s;
  }]),
];
