// The windows on a phone: a book left stays open, its page flies into the count (filmed); the count's grid; back into it; closed.
import { spawn } from 'node:child_process';
import path from 'node:path';
import { nap } from '../tools/drive.mjs';
import { toBook } from './reader.mjs';

const V = `const { S } = await import('/js/state.js'); return [S.view, document.querySelector('.ab-wins')?.innerText.trim(), document.documentElement.className, [...document.querySelectorAll('.overlay, .wsheet, .toast')].map((e) => e.className + ': ' + e.innerText.replace(/\\s+/g, ' ').slice(0, 160))]`;
export const film = async (d, name, f) => {
  if (d.local) return f();
  const p = spawn('xcrun', ['simctl', 'io', d.udid, 'recordVideo', '--codec=h264', '--force', path.join(d.out, `${d.kind}-${name}.mp4`)], { stdio: 'ignore' });
  await nap(1500); const v = await f(); await nap(1500);
  p.kill('SIGINT'); await new Promise((r) => { p.on('exit', r); setTimeout(r, 60e3); });
  return v;
};
export default (d) => [
  ['a book', () => toBook(d)],
  ['left by «رجوع»', () => film(d, 'fold', async () => { await d.tapOn('[data-act=back]'); await nap(1200); const a = await d.js(V); const k = await d.js(`return [...document.querySelectorAll('.overlay [data-act]')].map((e) => e.dataset.act + ':' + e.innerText.trim())`); const keep = k.find((x) => /أبق|إبقاء|نعم/.test(x)); if (keep) { await d.tapOn(`.overlay [data-act=${keep.split(':')[0]}]`, keep.split(':')[1]); await nap(1600); } return [a, k, await d.js(V)]; })],
  ['the count', async () => { await d.shot('left'); await d.tapOn('.ab-wins'); await nap(1100); await d.shot('grid'); return d.js(V); }],
  ['back into the book', async () => { const c = await d.js(`return [...document.querySelectorAll('.wsheet [data-act], .wsheet .wcard')].map((e) => (e.dataset.act || e.className) + ':' + e.innerText.replace(/\\s+/g, ' ').trim().slice(0, 40)).slice(0, 12)`); await d.tapOn('.wsheet .wcard:not(.on) [data-act=winto]'); await nap(1600); await d.shot('again'); return [c, await d.js(V)]; }],
  ['closed by its ✕', async () => { if (!(await d.js(`return document.body.classList.contains('mbars')`))) { await d.tap(200, 420); await nap(700); } await d.tapOn('[data-act=closebook]'); await nap(1400); await d.shot('closed'); return d.js(V); }],
];
