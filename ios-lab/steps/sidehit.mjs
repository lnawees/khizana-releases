// An iPad on its side: which of the points a finger taps the page hears of, and where; then the same by the system's own tap on a thing.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
const EARS = `window.__h = []; if (!window.__he) { window.__he = 1; for (const k of ['touchstart', 'click']) window.addEventListener(k, (e) => { const t = e.touches?.[0] || e; __h.push([k, Math.round(t.clientX), Math.round(t.clientY), e.target.dataset?.act || e.target.className || e.target.nodeName]); if (window.__still !== false) { e.preventDefault(); e.stopImmediatePropagation(); } }, { capture: true, passive: false }); } return [innerWidth, innerHeight, screen.width, screen.height]`;
const grid = async (d, name) => {
  const [w, h] = await d.js(EARS), out = [];
  for (const fy of [0.12, 0.5, 0.9]) for (const fx of [0.03, 0.3, 0.6, 0.72, 0.85, 0.97]) {
    const x = Math.round(w * fx), y = Math.round(h * fy);
    await d.js('window.__h = []; return 1'); await d.tap(x, y); await nap(350);
    const got = await d.js('return __h'); out.push(`${x},${y} → ${got.length ? got.map((g) => g.join(' ')).join(' | ') : 'NOTHING'}`);
  }
  await d.shot(`grid-${name}`);
  return `off ${JSON.stringify(d.off)}\n  ` + out.join('\n  ');
};
const about = (d) => d.ask('GET', `${d.s}/window/size`).then((r) => r.value);
export default (d) => [
  ['home', async () => { await d.open(); const p = await d.place(); await past(d); return [p, await about(d)]; }],
  ['upright', () => grid(d, 'upright')],
  ['on its side', async () => { const by = await d.turn('LANDSCAPE'); await nap(2500); const p = await d.place(); return [by, p, await about(d), (await d.ask('GET', `${d.s}/orientation`)).value]; }],
  ['a grid of taps', () => grid(d, 'side')],
  ['the system’s own tap on «كتبي»', async () => {
    await d.js('window.__h = []; window.__still = false; return 1');
    const e = (await d.ask('POST', `${d.s}/elements`, { using: 'predicate string', value: 'label CONTAINS "كتبي"' })).value, said = [];
    for (const x of e.slice(0, 4)) { const id = Object.values(x)[0]; said.push((await d.ask('GET', `${d.s}/element/${id}/rect`)).value); }
    if (e.length) await d.ask('POST', `${d.s}/element/${Object.values(e[0])[0]}/click`, {});
    await nap(1500); await d.shot('own-tap'); return [said, await d.js('return [__h, (await import("/js/state.js")).S.view, document.body.className]')]; }],
  ['a session begun on its side', async () => { await d.js('window.__still = true; return 1'); await d.session(); await d.place(); return grid(d, 'side-2'); }],
  ['upright again', async () => { await d.js('window.__still = false; return 1'); await d.turn('PORTRAIT'); await nap(1500); return d.place(); }],
];
