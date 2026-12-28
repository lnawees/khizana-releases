// UPD-12, FST-6: a brand-new user: the welcome, the five pages of «تعرّف على تطبيق خزانة», and nothing told as new.
import { nap } from '../tools/drive.mjs';
import { fresh } from './look.mjs';
const G = `const d = document.querySelector('.dialog'); return { kick: document.querySelector('.gd-kicker')?.innerText || '', t: d?.querySelector('h2, .gd-t')?.innerText || '', lines: d?.innerText.replace(/\\s+/g, ' ').slice(0, 260), pic: (() => { const m = d?.querySelector('img'); return m && [m.getAttribute('src'), m.naturalWidth]; })() }`;
export default (d) => [
  ['the welcome', async () => { await fresh(d); await d.until('return !!document.querySelector("[data-in=welname]")', 60e3, 100); await d.place(); await nap(900); await d.shot('welcome'); await d.tapOn('[data-in=welname]'); await nap(1000); await d.type('قارئ'); await nap(400); await d.tapOn('[data-act=welgo]'); return 1; }],
  ['the pages after it', async () => { await d.until(`return !!document.querySelector('.gd-kicker')`, 15e3); await nap(900); const seen = []; for (let i = 0; i < 8; i++) { const g = await d.js(G); if (!g.kick) break; seen.push(g); await d.shot(`intro-${i + 1}`); await d.tapOn('.gd-next'); await nap(900); } return { n: seen.length, seen }; }],
  ['then', async () => { await nap(1500); console.log(`     asked: ${await d.allow(6e3)}`); await nap(900); await d.shot('after'); return d.js(`return { fresh: document.body.innerText.includes('ما الجديد'), dialog: document.querySelector('.dialog')?.innerText.slice(0, 100) || '', tip: document.querySelector('.fst-layer')?.innerText.slice(0, 120) || '', newest: [...document.querySelectorAll('.newtxt, .badge, .news-dot')].map((e) => e.innerText).slice(0, 5) }`); }],
];
