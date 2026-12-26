// WebKit's own answers: from which movement on can the page still keep a finger from scrolling what lies behind a window, and does a
// finger that slips a little on a button still press it when its movement was refused?
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
const SET = (min) => `window.__min = ${min}; window.__log = []; if (!window.__set) { window.__set = 1; let x = 0, y = 0;
  document.addEventListener('touchstart', (ev) => { x = ev.touches[0].clientX; y = ev.touches[0].clientY; __log.push(['start', Math.round(performance.now())]); }, { capture: true, passive: true });
  document.addEventListener('touchmove', (ev) => { const t = ev.touches[0], far = Math.hypot(t.clientX - x, t.clientY - y), c = ev.cancelable; let p = 0; if (window.__min >= 0 && far >= window.__min && c) { ev.preventDefault(); p = 1; } if (__log.length < 14) __log.push([Math.round(far * 10) / 10, c ? 1 : 0, p]); }, { capture: true, passive: false });
  for (const k of ['touchend', 'touchcancel', 'click']) document.addEventListener(k, (ev) => __log.push([k, Math.round(performance.now())]), { capture: true, passive: true }); } return 1`;
const dlg = (d) => d.js(`const { S } = await import('/js/state.js'), { render } = await import('/js/app.js'); S.dialog = null; S.menu = null; render(); scrollTo(0, 300); await new Promise((r) => setTimeout(r, 400)); const { actions } = await import('/js/actions.js'); await actions.backupdlg(document.createElement('b')); return Math.round(scrollY)`);
const BOX = `const r = document.querySelector('.overlay > .dialog').getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }`;
const out = [];
const flick = (min, name, path) => [`${name}, refused from ${min}`, async () => {
  await dlg(d0); await nap(700); await d0.js(SET(min)); const b = await d0.js(BOX), a = await d0.js('return Math.round(scrollY)');
  await d0.draw(path(b)); await nap(1300);
  const r = { behind: (await d0.js('return Math.round(scrollY)')) - a, log: await d0.js('return __log') }; out.push(r); return JSON.stringify(r); }];
const slip = (min, by, where) => [`a finger that slips ${by} on ${where}, refused from ${min}`, async () => {
  await dlg(d0); await nap(700); await d0.js(SET(min));
  const p = where === 'the dim' ? { x: 200, y: 200 } : await d0.where('.overlay [data-act]', 'ملاحظاتي فقط');
  await d0.draw([[p.x, p.y], [p.x + by * 0.7, p.y + by * 0.7, 50]], 30); await nap(700);
  return JSON.stringify({ clicked: await d0.js(`return __log.some((l) => l[0] === 'click')`), open: await d0.js(`return !!document.querySelector('.overlay > .dialog')`), log: await d0.js('return __log') }); }];
let d0;
const fast = (b) => [[b.x + b.w / 2, b.y + b.h * 0.8], [b.x + b.w / 2 + 2, b.y + b.h * 0.2, 130]];
const slow = (b) => [[b.x + b.w / 2, b.y + b.h * 0.7], [b.x + b.w / 2 + 2, b.y + b.h * 0.3, 700]];
export default (d) => { d0 = d; return [
  ['home', async () => { await d.open(); await d.place(); await past(d); return 1; }],
  ...[-1, 0, 4, 8].flatMap((m) => [flick(m, 'fast', fast), flick(m, 'slow', slow)]),
  ...[-1, 0, 4].flatMap((m) => [slip(m, 2, 'a button'), slip(m, 6, 'a button')]),
  ...[-1, 0].flatMap((m) => [slip(m, 2, 'the dim'), slip(m, 6, 'the dim')]),
]; };
