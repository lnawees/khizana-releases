// A book opened by itself, again and again: does its page always come? (On the iPad's first walk of the night it stood empty.)
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
const LOOK = `const m = document.querySelector('[data-keep="main"]'), { S } = await import('/js/state.js'), r = S.reader, f = r?.flow, b = m?.getBoundingClientRect();
  const a = m ? [...m.querySelectorAll('article[data-pidx]')] : [], seen = a.filter((x) => { const c = x.getBoundingClientRect(); return c.bottom > b.top + 20 && c.top < b.bottom - 20; }).map((x) => x.dataset.pidx);
  return { empty: !seen.length, seen: seen.join(), idx: r?.idx, from: f?.from, to: f?.to, over: Math.round(f?.over ?? -1), under: Math.round(f?.under ?? -1), top: Math.round(m?.scrollTop ?? -1), h: m?.scrollHeight, ch: m?.clientHeight, first: a[0] && Math.round(a[0].getBoundingClientRect().top) };`;
const OPEN = (p) => `const { S } = await import('/js/state.js'), { openBook } = await import('/js/reader.js'); S.scroll = true; window.__tr = []; const t0 = performance.now(); let last = '';
  const tick = () => { const m = document.querySelector('[data-keep="main"]'), f = S.reader?.flow, s = m ? [Math.round(m.scrollTop), m.scrollHeight, f?.from, f?.to, Math.round(f?.over ?? -1), S.reader?.idx].join() : ''; if (s !== last) { last = s; window.__tr.push(Math.round(performance.now() - t0) + ':' + s); } if (performance.now() - t0 < 2500) requestAnimationFrame(tick); }; tick();
  await openBook(1, 0, ${p}, null, { fresh: true }); return 1`;
const one = (d, p, first, wait) => async () => {
  if (first) { await d.js(`localStorage.removeItem('khizana.firsts'); return 1`).catch(() => {}); }
  await d.js('setTimeout(() => location.reload(), 30); return 1'); await nap(1500); await past(d); await nap(wait);
  await d.js(OPEN(p)); await nap(2700); const r = await d.js(LOOK);
  if (r.empty) { await d.shot(`empty-${p}-${wait}`); r.trace = (await d.js('return window.__tr')).slice(0, 60); await nap(3000); r.later = await d.js(LOOK); }
  return r;
};
export default (d) => [['the app', async () => { await d.open(); await d.place(); await past(d); return 1; }],
  ...[4, 4, 9, 2, 20, 4, 4, 9].flatMap((p, i) => [[`${i}: page ${p}, at once after the start`, one(d, p, i % 2 === 0, 0)], [`${i}: page ${p}, a while after`, one(d, p, i % 2 === 0, 1500)]])];
