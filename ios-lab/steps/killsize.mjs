// The page's process ended out of sight on an iPad held upright: what size the page read again believes the screen has, and the
// words it stands at. `A`: read again as soon as Khizana is seen (as it was); `B`: as it is now (notes.py «size»).
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import { nap } from '../tools/drive.mjs';

const AT = `const { S } = await import('/js/state.js'); const m = document.querySelector('.reader [data-keep=main]'), a = m?.querySelector('article[data-pidx="' + S.reader?.idx + '"]'), r = document.querySelector('#app').getBoundingClientRect();
  return { inner: innerWidth + 'x' + innerHeight, doc: document.documentElement.clientWidth, app: Math.round(r.width), view: S.view, idx: S.reader?.idx, dy: a ? Math.round(a.getBoundingClientRect().top - m.getBoundingClientRect().top) : null, born: Math.round(performance.timeOrigin) % 1e7, vis: document.visibilityState };`;
const kill = () => { const p = execSync('pgrep -f "com.apple.WebKit.WebContent" || true', { encoding: 'utf8' }).trim().split('\n').filter(Boolean); if (p.length) execSync(`kill -9 ${p.join(' ')}`); return p.length; };
const READ = `const m = document.querySelector('.adprint .adp, .reader .paper, main'); return !!m && m.innerText.trim().length > 20`;
const said = (d, from) => { try { return d.sim('spawn', '$', 'log', 'show', '--start', from, '--style', 'compact', '--predicate', 'eventMessage CONTAINS "KZE"').split('\n').filter((l) => l.includes('KZE')).map((l) => `       ${l.slice(11, 23)} ${l.slice(l.indexOf('KZE') + 4)}`).join('\n'); } catch (e) { return String(e.message).slice(0, 200); } };
const now = () => { const t = new Date(); const p = (n) => String(n).padStart(2, '0'); return `${t.getFullYear()}-${p(t.getMonth() + 1)}-${p(t.getDate())} ${p(t.getHours())}:${p(t.getMinutes())}:${p(t.getSeconds())}`; };
export default (d) => [['A', 700], ['B', 700], ['A', 1300], ['B', 1300], ['A', 1900], ['B', 1900], ['B', 2400]].map(([v, ms], i) => [`${v}${i}, ended ${ms} ms after`, async () => {
  if (!i) { await d.open(); await d.turn('PORTRAIT').catch((e) => console.log(`     ${e.message}`)); }
  await d.open({ args: ['-kzv', v] }); await d.until(READ, 40e3); await nap(1200);
  await d.js(`const { S } = await import('/js/state.js'), R = await import('/js/reader.js'); await R.openBook(S.books[0].id, 0, 40, null, { into: 400 }); return 1`); await nap(1500);
  const was = await d.js(AT), from = now(), log = `/tmp/page-${d.kind}.log`, n = fs.readFileSync(log, 'utf8').length;
  await d.home(); await nap(ms); const k = kill(); await nap(2500); d.front(); const t = Date.now(); await nap(500);
  await d.until(READ, 30e3, 100); const took = Date.now() - t; const first = await d.js(AT); await nap(2500); await d.shot(`${v}${i}`); const at = await d.js(AT);
  console.log(`${said(d, from)}\n${fs.readFileSync(log, 'utf8').slice(n).trim().split('\n').map((l) => `       ${l.replace(/"Mozilla[^"]*",/, '').slice(0, 420)}`).join('\n')}`);
  const r = JSON.stringify({ killed: k, took, was, first, at });
  if (at.doc !== was.doc || at.idx !== was.idx || Math.abs(at.dy - was.dy) > 14) throw new Error(r);
  return r;
}]);
