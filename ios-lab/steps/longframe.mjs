// PERF-2: what a page does in its longest frames as it is thrown (`glide` counts them): every call into the browser timed, frame by frame.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
import { BOOKS, P } from './longs.mjs';
const TIMED = `const F = window.__lf = { on: true, f: [], T: {}, back: [] }; const wrap = (o, k, n) => { const d = Object.getOwnPropertyDescriptor(o, k); if (!d) return; const time = (f) => function (...a) { const t = performance.now(); try { return f.apply(this, a); } finally { const x = F.T[n] ||= [0, 0]; x[0]++; x[1] += performance.now() - t; } };
  const e = { ...d }; if (d.value) e.value = time(d.value); if (d.get) e.get = time(d.get); if (d.set) e.set = time(d.set); Object.defineProperty(o, k, e); F.back.push(() => Object.defineProperty(o, k, d)); };
  const E = Element.prototype, N = Node.prototype, H = HTMLElement.prototype, C = CanvasRenderingContext2D.prototype;
  for (const [o, k] of [[E, 'remove'], [N, 'insertBefore'], [E, 'replaceWith'], [E, 'setAttribute'], [E, 'innerHTML'], [E, 'insertAdjacentHTML'], [E, 'getBoundingClientRect'], [E, 'querySelectorAll'], [E, 'querySelector'], [H, 'offsetHeight'], [H, 'offsetWidth'], [window, 'getComputedStyle'], [window, 'scrollY'], [C, 'drawImage'], [C, 'fill'], [C, 'fillText'], [C, 'measureText'], [HTMLCanvasElement.prototype, 'toBlob'], [HTMLImageElement.prototype, 'src'], [URL, 'createObjectURL'], [Worker.prototype, 'postMessage'], [window, 'fetch'], [Storage.prototype, 'setItem'], [JSON, 'stringify'], [JSON, 'parse']]) wrap(o, k, k);
  const cb = (o, k) => { const was = o[k]; o[k] = function (f, ...a) { return was.call(this, typeof f === 'function' ? function (...x) { const t = performance.now(); try { return f.apply(this, x); } finally { const y = F.T['in ' + k] ||= [0, 0]; y[0]++; y[1] += performance.now() - t; } } : f, ...a); }; F.back.push(() => { o[k] = was; }); }; cb(window, 'requestAnimationFrame'); cb(window, 'setTimeout'); if (window.requestIdleCallback) cb(window, 'requestIdleCallback');
  const mo = new MutationObserver((l) => { const x = F.T['nodes in'] ||= [0, 0]; for (const m of l) x[0] += m.addedNodes.length; }); mo.observe(document.body, { childList: true, subtree: true }); F.back.push(() => mo.disconnect());
  const raf = F.raf = window.requestAnimationFrame; let t = performance.now(), y = scrollY; const s = () => { const n = performance.now(), v = scrollY; F.f.push([Math.round(n - F.t0), Math.round(n - t), Math.round(v - y), F.T]); F.T = {}; t = performance.now(); y = v; if (F.on) raf(s); }; F.t0 = t; raf(s); return [innerWidth / 2, innerHeight];`;
const END = `const F = window.__lf; F.on = false; F.back.forEach((f) => f()); return F.f.filter((x) => x[1] > 45).map(([at, ms, px, T]) => at + ': ' + ms + ' ms, ' + px + ' px | ' + Object.entries(T).filter(([k, x]) => x[1] > 1.5 || k === 'nodes in').sort((a, b) => b[1][1] - a[1][1]).slice(0, 7).map(([k, x]) => k + ' ' + Math.round(x[1]) + '/' + x[0]).join(', '));`;
const thrown = async (d, n) => {
  await d.ask('POST', `${d.s}/appium/settings`, { settings: { snapshotMaxDepth: 3 } }).catch(() => {});
  const [x, h] = await d.js(TIMED); for (let i = 0; i < n; i++) { await d.draw([[x, h * 0.78], [x + 4, h * 0.3, 80]]); await nap(350); } await nap(2500);
  const l = await d.js(END); for (const s of l) console.log(`     ${s}`); return l.length;
};
const open = (v) => `${P} ${BOOKS} S.libMax = 0; S.libView = '${v}'; act('mybooks'); scrollTo(0, 0); await nap(2500); return rows().length`;
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); return d.js('return [innerWidth, innerHeight, document.body.className]'); }],
  ...['covers', 'list', 'covers'].flatMap((v, i) => [[`«كتبي», ${v}${i > 1 ? ' again' : ''}`, () => d.js(open(v), 60e3)], [`thrown down${i ? ` (${i + 1})` : ''}`, () => thrown(d, 7)]]),
];
