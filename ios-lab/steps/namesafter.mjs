// A row of names scrolled sideways («الأدعية», .adleafs): after WebKit's own smooth scrolling to one of them, does it stay at the next one it is told?
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const MAKE = `document.getElementById('lab-box')?.remove(); const b = document.createElement('div'); b.id = 'lab-box'; b.dir = 'rtl';
  b.style.cssText = 'position:fixed;top:200px;left:100px;width:420px;height:60px;display:flex;gap:8px;overflow:auto hidden;z-index:9999;background:#fff';
  for (let i = 0; i < 30; i++) { const c = document.createElement('button'); c.textContent = 'الاسم ' + i; c.style.cssText = 'flex:0 0 110px;height:40px'; b.append(c); } document.body.append(b); return 1`;
const TO = (i, how) => `const b = document.getElementById('lab-box'), c = b.children[${i}], L = window.__l = [], t0 = performance.now(); c.scrollIntoView({ block: 'nearest', inline: 'center', behavior: '${how}' });
  let was = null; const f = () => { const x = Math.round(b.scrollLeft); if (x !== was) { was = x; L.push([Math.round(performance.now() - t0), x]); } if (performance.now() - t0 < 1000) requestAnimationFrame(f); }; f(); return 1`;
const AT = (i) => `const b = document.getElementById('lab-box').getBoundingClientRect(), c = document.getElementById('lab-box').children[${i}].getBoundingClientRect(); return { off: Math.round((c.left + c.right - b.left - b.right) / 2), way: __l.length > 6 ? [__l[0], __l.at(-1), __l.length] : __l }`;
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); return 1; }],
  ...[['instant after smooth', [[15, 'smooth'], [5, 'instant'], [20, 'smooth'], [8, 'instant'], [12, 'instant']]], ['smooth after smooth', [[15, 'smooth'], [5, 'smooth'], [20, 'smooth'], [8, 'smooth']]]].map(([name, l]) => [name, async () => {
    await d.js(MAKE); await nap(400); const out = [];
    for (const [i, how] of l) { await d.js(TO(i, how)); await nap(1150); out.push([i, how, await d.js(AT(i))]); }
    await d.js(`document.getElementById('lab-box').remove(); return 1`);
    const s = JSON.stringify(out); if (out.some((o) => Math.abs(o[2].off) > 3)) throw new Error(s); return s;
  }]),
];
