// A page that rests takes nothing of the processor (a battery, a warm iPad): the time the app, its page and what draws it used in 10 s of each page
// left alone, in hundredths of a second for every second. In a page of ours what works is told: frames asked for, timers, marks of animations.
import { execSync } from 'node:child_process';
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
import { ACT, CLEAN } from './dbl.mjs';
import { toBook } from './reader.mjs';

const secs = (t) => t.split(/[:-]/).reduce((a, x) => a * 60 + parseFloat(x), 0);
/** The processor's time of each of the app's processes until now, by its kind. */
const used = () => { const out = {}; for (const l of execSync('ps -Ao pid=,time=,comm=', { encoding: 'utf8', maxBuffer: 1 << 24 }).split('\n')) { const m = l.trim().match(/^(\d+)\s+(\S+)\s+(.*)$/); if (!m) continue; const k = /Khizana\.app\/Khizana$/.test(m[3]) ? 'app' : /WebKit\.WebContent/.test(m[3]) ? 'page' : /WebKit\.GPU/.test(m[3]) ? 'draws' : ''; if (k) out[k] = (out[k] || 0) + secs(m[2]); } return out; };
const ASKED = `if (!window.__asked) { const A = window.__asked = { raf: 0, timer: 0, by: {} }; const raf = window.requestAnimationFrame, st = window.setTimeout; const who = () => (new Error().stack || '').split('\\n').slice(2, 4).map((x) => x.replace(/@.*\\//, '@')).join(' < ');
  window.requestAnimationFrame = function (f) { A.raf++; const w = who(); A.by['f ' + w] = (A.by['f ' + w] || 0) + 1; return raf.call(window, f); }; window.setTimeout = function (f, ms, ...a) { A.timer++; const w = who(); A.by['t ' + w] = (A.by['t ' + w] || 0) + 1; return st.call(window, f, ms, ...a); }; }
  __asked.raf = __asked.timer = 0; __asked.by = {}; return 1`;
const TOLD = `const A = __asked; return { raf: A.raf, timer: A.timer, by: Object.entries(A.by).sort((a, b) => b[1] - a[1]).slice(0, 3), moving: document.getAnimations().filter((a) => a.playState === 'running').map((a) => (a.animationName || a.transitionProperty || '?') + ' ' + (a.effect?.target?.className || '')).slice(0, 4) }`;
export default (d) => {
  const rest = async (name, ms = 10e3) => {
    await nap(5000); await d.js(ASKED); const a = used(), t = Date.now(); await nap(ms); const b = used(), s = (Date.now() - t) / 1000, told = await d.js(TOLD);
    const each = Object.fromEntries(Object.keys(b).map((k) => [k, Math.round(((b[k] - (a[k] || 0)) / s) * 100)]));
    const all = Object.values(each).reduce((x, y) => x + y, 0), r = { ...each, ...told };
    if (all > 12) throw new Error(`${name}: ${JSON.stringify(r)}`); return r;
  };
  const page = (p) => async () => { await d.js(CLEAN); await nap(400); await d.js(ACT(p)); return rest(p); };
  return [
    ['the home page', async () => { await d.open(); await d.place(); await past(d); return rest('home'); }],
    ['«الكتب»', async () => { await d.js(CLEAN); await d.js(`const { openKlib } = await import('/js/online.js'); openKlib(); return 1`); return rest('الكتب'); }],
    ['a book’s window over it', async () => { await d.tapOn('main [data-act=netpickall]'); return rest('window'); }],
    ...['mybooks', 'drhome', 'settings', 'notes', 'adiya', 'downloads'].map((p) => [p, page(p)]),
    ['a book being read', async () => { await d.js(CLEAN); await toBook(d); return rest('book'); }],
    ['its فهرس open', async () => { await d.js(`const { S } = await import('/js/state.js'); S.sideOpen = true; (await import('/js/app.js')).render(); return 1`); return rest('فهرس'); }],
  ];
};
