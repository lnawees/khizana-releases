// The page's process ended out of sight on an iPad: what size the page read again believes the screen has.
import { execSync } from 'node:child_process';
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const SIZE = `const r = (q) => { const e = document.querySelector(q); if (!e) return null; const b = e.getBoundingClientRect(); return [b.left, b.top, b.width, b.height].map(Math.round).join(' '); };
  return { inner: innerWidth + 'x' + innerHeight, outer: outerWidth + 'x' + outerHeight, screen: screen.width + 'x' + screen.height, vv: [visualViewport.width, visualViewport.height, visualViewport.scale, visualViewport.offsetLeft].join(' '), doc: document.documentElement.clientWidth + ' of ' + document.documentElement.scrollWidth, app: r('#app'), main: r('main'), paper: r('.paper'), sx: scrollX, ua: navigator.userAgent.slice(0, 60), born: Math.round(performance.timeOrigin), rot: matchMedia('(orientation: portrait)').matches, hidden: document.visibilityState };`;
const kill = () => { const p = execSync('pgrep -f "com.apple.WebKit.WebContent" || true', { encoding: 'utf8' }).trim().split('\n').filter(Boolean); if (p.length) execSync(`kill -9 ${p.join(' ')}`); return p.length; };
const READ = `const m = document.querySelector('.adprint .adp, .reader .paper, main'); return !!m && m.innerText.trim().length > 20`;
export default (d) => [
  ['before', async () => { await d.open(); await d.place(); await past(d); return d.js(SIZE); }],
  ['ended out of sight: its sizes there', async () => { await d.home(); await nap(2000); kill(); const seen = []; for (let i = 0; i < 8; i++) { await nap(700); try { seen.push(await d.js(SIZE, 1500)); } catch (e) { seen.push(String(e.message).slice(0, 60)); } } return seen; }],
  ['seen again', async () => { d.front(); await d.until(READ, 30e3); await nap(1500); await d.shot('seen'); return d.js(SIZE); }],
  ['turned and turned back', async () => { await d.turn('LANDSCAPE').catch((e) => console.log(`     ${e.message}`)); await nap(1200); await d.shot('side'); const a = await d.js(SIZE); await d.turn('PORTRAIT').catch((e) => console.log(`     ${e.message}`)); await nap(1200); await d.shot('up'); return [a, await d.js(SIZE)]; }],
];
