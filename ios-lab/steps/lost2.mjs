// A tap soon after typing that the page never hears of (lost.mjs, an iPhone with iOS 26.5): where does it go?  (a build with NOTES=touch: the app
// itself tells of every finger.)  WAYS: a shelf's name; a bare box and a bare button of the lab's own in the page.  WAITS: after the last letter.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const WAITS = (process.env.WAITS || '200,400,600,700,800,1000,1300').split(',').map(Number), WAYS = (process.env.WAYS || 'shelf,bare').split(','), TIMES = +(process.env.TIMES || 2);
const act = (d, name) => d.js(`const { actions } = await import('/js/actions.js'); await actions.${name}(document.createElement('b')); return 1`);
const EARS = `if (!window.__l) { window.__l = []; for (const k of ['touchstart', 'touchend', 'touchcancel', 'pointerdown', 'pointercancel', 'click', 'mousedown', 'gesturestart', 'beforeinput', 'input', 'compositionstart', 'compositionend']) window.addEventListener(k, (e) => __l.push([Math.round(performance.now()), k]), true); } __l.length = 0; return Math.round(performance.now())`;
const said = (d, from) => { try { return d.sim('spawn', '$', 'log', 'show', '--start', from, '--style', 'compact', '--predicate', 'eventMessage CONTAINS "KZE"').split('\n').filter((l) => l.includes('KZE')).map((l) => `       ${l.slice(11, 23)} ${l.slice(l.indexOf('KZE') + 4)}`).join('\n'); } catch (e) { return String(e).slice(0, 300); } };
const stamp = () => { const t = new Date(), z = (n) => String(n).padStart(2, '0'); return `${t.getFullYear()}-${z(t.getMonth() + 1)}-${z(t.getDate())} ${z(t.getHours())}:${z(t.getMinutes())}:${z(t.getSeconds())}`; };
let told = 0;
export default (d) => [
  ['home', async () => { await d.open(); await d.place(); await past(d); await nap(800); return d.off; }],
  ...WAYS.map((way) => [way, async () => {
    const heard = [];
    for (let i = 0; i < TIMES; i++) for (const w of WAITS) {
      await d.js(`const { S } = await import('/js/state.js'); document.activeElement?.blur(); document.querySelector('#labbox')?.remove(); S.welcome = null; if (S.dialog || document.querySelector('.welgo')) { S.dialog = null; (await import('/js/app.js')).render(); } return 1`); await nap(1100);
      if (way === 'shelf') { await act(d, 'newshelf'); await nap(1400); } else if (way === 'welcome') {
        // (the first start's window: its button is heard, and does nothing here)
        await d.js(`const { S } = await import('/js/state.js'); S.welcome = { name: '', title: '', other: false }; (await import('/js/app.js')).render(); if (!window.__nogo) { window.__nogo = 1; window.addEventListener('click', (e) => { if (e.target.closest?.('.welgo')) e.stopPropagation(); }, true); } return 1`); await nap(500); await d.tapOn('[data-in=welname]'); await nap(1500); } else {
        await d.js(`const b = document.createElement('div'); b.id = 'labbox'; b.style.cssText = 'position:fixed;inset:0;background:#fff;z-index:99999'; b.innerHTML = '<input style="position:absolute;left:20px;bottom:90px;width:300px;height:40px;font-size:18px;border:1px solid"><button style="position:absolute;left:40px;bottom:20px;width:90px;height:40px">x</button>'; document.body.append(b); return 1`); await nap(300); await d.tapOn('#labbox input'); await nap(1400); }
      const css = { shelf: '.overlay [data-act=closedialog]', welcome: '.welgo' }[way] || '#labbox button', p = await d.where(css);
      const at = stamp(), t0 = await d.js(EARS), type0 = Date.now(); await d.type(i % 2 ? 'كتب الفقه' : 'abc def'); const typed = Date.now() - type0; await nap(w); const q = await d.where(css); await d.tap(q.x, q.y); await nap(900);
      const l = await d.js('return __l'), ok = l.some((x) => x[1] === 'touchstart');
      heard.push(`${w}:${ok ? (l.some((x) => x[1] === 'click') ? 1 : 'heard, no click') : 0}`);
      if ((!ok && told < 4) || told < 1) { told++; console.log(`  -- ${way} ${i} ${w}: ${ok ? 'heard' : 'LOST'}; typing took ${typed}; the place before ${Math.round(p.y + d.off.y)}, after ${Math.round(q.y + d.off.y)}; ${l.map((x) => `${x[0] - t0} ${x[1]}`).join(', ')}\n${said(d, at)}`); }
      if (!ok) await d.shot(`${way}-${i}-${w}-lost`);
    }
    return heard.join(' '); }]),
];
