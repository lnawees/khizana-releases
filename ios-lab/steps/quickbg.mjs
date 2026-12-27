// A finger that lands on the dim while a book's window is still coming: is it told to its end, and if not, what took the touched thing away?
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const OPENER = 'main .hm-tile[data-act=homeklib]:not([data-id="3442"])', TARGET = '.overlay [data-act=netcardclose]';
const EARS = `if (!window.__b) { window.__b = []; const say = (k, x = '') => __b.push(Math.round(performance.now()) + ' ' + k + ' ' + x), nm = (e) => e?.closest?.('[data-act]')?.dataset.act || e?.className || e?.nodeName; window.__say = say;
  let el = null;
  for (const k of ['pointerdown', 'pointerup', 'pointercancel', 'touchstart', 'touchend', 'touchcancel', 'mousedown', 'mouseup', 'click']) window.addEventListener(k, (e) => { if (window.__mute) return; say(k, nm(e.target)); if (k === 'touchstart') { el = e.target; for (const q of ['touchend', 'touchcancel']) el.addEventListener(q, () => say('its own ' + q, el.isConnected ? '' : 'gone from the page'), { once: true }); } }, true);
  new MutationObserver((l) => { if (el && !el.isConnected) { say('TAKEN AWAY', nm(el)); el = null; } const n = l.reduce((a, m) => a + m.addedNodes.length + m.removedNodes.length, 0); if (n) say('drawn', n); }).observe(document.querySelector('#app') || document.body, { childList: true });
  window.addEventListener('click', (e) => { if (window.__hush) { e.stopPropagation(); e.preventDefault(); } }, true); } return document.querySelector('#app') ? 'app' : 'body'`;
const SHUT = `const { S } = await import('/js/state.js'); window.__hush = false; S.dialog = null; S.netCard = null; (await import('/js/app.js')).render(); return 1`;
export default (d) => [
  ['home', async () => { await d.open(); await d.place(); await past(d); await nap(1500); return d.js(EARS); }],
  ['a finger on what comes', async () => {
    const go = `const b = [...document.querySelectorAll(${JSON.stringify(OPENER)})].find((x) => x.getClientRects().length); `;
    await d.where(OPENER, '', 25e3); await d.js(`${go} b.click(); return 1`); await nap(1800); const B = await d.where(TARGET); await d.js(SHUT); await nap(1200);
    const out = []; let lead = 300;
    for (let i = 0; i < 14; i++) {
      const wait = Math.max(0, lead - (60 + (i % 7) * 30));
      await d.js(`${go} __b.length = 0; window.__asked = performance.now(); setTimeout(() => { __say('OPENED'); window.__at = performance.now(); __mute = true; b.click(); __mute = false; __hush = true; __say('opened, in'); }, ${wait}); return 1`);
      await d.tap(B.x, B.y); await nap(1300);
      const r = await d.js('return { l: __b.splice(0), at: Math.round(__at), asked: Math.round(__asked) }'), t = r.l.find((x) => / touchstart /.test(x));
      if (t) lead = Math.round((lead + (+t.split(' ')[0] - r.asked)) / 2);
      out.push(r.l.map((x) => { const [n, ...w] = x.split(' '); return `${n - r.at} ${w.join(' ')}`; }).join(' | ')); await d.js(SHUT); await nap(900);
    }
    return '\n     ' + out.join('\n     ');
  }],
];
