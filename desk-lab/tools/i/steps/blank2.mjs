// A book opened where the mushaf stood, which has the whole screen: by itself, and after a new start that brings the mushaf back.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
const LOOK = `const m = document.querySelector('[data-keep="main"]'), { S } = await import('/js/state.js'), r = S.reader, f = r?.flow, b = m?.getBoundingClientRect();
  const a = m ? [...m.querySelectorAll('article[data-pidx]')] : [], seen = a.filter((x) => { const c = x.getBoundingClientRect(); return c.bottom > b.top + 20 && c.top < b.bottom - 20; }).map((x) => x.dataset.pidx);
  return { empty: !seen.length, seen: seen.join(), idx: r?.idx, from: f?.from, to: f?.to, over: Math.round(f?.over ?? -1), under: Math.round(f?.under ?? -1), top: Math.round(m?.scrollTop ?? -1), h: m?.scrollHeight, ch: m?.clientHeight, first: a[0] && Math.round(a[0].getBoundingClientRect().top) };`;
const OPEN = (p) => `const { S } = await import('/js/state.js'), { openBook } = await import('/js/reader.js'); S.scroll = true; window.__tr = []; const t0 = performance.now(); let last = '';
  const tick = () => { const m = document.querySelector('[data-keep="main"]'), f = S.reader?.flow, s = m ? [Math.round(m.scrollTop), m.scrollHeight, f?.from, f?.to, Math.round(f?.over ?? -1), S.reader?.idx].join() : ''; if (s !== last) { last = s; window.__tr.push(Math.round(performance.now() - t0) + ':' + s); } if (performance.now() - t0 < 2500) requestAnimationFrame(tick); }; tick();
  await openBook(1, 0, ${p}, null, { fresh: true }); return 1`;
const MUSHAF = `const { openBook } = await import('/js/reader.js'); await openBook(1000003442, 0, 4); return 1`;
const one = (d, how, wait) => async () => {
  await d.js(MUSHAF); await nap(4000);
  if (how) { if (how === 'start') { await d.open(); } else { await d.js('setTimeout(() => location.reload(), 30); return 1'); await nap(600); } await d.until('return document.body?.innerText.length > 20'); if (wait < 0) await past(d); else await nap(wait); }
  const at = await d.js(`return [innerWidth, innerHeight, (await import('/js/state.js')).S.view, !!(await import('/js/state.js')).live.coming]`);
  await d.js(OPEN(4)); await nap(2700); const r = await d.js(LOOK); r.at = at.join();
  if (r.empty) { await d.shot(`empty-${how}-${wait}`); r.trace = (await d.js('return window.__tr')).slice(0, 60); await nap(3000); r.later = await d.js(LOOK); }
  return r;
};
export default (d) => [['the app', async () => { await d.open(); await d.place(); await past(d); return 1; }],
  ...[0, 1, 2].flatMap((i) => [['', 0], ['start', -1], ['start', 0], ['start', 300], ['start', 800], ['start', 1500]].map(([h, w]) => [`${i}: ${h || 'straight'} ${w}`, one(d, h, w)]))];
