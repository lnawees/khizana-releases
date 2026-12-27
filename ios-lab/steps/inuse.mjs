// The page, or Khizana itself, ended in the reader's own hands (a device out of memory): it comes back where it was, for what is open is kept each time
// it rests; but not where it was ended within seconds of its beginning, for that place may be what ends it (PLAT-17).
import { execSync } from 'node:child_process';
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const APP = 'org.khizanalibrary.app';
const AT = `const { S } = await import('/js/state.js'); const m = document.querySelector('.reader [data-keep=main]'), a = m?.querySelector('article[data-pidx="' + S.reader?.idx + '"]'); return { run: window.KHIZANA_RUN, born: Math.round(performance.timeOrigin), view: S.view, list: S.view === 'library' && !!S.libList, idx: S.view === 'reader' ? S.reader?.idx : null, dy: S.view === 'reader' && a ? Math.round(a.getBoundingClientRect().top) : null, y: S.view === 'reader' ? 0 : Math.round(scrollY), trail: S.history.map((h) => h.label), stood: Math.round(performance.now()) }`;
const BEGUN = `return (document.querySelector('main')?.innerText || '').trim().length > 5`;
const kill = () => { const p = execSync('pgrep -f "com.apple.WebKit.WebContent" || true', { encoding: 'utf8' }).trim().split('\n').filter(Boolean); if (p.length) execSync(`kill -9 ${p.join(' ')}`); return p.length; };
const act = (d, name) => d.js(`const { actions } = await import('/js/actions.js'); await actions[${JSON.stringify(name)}](document.createElement('button')); return 1`);
const same = (a, b) => a.view === b.view && a.list === b.list && a.idx === b.idx && Math.abs((a.dy ?? 0) - (b.dy ?? 0)) <= 3 && Math.abs(a.y - b.y) <= 3 && a.trail.join() === b.trail.join();
const sound = async (d) => { for (let i = 0; i < 40; i++) { const at = await d.js(AT); if (at.stood > 11000) { await nap(1200); return d.js(AT); } await nap(500); } throw new Error('it never stood long enough'); };
const again = async (d, was) => { const t = Date.now(); await nap(700); await d.until(`${'' /* the page begun anew, with something on it */}if (Math.round(performance.timeOrigin) === ${was.born}) return false; ${BEGUN}`, 40e3, 60); const ms = Date.now() - t; await nap(3000); return { ms, at: await d.js(AT) }; };
export default (d) => [
  ['a book from كتبي', async () => { await d.open(); console.log(`     asked: ${await d.allow(6e3)}`); await d.place(); await past(d); await act(d, 'home').catch(() => {}); await act(d, 'mybooks'); await nap(900); await d.tapOn('main [data-act=open]'); await nap(2500); const [w, h] = await d.js('return [innerWidth, innerHeight]'); for (let i = 0; i < 2; i++) { await d.draw([[w / 2, h * 0.75], [w / 2 + 3, h * 0.3, 130]]); await nap(2600); } return d.js(AT); }],
  ['its page ended as it is read', async () => { const was = await sound(d); if (!kill()) throw new Error('no page'); const r = await again(d, was); await d.shot('page'); if (!same(was, r.at)) throw new Error(JSON.stringify({ was, ...r })); return { was, ...r }; }],
  ['ended again within seconds: the home page', async () => { const was = await d.js(AT); if (!kill()) throw new Error('no page'); const r = await again(d, was); await d.shot('home'); if (was.stood > 8000) return { late: was.stood, ...r }; if (r.at.view !== 'library' || r.at.list) throw new Error(JSON.stringify({ was, ...r })); return { was, ...r }; }],
  ['ended, and once more before it stands there again: the home page', async () => {
    await d.place(); await act(d, 'mybooks'); await nap(900); await d.tapOn('main [data-act=open]'); await nap(2500); const was = await sound(d); if (was.view !== 'reader') throw new Error(JSON.stringify(was));
    kill(); let once = 0; for (let i = 0; i < 200 && !once; i++) { await nap(60); once = await d.js(`return window.KHIZANA_RUN && Math.round(performance.timeOrigin) !== ${was.born} ? Math.round(performance.timeOrigin) : 0`, 3e3).catch(() => 0); }
    if (!once) throw new Error('its page never began again'); const old = await d.js('return Math.round(performance.now())', 3e3).catch(() => -1); kill(); const r = await again(d, { born: once }); await d.shot('twice');
    if (old < 2500 && (r.at.view !== 'library' || r.at.list)) throw new Error(JSON.stringify({ was, old, ...r })); return { old, ...r };
  }],
  ['كتبي, down it, Khizana itself ended as it is seen', async () => { await d.place(); await act(d, 'mybooks'); await nap(900); const [w, h] = await d.js('return [innerWidth, innerHeight]'); await d.draw([[w / 2, h * 0.75], [w / 2 + 3, h * 0.45, 400]], 200); await nap(2600); const was = await sound(d); d.sim('terminate', '$', APP); await nap(1500); d.front(); const r = await again(d, was); await d.shot('program'); if (!same(was, r.at)) throw new Error(JSON.stringify({ was, ...r })); return { was, ...r }; }],
];
