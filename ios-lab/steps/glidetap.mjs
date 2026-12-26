// A tap soon after a flick: is one that nothing hears only the system's own, which takes a touch on what still glides as «stop»?
// (the monkey's two lost taps of u26 d-006 came after «draw up», once two looks 80 ms apart had found the page at rest)
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
const EAR = `if (!window.__g) { window.__g = []; for (const k of ['touchstart', 'touchend', 'touchcancel', 'click', 'scroll']) window.addEventListener(k, (e) => { const m = document.querySelector('[data-keep=main]'); window.__g.push(k + '@' + Math.round(performance.now()) + ':' + (scrollY || m?.scrollTop || 0)); }, true); } window.__g.length = 0; return 1`;
const REST = `const at = () => scrollY + '|' + (document.querySelector('[data-keep=main]')?.scrollTop ?? ''); let n = 0; for (let a = at(); n < 60; n++) { await new Promise((f) => setTimeout(f, 80)); const b = at(); if (a === b) break; a = b; } window.__rest = performance.now(); return n * 80`;
export default (d) => [
  ['home', async () => { await d.open(); await d.place(); await past(d); return 1; }],
  ...[0, 250, 700].map((more) => [`tapped ${more} ms after two looks found it at rest`, async () => {
    const said = []; let lost = 0;
    for (let i = 0; i < 10; i++) {
      await d.js(`const s = await import('/js/state.js'); s.home({ ask: false }); return 1`); await nap(900);
      await d.js(EAR);
      const y = i % 2 ? 640 : 560; await d.draw([[200, y], [204, y - 260 - 20 * (i % 3), 70 + 40 * (i % 4)]]);
      const ms = await d.js(REST), p = await d.where('[data-act=allbooks], [data-in=search]'); await nap(more);
      await d.tap(p.x, p.y); await nap(900);
      const g = await d.js(`return { r: Math.round(window.__rest), g: window.__g.slice() }`), down = g.g.findLastIndex((x) => x.startsWith('touchstart')), heard = g.g.slice(down).some((x) => x.startsWith('click'));
      const t = (x) => +x.split('@')[1].split(':')[0], last = g.g.slice(0, down).filter((x) => x.startsWith('scroll')).at(-1);
      if (!heard) lost++;
      said.push(`${heard ? 'heard' : 'LOST '} rest after ${ms}; finger ${t(g.g[down]) - g.r} ms after it; last movement ${last ? t(g.g[down]) - t(last) : '-'} ms before the finger; then ${g.g.slice(down).map((x) => x.replace(/@\d+/, '')).join(' ')}`);
      await d.js(`document.activeElement?.blur(); return 1`);
    }
    return `${lost} lost of 10\n     ` + said.join('\n     '); }]),
];
