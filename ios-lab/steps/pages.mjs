// Every page of the program, looked at.
import { nap } from '../tools/drive.mjs';
import { past, toHome } from './look.mjs';

const OFF = `const out = []; for (const e of document.querySelectorAll('button, a, input, h1, h2, h3, p')) { const r = e.getBoundingClientRect(); if (r.width > 2 && r.height > 2 && r.top >= 0 && r.top < innerHeight && (r.left < -1 || r.right > innerWidth + 1) && !e.closest('.hrow, .drawer, nav') && getComputedStyle(e).visibility !== 'hidden') out.push((e.innerText || e.className).slice(0, 30) + ' ' + Math.round(r.left) + '…' + Math.round(r.right)); } return { off: out.slice(0, 8), wide: document.documentElement.scrollWidth - innerWidth, top: Math.round(scrollY) };`;
const go = (d, name, css, words = '', wait = 1500) => [name, async () => { if (await d.js(`return innerWidth < 840`)) { await toHome(d); await d.js('scrollTo(0, 0)'); await nap(200); await d.tapOn('[data-act=drawer]'); await nap(800); } await d.tapOn(css, words); await nap(wait); await d.shot(name.replace(/ /g, '-')); return d.js(OFF); }];
export default (d) => [
  ['home', async () => { await d.open(); await d.place(); await past(d); const l = await d.js(`return [...document.querySelectorAll('nav [data-act], .drawer [data-act], .rail [data-act]')].map((e) => e.dataset.act + ':' + (e.innerText || '').trim().slice(0, 24))`); await d.shot('home'); return l; }],
  go(d, 'mybooks', '[data-act=mybooks]'),
  go(d, 'books', 'nav [data-act=klib], .drawer [data-act=klib], .rail [data-act=klib]', '', 2500),
  go(d, 'notes', '[data-act=allnotes], [data-act=notes]'),
  go(d, 'tools', '[data-act=soon]', 'الأدوات العلمية', 2200),
  go(d, 'libraries', '[data-act=soon]', 'المكتبات', 2200),
  go(d, 'more', '[data-act=soon]', 'المزيد', 1500),
  go(d, 'downloads', '[data-act=downloads]'),
  go(d, 'add', '[data-act=add]'),
  go(d, 'news', '[data-act=news], [data-act=inbox]'),
  go(d, 'settings', '[data-act=settings]'),
  ['settings to its end', async () => { const [w, h] = await d.js('return [innerWidth, innerHeight]'); for (let i = 0; i < 6; i++) { await d.draw([[w / 2, h * 0.8], [w / 2, h * 0.2, 110]]); await nap(350); } await nap(1500); await d.shot('settings-end'); return d.js(OFF); }],
];
