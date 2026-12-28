// The same, once, right after the app was put on anew with a library it never saw (blank.mjs).
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
const LOOK = `const m = document.querySelector('[data-keep="main"]'), { S } = await import('/js/state.js'), r = S.reader, f = r?.flow, b = m?.getBoundingClientRect();
  const a = m ? [...m.querySelectorAll('article[data-pidx]')] : [], seen = a.filter((x) => { const c = x.getBoundingClientRect(); return c.bottom > b.top + 20 && c.top < b.bottom - 20; }).map((x) => x.dataset.pidx);
  return { empty: !seen.length, seen: seen.join(), idx: r?.idx, from: f?.from, to: f?.to, over: Math.round(f?.over ?? -1), under: Math.round(f?.under ?? -1), top: Math.round(m?.scrollTop ?? -1), h: m?.scrollHeight, ch: m?.clientHeight, first: a[0] && Math.round(a[0].getBoundingClientRect().top) };`;
const OPEN = (p) => `const { S } = await import('/js/state.js'), { openBook } = await import('/js/reader.js'); S.scroll = true; window.__tr = []; const t0 = performance.now(); let last = '';
  const tick = () => { const m = document.querySelector('[data-keep="main"]'), f = S.reader?.flow, s = m ? [Math.round(m.scrollTop), m.scrollHeight, f?.from, f?.to, Math.round(f?.over ?? -1), S.reader?.idx].join() : ''; if (s !== last) { last = s; window.__tr.push(Math.round(performance.now() - t0) + ':' + s); } if (performance.now() - t0 < 2500) requestAnimationFrame(tick); }; tick();
  await openBook(1, 0, ${p}, null, { fresh: true }); return 1`;
export default (d) => [['opened once', async () => {
  await d.open(); await d.place(); await past(d); await d.js(OPEN(4)); await d.until(`return document.querySelectorAll('article.paper [data-text]').length > 0`, 20e3); await nap(1800);
  const r = await d.js(LOOK); r.trace = (await d.js('return window.__tr')).slice(0, 40); await d.shot(r.empty ? 'empty' : 'there'); await nap(2500); r.later = await d.js(LOOK); return r;
}]];
