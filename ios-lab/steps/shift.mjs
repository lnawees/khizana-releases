// The pages as they come: what jumps under the eye (and the finger) while a page's rows arrive, frame by frame for 4 s after each is opened.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const WATCH = (act, set) => `const { actions } = await import('/js/actions.js'), el = Object.assign(document.createElement('b')); Object.assign(el.dataset, ${JSON.stringify(set || {})}); const f = [], t0 = performance.now(); let prev = null;
  const read = () => { const o = {}; for (const e of document.querySelectorAll('main [data-act], main h1, main h2, main h3, main .sk')) { const r = e.getBoundingClientRect(); if (!r.width || r.top > innerHeight * 1.5) continue; const k = (e.dataset.act || e.tagName) + ':' + (e.dataset.id || e.dataset.v || e.textContent.trim().slice(0, 14)); if (!(k in o)) o[k] = Math.round(r.top + (document.scrollingElement?.scrollTop || 0)); } return o; };
  actions['${act}'](el);
  await new Promise((ok) => { const step = () => { const t = Math.round(performance.now() - t0), o = read(), keys = Object.keys(o);
    if (prev) { const moved = keys.filter((k) => k in prev && Math.abs(prev[k] - o[k]) > 1), came = keys.filter((k) => !(k in prev)), went = Object.keys(prev).filter((k) => !(k in o));
      if (moved.length || came.length || went.length) f.push(t + ' ms: ' + keys.length + ' there; ' + came.length + ' came [' + came.slice(0, 5).map((k) => k + '@' + o[k]).join(' | ') + ']; ' + went.length + ' went; ' + moved.length + ' moved' + (moved.length ? ' (' + moved.slice(0, 3).map((k) => k + ' ' + prev[k] + '→' + o[k]).join('; ') + ')' : ''));
    } else f.push(t + ' ms: ' + keys.length + ' there');
    prev = o; if (t < 4000) requestAnimationFrame(step); else ok(); }; requestAnimationFrame(step); });
  return f;`;
const PAGES = [['allbooks'], ['drhome'], ['allbooks'], ['mybooks'], ['notes'], ['news'], ['downloads'], ['settings'], ['soon', { v: 'tools' }], ['drhome']];
export default (d) => [
  ['home', async () => { await d.open(); await d.place(); await past(d); await nap(1500); return 1; }],
  ...PAGES.map(([a, set], i) => [`${a}${PAGES.slice(0, i).some((x) => x[0] === a) ? ', again' : ''}`, async () => { const r = await d.js(WATCH(a, set), 25e3); await d.shot(a); return '\n       ' + r.map((x) => x.slice(0, 420)).join('\n       '); }]),
];
