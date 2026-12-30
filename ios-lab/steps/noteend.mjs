// The end of a long note tapped: the keyboard comes, and now and then what stands still at the page's head (the bars) is left out of sight: WebKit
// has the page's glass (visualViewport) lower than the frame its bars stand in. How often, how it looks, and what puts it right.
import { nap } from '../tools/drive.mjs';
import { past, toHome } from './look.mjs';

const P = `const { S, live, back } = await import('/js/state.js'), { actions } = await import('/js/actions.js'), { api } = await import('/js/api.js'), { render } = await import('/js/app.js'); const nap = (ms) => new Promise((r) => setTimeout(r, ms)); const act = (a, d = {}) => { const b = document.createElement('button'); Object.assign(b.dataset, d); return actions[a](b); };`;
const CARET = `const root = document.querySelector('.ned'), s = getSelection(); let r = null, b = null; if (root && s.rangeCount && root.contains(s.anchorNode)) { b = s.anchorNode; while (b && b.parentNode !== root) b = b.parentNode; r = s.getRangeAt(0).getClientRects()[0] || b?.getBoundingClientRect(); }
  const bar = document.querySelector('.nt-bar')?.getBoundingClientRect(), hd = document.querySelector('header.top')?.getBoundingClientRect(), R = Math.round, under = Math.max(bar?.bottom ?? 0, hd?.bottom ?? 0);
  const seen = (e) => { if (!e) return null; const r = e.getBoundingClientRect(), y = r.top + r.height / 2; return y > visualViewport.offsetTop && y < visualViewport.offsetTop + visualViewport.height; };
  return { on: !!root && document.activeElement === root, caret: r && [R(r.top), R(r.bottom)], line: b ? [...root.children].indexOf(b) : null, bar: bar && [R(bar.top), R(bar.bottom)], head: hd && R(hd.bottom), h: innerHeight, vv: [R(visualViewport.offsetTop), R(visualViewport.height), visualViewport.scale], top: R(scrollY), head2: seen(document.querySelector('header.top')) && seen(document.querySelector('.nt-bar')), sight: !r ? null : r.top < under - 1 ? 'UNDER THE BAR' : r.bottom > innerHeight + 1 ? 'UNDER THE KEYBOARD' : 'yes' };`;
const SIDES = `return [...document.querySelectorAll('.ned > .nb')].map((b) => getComputedStyle(b).textAlign + (b.getAttribute('style') ? ' ' + b.getAttribute('style') : ''))`;
const LINES = `return [...document.querySelectorAll('.ned > .nb')].map((b) => (b.dataset.t + (b.dataset.done ? '+' : '') + ':' + b.textContent).slice(0, 40))`;
const WIDE = `const w = innerWidth; return [...document.querySelectorAll('.notespage *')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.left < -1 || r.right > w + 1); }).slice(0, 6).map((e) => e.className || e.tagName);`;
const lots = (n) => `${P} const body = Array.from({ length: ${n} }, (_, i) => ({ t: 'p', x: 'السطر ' + (i + 1).toLocaleString('ar') + ' من ملاحظة طويلة كُتبت لتُقرأ وتُكتب من وسطها ومن آخرها' + (i % 3 ? '' : '، وهذا السطر أطول من غيره حتى يأخذ سطرين أو أكثر على شاشة الهاتف') })); const n = await api('mynote_save', { body, folder: null }); S.notes = null; await act('notes'); await nap(900); return n.uid;`;
const open = (uid) => `${P} await act('noteopen', { k: 'n:${uid}' }); await nap(900); scrollTo(0, 0); await nap(200); return document.querySelectorAll('.ned > .nb').length;`;
const shutKeys = async (d) => { await d.js('document.activeElement?.blur(); return 1'); await nap(900); };
const tapLine = async (d, css, x = 0.5) => { const p = await d.js(`const e = document.querySelector(${JSON.stringify(css)}), r = e.getClientRects()[0]; return [r.left + r.width * ${x}, r.top + Math.min(14, r.height / 2), r.top, r.bottom]`); await d.tap(p[0], p[1]); return p.map(Math.round); };

