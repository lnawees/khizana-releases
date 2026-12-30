// A long note written while the device is turned: what the page is told, when, and where the line stands meanwhile (frame by frame).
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


const REC = `const T0 = performance.now(), L = window.__tk = []; let last = '';
  const caret = () => { const s = getSelection(); if (!s.rangeCount) return null; const r = s.getRangeAt(0).getClientRects()[0]; return r ? [Math.round(r.top), Math.round(r.bottom)] : null; };
  const put = (w) => { const t = w + ' ' + [innerWidth, innerHeight, Math.round(scrollY), 'c' + caret(), 'd' + document.scrollingElement.scrollHeight, 'ch' + document.documentElement.clientHeight, document.activeElement?.className?.slice?.(0, 12)].join(' '); if (w === 'f' && t === last) return; if (w === 'f') last = t; L.push(Math.round(performance.now() - T0) + ' ' + t); };
  window.__tkoff?.(); let on = true; const tick = () => { if (!on) return; put('f'); requestAnimationFrame(tick); }; requestAnimationFrame(tick);
  const rs = () => put('RESIZE'), ro = new ResizeObserver((a) => put('RO ' + a.map((x) => x.target.id || x.target.tagName).join('+'))); ro.observe(document.documentElement); ro.observe(document.getElementById('app')); addEventListener('resize', rs);
  window.__tkoff = () => { on = false; ro.disconnect(); removeEventListener('resize', rs); }; return 1`;
const TELL = `const l = window.__tk.splice(0); return l`;
let long = '';
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); await toHome(d); return d.js('return [innerWidth, innerHeight, document.body.className]'); }],
  ['a long note, a line in its middle', async () => { long = await d.js(lots(60)); await d.js(open(long)); await d.js('scrollTo(0, 1500); return 1'); await nap(600); const k = await d.js(`const l = [...document.querySelectorAll('.ned > .nb')], i = l.findLastIndex((b) => b.getBoundingClientRect().bottom < innerHeight - 30); return i + 1`); await d.js(REC); await tapLine(d, `.ned > .nb:nth-child(${k})`); await nap(2000); const l = await d.js(TELL); l.forEach((x) => console.log('     ' + x)); return d.js(CARET); }],
  ['on its side', async () => { await d.turn('LANDSCAPE'); await nap(1800); const l = await d.js(TELL); l.forEach((x) => console.log('     ' + x)); return d.js(CARET); }],
  ['upright', async () => { await d.turn('PORTRAIT'); await nap(1800); const l = await d.js(TELL); l.forEach((x) => console.log('     ' + x)); return d.js(CARET); }],
  ['a letter typed', async () => { await d.type('م'); await nap(900); const l = await d.js(TELL); l.forEach((x) => console.log('     ' + x)); return d.js(CARET); }],
  ['on its side and upright once more', async () => { await d.turn('LANDSCAPE'); await nap(1800); const a = await d.js(CARET); await d.js(TELL); await d.turn('PORTRAIT'); await nap(1800); const l = await d.js(TELL); l.forEach((x) => console.log('     ' + x)); return [a, await d.js(CARET)]; }],
  ['as it was', async () => { await shutKeys(d); await d.js('window.__tkoff?.(); return 1'); await toHome(d); return d.js(`${P} const m = await api('mynotes'); for (const n of m.notes) await api('mynote_delete', { uid: n.uid }); await api('mynotes_empty'); S.notes = null; return (await api('mynotes')).notes.length`); }],
];
