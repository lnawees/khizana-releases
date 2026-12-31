// «تحديد عدة كتب» on «الكتب», on its side, with a download's notice lying there: what the finger's tap does.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const put = (d, code, t = 30e3) => d.js(`const { S } = await import('/js/state.js'), { render } = await import('/js/app.js'), { actions } = await import('/js/actions.js'), el = (o = {}) => { const e = document.createElement('button'); Object.assign(e.dataset, o); return e; }; ${code}`, t);
const see = (d) => put(d, `const b = document.body.querySelector('main .pickbtn'), r = b?.getBoundingClientRect(), t = r && document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2), n = document.body.querySelector('.toast')?.getBoundingClientRect(); return { size: innerWidth + 'x' + innerHeight, y: Math.round(scrollY), btn: r && [r.x, r.y, r.right, r.bottom].map(Math.round), on: b?.getAttribute('aria-pressed'), over: t && (t.closest('button, .toast')?.className || t.className), notice: n && [n.x, n.y, n.right, n.bottom].map(Math.round), picking: !!S.online?.picking, bar: !!document.body.querySelector('.npickbar'), taps: (window.kzTaps || []).splice(0) }`);
const one = (d, name, notice, side) => [name, async () => {
  await d.turn(side ? 'LANDSCAPE' : 'PORTRAIT');
  await put(d, `S.menu = S.dialog = null; const { pickOff } = await import('/js/pick.js'); try { pickOff(); } catch {} S.dlWatch = null; actions.klib(el()); return 1`); await nap(3500);
  await d.js(`if (!window.kzHear) { window.kzHear = 1; window.kzTaps = []; for (const k of ['touchstart', 'touchend', 'click']) document.addEventListener(k, (e) => { window.kzTaps.push([k, Math.round(performance.now()), (e.target.closest?.('button, .toast')?.className || e.target.className || e.target.tagName || '').toString().slice(0, 40)]); }, true); } return 1`);
  if (notice) { await put(d, `S.dlWatch = { after: 0 }; S.dl = { ...S.dl, jobs: [1, 2].map((id) => ({ id, title: 'كتاب', state: 'running', total: 100, done: 20, pages: 100 })) }; render(); return 1`); await nap(500); }
  const a = await see(d); await d.shot(`${side ? 'side' : 'up'}-${notice ? 'notice' : 'bare'}`, 1180);
  let p; try { p = await d.tapOn('main .pickbtn'); } catch (e) { p = e.message.slice(0, 80); }
  await nap(250); const b = await see(d); await nap(900); const c = await see(d); await d.shot(`${side ? 'side' : 'up'}-${notice ? 'notice' : 'bare'}-tapped`, 1180);
  const all = { a, p, b, c }; if (!c.picking && !c.bar) throw new Error(JSON.stringify(all)); return all;
}];
export default (d) => [
  ['the app', async () => { await d.open(); await d.place(); await past(d); return d.js('return document.body.className'); }],
  one(d, 'on its side, nothing over it', false, true), one(d, 'on its side, a notice over it', true, true), one(d, 'upright, a notice', true, false),
  ['home again', async () => { await d.turn('PORTRAIT'); await put(d, 'S.dlWatch = null; actions.drhome(el()); return 1'); }],
];
