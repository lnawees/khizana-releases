// Two things seen once in killed.mjs (an iPhone with iOS 26.5): the first flick after the page was read again did nothing, and a prayer stood 27 px
// lower than it was. Many tries, with all the page hears of the finger, and where the words stand from the moment they are there.
import { execSync } from 'node:child_process';
import { nap } from '../tools/drive.mjs';
import { toBook } from './reader.mjs';

const TIMES = +(process.env.TIMES || 6);
const end = () => { const p = execSync('pgrep -f "com.apple.WebKit.WebContent" || true', { encoding: 'utf8' }).trim().split('\n').filter(Boolean); if (p.length) execSync(`kill -9 ${p.join(' ')}`); return p.length; };
const TOP = `const m = document.querySelector('.reader [data-keep=main]'); return m ? Math.round(m.scrollTop) : null`;
const EARS = `if (!window.__f) { window.__f = []; const t0 = () => Math.round(performance.now()); for (const k of ['touchstart', 'touchmove', 'touchend', 'touchcancel']) window.addEventListener(k, (e) => { const l = __f.at(-1); if (k === 'touchmove' && l?.[1] === k) l[2]++; else __f.push([t0(), k, 1]); }, { capture: true, passive: true });
  window.addEventListener('scroll', () => { const l = __f.at(-1); if (l?.[1] === 'scroll') l[2]++; else __f.push([t0(), 'scroll', 1]); }, { capture: true, passive: true }); } return 1`;
const PRAYER = `const a = [...document.querySelectorAll('.adprint .adp')], n = a.findIndex((p) => p.getBoundingClientRect().bottom > 90); return n < 0 ? null : [n, Math.round(a[n].getBoundingClientRect().top * 10) / 10, Math.round(scrollY * 10) / 10, document.documentElement.scrollHeight, a.map((p) => Math.round(p.offsetHeight)).join()]`;
const still = async (d, code) => { let a = JSON.stringify(await d.js(code)); for (let i = 0; i < 20; i++) { await nap(300); const b = JSON.stringify(await d.js(code)); if (a === b) return JSON.parse(b); a = b; } return JSON.parse(a); };
const away = async (d) => { await d.home(); await nap(2000); const n = end(); await nap(2000); d.front(); if (!n) throw new Error('its page was not ended'); };
export default (d) => [
  ['a book', async () => { await toBook(d); await d.draw([[200, 620], [205, 260, 110]]); await nap(1800); return d.js(TOP); }],
  ...Array.from({ length: TIMES }, (_, i) => [`ended, seen again, a finger (${i + 1})`, async () => {
    await away(d); await d.until(`const m = document.querySelector('.reader .paper'); return !!m && m.innerText.trim().length > 20`, 40e3, 100); const t0 = Date.now();
    await d.js(EARS); await nap(i % 2 ? 1800 : 0); await d.place(); const out = [];
    for (let k = 0; k < 4; k++) {
      const [w, h] = await d.js('return [innerWidth, innerHeight]'), a = await d.js(TOP); await d.js('__f.length = 0; return 1'); const at = Date.now() - t0; const up = k % 2;
      await d.draw(up ? [[w / 2, h * 0.35], [w / 2 + 3, h * 0.7, 140]] : [[w / 2, h * 0.7], [w / 2 + 3, h * 0.3, 140]]); await nap(1100); out.push([at, (await d.js(TOP)) - a, (await d.js('return __f')).map((x) => x.slice(1).join('×')).join(' ')]);
    }
    if (out.some((x) => !x[1])) { await d.shot(`dead-${i}`); throw new Error(JSON.stringify(out)); }
    return out;
  }]),
  ['a long prayer', async () => { await d.js(`const m = await import('/js/adiya.js'); m.openAdiyaText('m126.4'); return 1`); await d.until(`return document.querySelectorAll('.adprint .adp').length > 3`, 40e3); await nap(900); await d.place(); return 1; }],
  ...Array.from({ length: TIMES }, (_, i) => [`the prayer, ended, seen again (${i + 1})`, async () => {
    for (let k = 0; k < (i % 3) + 1; k++) { await d.draw(i % 2 ? [[200, 330], [205, 600, 130]] : [[200, 620], [205, 260, 110]]); await nap(700); }
    const was = await still(d, PRAYER); await away(d); const t0 = Date.now(), seen = [];
    await d.until(PRAYER, 40e3, 60); for (let k = 0; k < 16; k++) { const v = await d.js(PRAYER.replace('n = a.findIndex((p) => p.getBoundingClientRect().bottom > 90)', `n = a.length > ${was[0]} ? ${was[0]} : -1`)); if (JSON.stringify(v) !== JSON.stringify(seen.at(-1)?.[1])) seen.push([Date.now() - t0, v]); await nap(200); }
    const now = seen.at(-1)[1]; if (Math.abs(now[1] - was[1]) > 6) { await d.shot(`moved-${i}`); throw new Error(JSON.stringify({ was, seen })); }
    return { was: was.slice(0, 4), seen: seen.map(([t, v]) => [t, ...(v || []).slice(0, 4)]) };
  }]),
];
