// «تحديد عدة كتب» on «الكتب» tapped again and again, on its side and upright, with nothing over it and with a download's notice there: how each tap of
// the finger came to the page, and what it did. (2026-12-31: two taps of two were not heard on an iPad's side, on a Mac with two devices at work.)
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const put = (d, code, t = 30e3) => d.js(`const { S } = await import('/js/state.js'), { render } = await import('/js/app.js'), { actions } = await import('/js/actions.js'), el = (o = {}) => { const e = document.createElement('button'); Object.assign(e.dataset, o); return e; }; ${code}`, t);
const now = (d) => d.js(`const b = document.body.querySelector('main .pickbtn'), r = b?.getBoundingClientRect(), t = r && document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2), n = document.body.querySelector('.toast')?.getBoundingClientRect(); return { at: r && [r.left, r.top, r.right, r.bottom].map(Math.round), on: b?.getAttribute('aria-pressed'), over: t?.closest('button, .toast')?.className, notice: n && [n.left, n.top, n.right, n.bottom].map(Math.round), y: Math.round(scrollY), t: Math.round(performance.now()), heard: (window.kzTaps || []).splice(0) }`);
const many = (d, name, side, notice, times = 5) => [name, async () => {
  await d.turn(side ? 'LANDSCAPE' : 'PORTRAIT');
  await put(d, `S.menu = S.dialog = null; const { pickOff } = await import('/js/pick.js'); try { pickOff(); } catch {} S.dlWatch = null; actions.klib(el()); return 1`); await nap(3000);
  await d.js(`if (!window.kzHear) { window.kzHear = 1; window.kzTaps = []; for (const k of ['pointerdown', 'pointercancel', 'touchstart', 'touchend', 'touchcancel', 'click']) document.addEventListener(k, (e) => { window.kzTaps.push([k, Math.round(performance.now()), Math.round(performance.now() - e.timeStamp)]); }, { capture: true, passive: true }); } window.kzTaps.length = 0; return 1`);
  if (notice) { await put(d, `S.dlWatch = { after: 0 }; S.dl = { ...S.dl, jobs: [1, 2].map((id) => ({ id, title: 'كتاب', state: 'running', total: 100, done: 20, pages: 100 })) }; render(); return 1`); await nap(500); }
  const out = []; let was = (await now(d)).on, missed = 0;
  for (let i = 0; i < times; i++) {
    const a = await now(d), t = Date.now(); await d.tapOn('main .pickbtn'); const took = Date.now() - t;
    let b = null, soon = 0; for (let k = 0; k < 12; k++) { await nap(150); const x = await now(d); b = { ...x, heard: [...(b?.heard || []), ...x.heard] }; if (x.on !== was) { soon = Date.now() - t; break; } }
    const did = b.on !== was; if (!did) missed++; was = b.on;
    out.push(`${did ? `done in ${soon}` : 'NOT HEARD'} (the tap took ${took}): ${b.heard.map(([k, at, late]) => `${k} +${at - a.t}${late > 30 ? ` late ${late}` : ''}`).join(', ')}; ${a.over === 'toast dltoast' ? 'under the notice, ' : ''}at ${b.at}`);
    if (!did && missed === 1) await d.shot(`missed-${side ? 'side' : 'up'}`, 1180);
  }
  console.log(`     ${out.join('\n     ')}`);
  if (missed) throw new Error(`${missed} of ${times} taps were not heard`); return `${times} of ${times} heard`;
}];
export default (d) => [
  ['the app', async () => { await d.open(); await d.place(); await past(d); return d.js('return document.body.className'); }],
  many(d, 'upright', false, false), many(d, 'on its side', true, false), many(d, 'on its side, a notice there', true, true), many(d, 'upright again, a notice there', false, true),
  ['home again', async () => { await d.turn('PORTRAIT'); await put(d, 'S.dlWatch = null; actions.drhome(el()); return 1'); }],
];
