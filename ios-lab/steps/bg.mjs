// Downloads with Khizana out of sight, and once it is back; a file shared with Khizana; a link that starts it.
import fs from 'node:fs';
import path from 'node:path';
import { nap } from '../tools/drive.mjs';
import { LOOK, past, toHome } from './look.mjs';

const N = `const { api } = await import('/js/api.js'); return (await api('books')).length`;
const OV = `return [...document.querySelectorAll('.overlay')].map((e) => e.innerText.replace(/\\s+/g, ' ').slice(0, 200)).join(' | ')`;
export default (d) => [
  ['home', async () => { await d.open(); await d.place(); await past(d); return d.js(N); }],
  ['a bundle of 31 books', async () => { await d.tapOn('[data-act=allbooks]'); await nap(2500); await d.tapOn('main [data-act*=bundle]', 'أصول فقه الشيعة'); await nap(1500); await d.shot('bundle'); await d.tapOn('[data-act=dobundle]', 'نزّل'); await nap(2500); return [await d.js(OV), await d.js(N)]; }],
  ['out of sight for 25 s', async () => { const t = Date.now(); await d.home(); await nap(2500); await d.shot('away'); await nap(22e3); d.front(); await nap(700); const n = await d.js(N, 20e3); return [n, Date.now() - t]; }],
  ['out of sight for 60 s', async () => { const a = await d.js(N); await d.home(); await nap(60e3); d.front(); await nap(400); const b = await d.js(N, 20e3); await d.shot('back'); await nap(15e3); return [a, b, await d.js(N)]; }],
  ['until all are here', async () => { const t = Date.now(); let n = 0, was = -1, same = Date.now(); for (;;) { n = await d.js(N); if (n !== was) { was = n; same = Date.now(); } if (Date.now() - same > 15e3 || Date.now() - t > 90e3) break; await nap(1000); } await d.shot('done'); return [n, Date.now() - t]; }],
  ['a link starts Khizana', async () => { try { d.sim('terminate', '$', 'org.khizanalibrary.app'); } catch { /* not on */ } await nap(1500); d.sim('openurl', '$', 'khizana://book/31/2/45'); const q = await d.allow(6e3), t = Date.now(); await d.until(`return !!document.querySelector('.reader [data-keep=main]')?.innerText.trim()`, 40e3, 150); const ms = Date.now() - t; await nap(1500); await d.shot('link'); return [q, ms, await d.js(`return document.querySelector('[data-act=gotodlg]')?.innerText + ' | ' + document.querySelector('.reader')?.innerText.replace(/\\s+/g, ' ').slice(0, 120)`)]; }],
  ['a link while it is open', async () => { d.sim('openurl', '$', 'khizana://book/10004'); await d.allow(6e3); await d.until(`return document.querySelector('.overlay')?.innerText.includes('البحث')`, 20e3); await nap(900); await d.shot('link-window'); return d.js(OV); }],
];
