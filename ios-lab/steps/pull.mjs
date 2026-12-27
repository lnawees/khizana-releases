// A finger pulls the page down onto the keyboard, slowly, stops half way, goes on, or goes back up: filmed (what is seen between the page's foot and
// the keyboard), and what the page is told meanwhile.
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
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


const film = async (d, name, move) => {
  const f = path.join(d.out, `${d.kind}-${name}.mp4`), p = spawn('xcrun', ['simctl', 'io', d.udid, 'recordVideo', '--codec=h264', '--force', f], { stdio: 'ignore' });
  await nap(1800); await move(); await nap(1800); p.kill('SIGINT'); await new Promise((r) => { p.on('exit', r); setTimeout(r, 60e3); });
  execFileSync('avconvert', ['--preset', 'Preset1280x720', '--source', f, '--output', f.replace('.mp4', '-small.mp4'), '--replace'], { stdio: 'ignore' }); fs.rmSync(f); return fs.statSync(f.replace('.mp4', '-small.mp4')).size;
};
const REC = `const T0 = performance.now(), L = window.__tk = []; let last = '';
  const caret = () => { const s = getSelection(); if (!s.rangeCount) return null; const r = s.getRangeAt(0).getClientRects()[0]; return r ? [Math.round(r.top), Math.round(r.bottom)] : null; };
  const put = (w) => { const t = w + ' ' + [innerWidth, innerHeight, Math.round(scrollY), 'c' + caret(), document.activeElement?.className?.slice?.(0, 12)].join(' '); if (w === 'f' && t === last) return; if (w === 'f') last = t; L.push(Math.round(performance.now() - T0) + ' ' + t); };
  window.__tkoff?.(); let on = true; const tick = () => { if (!on) return; put('f'); requestAnimationFrame(tick); }; requestAnimationFrame(tick);
  const rs = () => put('RESIZE'); addEventListener('resize', rs); window.__tkoff = () => { on = false; removeEventListener('resize', rs); }; return 1`;
const TELL = `const l = window.__tk.splice(0); return l.length > 60 ? [...l.slice(0, 30), '… ' + l.length, ...l.slice(-30)] : l`;
let long = '';
const onLine = async (d) => { await d.js('scrollTo(0, 1500); return 1'); await nap(600); const k = await d.js(`const l = [...document.querySelectorAll('.ned > .nb')], i = l.findIndex((b) => b.getBoundingClientRect().top > innerHeight * 0.3); return i + 1`); await tapLine(d, `.ned > .nb:nth-child(${k})`); await nap(1800); };
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); await toHome(d); return d.js('return [innerWidth, innerHeight, document.body.className]'); }],
  ['a long note, a line in its middle', async () => { long = await d.js(lots(60)); await d.js(open(long)); await onLine(d); await d.js(REC); return d.js(CARET); }],
  ['pulled down slowly to the foot of the screen: filmed', async () => { const [x, h] = await d.js('return [innerWidth / 2, innerHeight]'); const n = await film(d, 'pull-down', () => d.draw([[x, h * 0.6], [x, h - 6, 700], [x, h + 90, 700], [x, h + 230, 900]], 60)); (await d.js(TELL)).forEach((l) => console.log('     ' + l)); return [n, await d.js(CARET)]; }],
  ['pulled half way and back up: it stays', async () => { await onLine(d); await d.js(TELL); const [x, h] = await d.js('return [innerWidth / 2, innerHeight]'); const n = await film(d, 'pull-back', () => d.draw([[x, h * 0.6], [x, h - 6, 600], [x, h + 110, 700], [x, h - 40, 700], [x, h * 0.6, 500]], 60)); (await d.js(TELL)).forEach((l) => console.log('     ' + l)); return [n, await d.js(CARET)]; }],
  ['as it was', async () => { await shutKeys(d); await d.js('window.__tkoff?.(); return 1'); await toHome(d); return d.js(`${P} const m = await api('mynotes'); for (const n of m.notes) await api('mynote_delete', { uid: n.uid }); await api('mynotes_empty'); S.notes = null; return (await api('mynotes')).notes.length`); }],
];
