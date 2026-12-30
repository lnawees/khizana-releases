// A book's window as it comes: how its size, its × and its buttons move, frame by frame, till it rests (what moves under a finger is pressed amiss).
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const WATCH = (i) => `const b = [...document.querySelectorAll('main .hm-tile[data-act=homeklib]')].filter((x) => x.getClientRects().length)[${i}]; if (!b) return null; const { S } = await import('/js/state.js');
  const f = [], t0 = performance.now(), R = (e) => { const r = e?.getBoundingClientRect(); return r ? Math.round(r.top) + '+' + Math.round(r.height) : '-'; }; let last = '';
  const id = b.dataset.id; b.click();
  await new Promise((ok) => { const step = () => { const t = performance.now() - t0, d = document.querySelector('.overlay .dialog'), acts = [...(d?.querySelectorAll('button[data-act]') || [])].map((e) => e.dataset.act + ' ' + R(e)); const s = [R(d), ...acts.filter((x) => /netcardclose|ned|onread|netadd|open|dl/.test(x))].join(' ; '); if (s !== last) { f.push(Math.round(t) + ': ' + s); last = s; } if (t < 4000) requestAnimationFrame(step); else ok(); }; requestAnimationFrame(step); });
  return [id, f];`;
const SHUT = `const { S } = await import('/js/state.js'); S.dialog = null; S.netCard = null; (await import('/js/app.js')).render(); return 1`;
export default (d) => [
  ['home', async () => { await d.open(); await d.place(); await past(d); await d.js(`const { actions } = await import('/js/actions.js'); await actions.drhome(document.createElement('b')); return 1`); await d.where('main .hm-tile[data-act=homeklib]', '', 25e3); await nap(800); return 1; }],
  ...[0, 1, 2, 3, 4].map((i) => [`the window of book ${i + 1}`, async () => { const r = await d.js(WATCH(i), 20e3); if (!r) return 'none'; await d.shot(`book-${i}`); await d.js(SHUT); await nap(900); return `${r[0]}\n       ${r[1].map((x) => x.slice(0, 330)).join('\n       ')}`; }]),
  ['the first again (known now)', async () => { const r = await d.js(WATCH(0), 20e3); await d.js(SHUT); return `${r[0]}\n       ${r[1].map((x) => x.slice(0, 330)).join('\n       ')}`; }],
];
