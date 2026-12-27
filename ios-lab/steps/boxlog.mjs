// A window's last box touched on an iPhone: when is it brought over the keyboard, and what moves it after?
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

export default (d) => [
  ['home', async () => { await d.open(); await d.place(); await past(d); return 1; }],
  ...[1, 2].map((n) => [`the last box, ${n}`, async () => {
    await d.js(`const { S } = await import('/js/state.js'), { render } = await import('/js/app.js'); document.activeElement?.blur(); S.dialog = null; render(); return 1`); await nap(900);
    await d.js(`const { S } = await import('/js/state.js'), { render } = await import('/js/app.js'); S.dialog = { kind: 'suggest', id: 1, site: '', ref: '1', version: '', now: {}, fix: {}, note: '', state: '' }; render(); return 1`); await nap(900);
    await d.js(`const L = window.__b = [], t0 = performance.now(), at = () => Math.round(performance.now() - t0); let was = ''; window.__bon = 1;
      if (!window.__bw) { window.__bw = Element.prototype.scrollIntoView; Element.prototype.scrollIntoView = function (o) { const r = this.getBoundingClientRect(); __b.push('into ' + (this.dataset?.in || this.tagName) + ' ' + JSON.stringify(o) + ' at ' + Math.round(r.top) + '-' + Math.round(r.bottom)); return __bw.call(this, o); }; for (const k of ['resize']) window.addEventListener(k, () => __b.push(k + ' ' + innerHeight + ' in ' + (document.activeElement?.dataset?.in || document.activeElement?.tagName))); for (const k of ['focusin', 'touchstart', 'touchend', 'click', 'scroll']) document.addEventListener(k, (e) => __b.push(k + ' ' + (e.target.dataset?.in || e.target.className || e.target.tagName)), true); }
      const step = () => { const e = document.querySelector('[data-in=sgnote]'), g = document.querySelector('.dialog'); if (e && g) { const r = e.getBoundingClientRect(), s = [Math.round(r.top), Math.round(r.bottom), Math.round(g.scrollTop), g.scrollHeight, g.clientHeight, Math.round(g.getBoundingClientRect().top), innerHeight].join(','); if (s !== was) { was = s; __b.push(at() + ' ' + s); } } if (__bon) requestAnimationFrame(step); }; requestAnimationFrame(step); return 1`);
    await d.tapOn('[data-in=sgnote]'); await nap(2500); await d.shot(`last-${n}`);
    return d.js('window.__bon = 0; return __b.join(" | ")'); }]),
];