const SEE = `const v = visualViewport, b = document.querySelector('.nt-bar')?.getBoundingClientRect(), R = Math.round; return { h: innerHeight, y: R(scrollY), off: R(v.offsetTop), pageTop: R(v.pageTop), vh: R(v.height), bar: b && R(b.top), doc: document.scrollingElement.scrollHeight, on: !!document.activeElement?.classList?.contains('ned') }`;
const REC = `const T0 = performance.now(), L = window.__ne = []; let last = '', on = true; const v = visualViewport, R = Math.round;
  const put = (w) => { const b = document.querySelector('.nt-bar')?.getBoundingClientRect(), t = [innerHeight, 'y' + R(scrollY), 'off' + R(v.offsetTop), 'vh' + R(v.height), 'bar' + (b ? R(b.top) : '-'), 'd' + document.scrollingElement.scrollHeight].join(' '); if (w === 'f' && t === last) return; last = t; L.push(R(performance.now() - T0) + ' ' + w + ' ' + t); };
  window.__neoff?.(); const tick = () => { if (!on) return; put('f'); requestAnimationFrame(tick); }; requestAnimationFrame(tick);
  const rs = () => put('RESIZE'), vs = () => put('vv scroll'), vr = () => put('vv resize'), sc = () => put('scroll'), ts = (e) => put(e.type); addEventListener('resize', rs); v.addEventListener('scroll', vs); v.addEventListener('resize', vr); addEventListener('scroll', sc); for (const k of ['touchstart', 'touchend', 'focusin']) addEventListener(k, ts, true);
  window.__neoff = () => { on = false; removeEventListener('resize', rs); v.removeEventListener('scroll', vs); v.removeEventListener('resize', vr); removeEventListener('scroll', sc); for (const k of ['touchstart', 'touchend', 'focusin']) removeEventListener(k, ts, true); }; return 1`;
const CURES = { 'the same place asked for': 'scrollTo(0, scrollY)', 'one px up': 'scrollTo(0, scrollY - 1)', 'up and back in the next frame': 'const y = scrollY; scrollTo(0, y - 1); requestAnimationFrame(() => scrollTo(0, y))', 'the bar drawn anew': `const b = document.querySelector('.nt-bar'); b.style.top = getComputedStyle(b).top; b.offsetHeight; requestAnimationFrame(() => { b.style.top = ''; })`, 'a line more in the page': `const i = document.createElement('i'); i.style.cssText = 'display:block;height:1px'; $app.append(i); setTimeout(() => i.remove(), 60)` };
const TIMES = +(process.env.TIMES || 10), BACK = +(process.env.BACK || 0);
let long = '';
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); await toHome(d); return d.js('return [innerWidth, innerHeight, document.body.className]'); }],
  ['a long note', async () => { long = await d.js(lots(60)); return d.js(open(long)); }],
  ['its end tapped, again and again', async () => {
    const names = Object.keys(CURES), out = []; let bad = 0;
    for (let i = 0; i < TIMES; i++) {
      await shutKeys(d); await d.js(`scrollTo(0, 1e6); return 1`); await nap(600); if (BACK) { await d.js(`scrollTo(0, scrollY - ${BACK}); return 1`); await nap(300); }
      await d.js(REC); await tapLine(d, '.ned > .nb:last-child', 0.9); await nap(1700); const a = await d.js(SEE), l = await d.js('window.__neoff?.(); return window.__ne.splice(0)');
      const wrong = Math.abs(a.off) > 1 || (a.bar != null && a.bar < 0); if (i < 2 || wrong) l.slice(0, 46).forEach((x) => console.log('     ' + x));
      if (!wrong) { out.push('right'); continue; }
      bad++; if (bad === 1) await d.shot('end-wrong'); const said = [`WRONG off ${a.off} bar ${a.bar}`];
      for (let k = 0; k < names.length; k++) { const n = names[(bad - 1 + k) % names.length]; await d.js(`const $app = document.getElementById('app'); ${CURES[n]}; return 1`); await nap(400); const c = await d.js(SEE); said.push(`${n}: off ${c.off} bar ${c.bar}`); if (Math.abs(c.off) <= 1 && c.bar >= 0) break; }
      if (bad === 1) await d.shot('end-cured'); out.push(said.join(' > ')); console.log('     ' + said.join(' > '));
    }
    return { bad, of: TIMES, out };
  }],
  ['as it was', async () => { await shutKeys(d); await d.js('window.__neoff?.(); return 1'); await toHome(d); return d.js(`${P} const m = await api('mynotes'); for (const n of m.notes) await api('mynote_delete', { uid: n.uid }); await api('mynotes_empty'); S.notes = null; return (await api('mynotes')).notes.length`); }],
];
