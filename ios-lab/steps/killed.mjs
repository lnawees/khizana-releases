// The page's own process ended by the system (it does so to an app out of sight when it needs the room): Khizana's page comes back.
import { execSync } from 'node:child_process';
import { nap } from '../tools/drive.mjs';
import { toBook } from './reader.mjs';

const AT = `const { S } = await import('/js/state.js'); return { view: S.view, book: S.reader?.detail?.summary?.title || null, idx: S.reader?.idx ?? null, wins: S.wins?.list?.length ?? null, words: (document.querySelector('main')?.innerText || '').replace(/\\s+/g, ' ').slice(0, 80), born: Math.round(performance.timeOrigin) };`;
const kill = () => { const p = execSync('pgrep -f "com.apple.WebKit.WebContent" || true', { encoding: 'utf8' }).trim().split('\n').filter(Boolean); if (p.length) execSync(`kill -9 ${p.join(' ')}`); return p.length; };
export default (d) => [
  ['a book', async () => { await toBook(d); await d.draw([[200, 620], [205, 260, 110]]); await nap(1800); return d.js(AT); }],
  ['ended while it is seen', async () => { const n = kill(); await nap(500); const t = Date.now(); await d.until(`return document.querySelector('main')?.innerText.trim().length > 20`, 30e3); const ms = Date.now() - t; await nap(1500); await d.shot('back'); return { ended: n, ms, at: await d.js(AT) }; }],
  ['ended out of sight, then seen again', async () => { await toBook(d); const a = await d.js(AT); await d.home(); await nap(2500); const n = kill(); await nap(2500); d.front(); const t = Date.now(); await nap(400); await d.shot('front'); await d.until(`return document.querySelector('main')?.innerText.trim().length > 20`, 30e3); const ms = Date.now() - t; await nap(1500); await d.shot('back-again'); return { was: a, ended: n, ms, at: await d.js(AT) }; }],
  ['and it answers a finger', async () => { await d.place(); const [w, h] = await d.js('return [innerWidth, innerHeight]'); await d.draw([[w / 2, h * 0.7], [w / 2 + 3, h * 0.3, 140]]); await nap(1500); return d.js(AT); }],
];
