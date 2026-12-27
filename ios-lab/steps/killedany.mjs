// The page ended by the system while Khizana is out of sight, whatever stood on the screen: it comes back as it stood (PLAT-17): a page of the program and
// how far down it, a search, the dictionaries, «المطبعة» with its file, the mushaf, a book with its PDF beside it.
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const DOC = process.env.DOC || `${process.env.KZ || '/home/user/khizana'}/core/tests/fixtures/press/plain.txt`;
const act = (d, name, ds = {}) => d.js(`const { actions } = await import('/js/actions.js'); const el = document.createElement('button'); Object.assign(el.dataset, ${JSON.stringify(ds)}); await actions[${JSON.stringify(name)}](el); return 1`);
const AT = `const { S } = await import('/js/state.js'), P = S.press; return { born: Math.round(performance.timeOrigin), view: S.view, list: S.view === 'library' && S.libList, soon: S.view === 'soon' && S.soon, q: S.view === 'results' ? S.results?.q : S.view === 'lexicon' ? document.querySelector('[data-in=lexq]')?.value : '', book: S.view === 'reader' ? [S.reader?.detail?.summary?.id, S.reader?.idx, !!S.reader?.qt, document.body.classList.contains('pdf-open')] : null, press: S.view === 'press' && P?.doc ? [P.step, P.full, P.piece, P.meta.title, P.at] : null, y: Math.round(scrollY) }`;
const kill = () => { const p = execSync('pgrep -f "com.apple.WebKit.WebContent" || true', { encoding: 'utf8' }).trim().split('\n').filter(Boolean); if (p.length) execSync(`kill -9 ${p.join(' ')}`); return p.length; };
async function away(d, name, by = 2) {
  let was = await d.js(AT); for (let i = 0; i < 12; i++) { await nap(400); const at = await d.js(AT), rests = at.y === was.y; was = at; if (rests) break; }
  await d.home(); await nap(1800); const n = kill(); await nap(1500); d.front(); const t = Date.now(); let at = null, ms = 0;
  // (asked for a module of the program's before the program itself has begun, the page would begin with that one, and all of them fail)
  await d.until(`return (document.querySelector('main')?.innerText || '').trim().length > 5`, 25e3, 60);
  const same = (a) => a && a.born !== was.born && JSON.stringify({ ...a, born: 0, y: 0 }) === JSON.stringify({ ...was, born: 0, y: 0 }) && Math.abs(a.y - was.y) <= by;
  for (; Date.now() - t < 25e3;) { at = await d.js(AT, 6e3).catch(() => null); if (same(at)) break; await nap(150); }
  ms = Date.now() - t; await nap(900); await d.shot(`again-${name}`); at = await d.js(AT);
  if (!n || at.born === was.born) throw new Error('its page was not ended');
  if (!same(at)) throw new Error(`not as it was: ${JSON.stringify({ was, at })}`);
  return { ms, at };
}
const swipe = async (d, n = 1) => { const [w, h] = await d.js('return [innerWidth, innerHeight]'); for (let i = 0; i < n; i++) { await d.draw([[w / 2, h * 0.75], [w / 2 + 3, h * 0.3, 130]]); await nap(1900); } };
export default (d) => [
  ['the settings, down them', async () => { await d.open(); console.log(`     asked: ${await d.allow(6e3)}`); await d.place(); await past(d); await act(d, 'settings'); await nap(1000); await swipe(d, 2); return away(d, 'settings'); }],
  ['«كتبي»', async () => { await act(d, 'mybooks'); await nap(1200); return away(d, 'mine'); }],
  ['the tools', async () => { await act(d, 'soon', { v: 'tools' }); await nap(1200); return away(d, 'tools'); }],
  ['a search, down its results', async () => { await d.js(`const s = await import('/js/state.js'); s.live.searchAgain('الصلاة'); return 1`); await d.until(`return document.querySelectorAll('.hitcard').length > 3`, 30e3); await nap(900); await swipe(d, 1); return away(d, 'search', 80); }],
  ['the dictionaries', async () => { await d.js(`const s = await import('/js/state.js'); await s.live.again.lexicon.open({ q: 'كتب', mode: 'madda', key: '' }); return 1`); await nap(1200); return away(d, 'words'); }],
  ['«المطبعة» with a file, named and turned', async () => {
    const data = d.local ? '/tmp' : d.sim('get_app_container', '$', 'org.khizanalibrary.app', 'data').trim(), f = path.join(data, 'Library/Caches/picked', path.basename(DOC)); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.copyFileSync(DOC, f);
    await d.js(`const P = await import('/js/presstool.js'), { S } = await import('/js/state.js'); await P.pressTake([${JSON.stringify(f)}], false); Object.assign(S.press, { full: true, piece: 'ink', at: 3 }); S.press.meta.title = 'اسم كتبته'; P.bind(); await P.make(); return 1`, 60e3); await nap(1200); return away(d, 'press');
  }],
  ['the mushaf', async () => { await d.js(`const s = await import('/js/state.js'); await s.live.again.mushaf.open(24); return 1`, 40e3); await nap(2500); return away(d, 'mushaf'); }],
  ['a book', async () => { await act(d, 'mybooks'); await nap(900); await d.tapOn('main [data-act=open]'); await nap(2500); await swipe(d, 1); return away(d, 'book'); }],
  ['home again', async () => { await d.js(`const s = await import('/js/state.js'); s.home({ ask: false }); return 1`); await nap(900); return d.js(AT); }],
];
