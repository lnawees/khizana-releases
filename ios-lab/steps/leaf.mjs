// SHR-34: the متن's whole pages, how high each is and why: the letters, what opens the lines, the lines' own heights, and the same
// page measured out of sight as the program measures it.
import { nap } from '../tools/drive.mjs';
import inside from './inside.mjs';
export default (d) => {
  const [home, matn] = inside(d);
  return [home, matn, ['its whole pages, measured', async () => { const r = await d.js(`const { S } = await import('/js/state.js'), M = await import('/js/shuruh.js'), nap = (ms) => new Promise((f) => setTimeout(f, ms)); M.shrFull(true); await nap(1800); const out = [];
    const look = (p) => { const by = {}; for (const e of p.querySelectorAll('.pl')) { const k = e.getBoundingClientRect().height.toFixed(2) + '/' + getComputedStyle(e).lineHeight; by[k] = (by[k] || 0) + 1; } return { h: +p.getBoundingClientRect().height.toFixed(2), pl: p.querySelectorAll('.pl').length, by, kids: [...p.children].map((e) => e.className.slice(0, 14) + ' ' + e.getBoundingClientRect().height.toFixed(1)).join(', ') }; };
    for (let k = 0; k < 5; k++) { const b = document.querySelector('.shr-leaf'), p = b?.querySelector('.shr-pg'); const at = { top: S.shr.top, css: p.getAttribute('style'), ps: getComputedStyle(p).fontSize, room: [b.clientHeight, b.scrollHeight, innerHeight, visualViewport.height], ...look(p), rev: S.shr.rev, body: document.body.className };
      const layer = document.createElement('div'); layer.className = (await import('/js/shuruh.js')).shrTurns?.layer || 'shr-turnl'; layer.style.cssText = 'left:0;top:0;width:' + b.clientWidth + 'px;visibility:hidden'; document.body.appendChild(layer); layer.innerHTML = p.outerHTML; const q = layer.firstElementChild; at.layer = [layer.className, look(q)]; q.style.setProperty('--open', 0); at.shut = look(q); layer.remove(); out.push(at); M.shrTurn(1); await nap(1500); }
    await M.shrFull(false); return out`, 60e3); for (const x of r) console.log('  ', JSON.stringify(x)); return r.map((x) => [x.top, x.ps, x.h, x.room[0]]); }]];
};
