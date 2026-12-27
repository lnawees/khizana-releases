// The page's own process ended by the system (it does so to an app out of sight when it needs the room): Khizana's page is read
// again, and what was being read is there at the same words (PLAT-17).
import { execSync } from 'node:child_process';
import { nap } from '../tools/drive.mjs';
import { toBook } from './reader.mjs';

/** What is read and where; `at`: the words of a prayer numbered so, wherever they are now (else the first of those in sight). */
const AT = (at = 'null', idx = null) => `const { S } = await import('/js/state.js'), { W } = await import('/js/windows.js'); const m = document.querySelector('.reader [data-keep=main]'), a = m?.querySelector('article[data-pidx="' + (${idx} ?? S.reader?.idx) + '"]'), ps = [...document.querySelectorAll('.adprint .adp')], n = ${at} ?? ps.findIndex((p) => p.getBoundingClientRect().bottom > 90);
  return { view: S.view, book: S.view === 'reader' ? S.reader?.detail?.summary?.title : null, idx: S.view === 'reader' ? ${idx} ?? S.reader.idx : null, now: S.reader?.idx, dy: a ? Math.round(a.getBoundingClientRect().top - m.getBoundingClientRect().top) : n >= 0 ? Math.round(ps[n].getBoundingClientRect().top) : null, n, back: S.history.map((h) => h.view).join(), wins: W.list.map((w) => (w.id === W.cur ? '*' : '') + (w.pending ? 'waits: ' + w.pending.title : w.saved?.here?.view || 'here')), words: (ps[n]?.textContent || document.querySelector('main')?.innerText || '').replace(/\\s+/g, ' ').slice(0, 60), run: window.KHIZANA_RUN, born: Math.round(performance.timeOrigin) };`;
const kill = () => { const p = execSync('pgrep -f "com.apple.WebKit.WebContent" || true', { encoding: 'utf8' }).trim().split('\n').filter(Boolean); if (p.length) execSync(`kill -9 ${p.join(' ')}`); return p.length; };
const READ = `const m = document.querySelector('.adprint .adp, .reader .paper, main'); return !!m && m.innerText.trim().length > 20`;
/** Khizana out of sight, its page ended, and seen again. */
async function away(d, name, same = true) {
  // (on a slow Mac a page still glides seconds after the last flick: where it rests is where it was)
  let was = await d.js(AT()); for (let i = 0; i < 20; i++) { await nap(500); const at = await d.js(AT()), rests = at.dy === was.dy && at.n === was.n; was = at; if (rests) break; }
  await d.home(); await nap(2000); const n = kill(); await nap(2000); d.front(); const t = Date.now(); await nap(300); await d.shot(`${name}-front`);
  await d.until(READ, 30e3, 100); const ms = Date.now() - t; await nap(1800); await d.shot(name); const at = await d.js(AT(was.n < 0 ? 'null' : was.n, was.idx)); // (of short pages another may be the one read now: where the same one stands decides)
  if (!n || at.born === was.born) throw new Error('its page was not ended');
  if (same && (at.view !== was.view || at.book !== was.book || at.idx !== was.idx || at.n !== was.n || Math.abs(at.dy - was.dy) > 14)) throw new Error(`not where it was: ${JSON.stringify({ was, at })}`);
  return { ms, was, at };
}
export default (d) => [
  ['a book', async () => { await toBook(d); await d.draw([[200, 620], [205, 260, 110]]); await nap(1800); return d.js(AT()); }],
  ['out of sight, ended, seen again', () => away(d, 'book')],
  ['and it answers a finger', async () => { await d.place(); const [w, h] = await d.js('return [innerWidth, innerHeight]'), a = await d.js(AT()); await d.draw([[w / 2, h * 0.7], [w / 2 + 3, h * 0.3, 140]]); await nap(1500); const b = await d.js(AT()); if (a.idx === b.idx && a.dy === b.dy) throw new Error('it does not move'); return b; }],
  ['another book opened in a window behind it', async () => { await d.js(`const W = await import('/js/windows.js'), R = await import('/js/reader.js'), { S } = await import('/js/state.js'); const b = S.books.find((x) => x.id !== S.reader.detail.summary.id); await W.openInWindow({ book: b.id, at: [b.id, 0, 12], place: b.id + ':0:12', title: b.title, open: (o) => R.openBook(b.id, 0, 12, null, o) }, { behind: true }); return 1`); await nap(800); const r = await away(d, 'windows'); if (r.at.wins.length !== r.was.wins.length) throw new Error(JSON.stringify(r)); return r.at.wins; }],
  ['the one behind it', async () => { await d.js(`const W = await import('/js/windows.js'); W.show(W.W.list.find((w) => w.id !== W.W.cur).id); return 1`); await nap(1500); await d.shot('behind'); return d.js(AT()); }],
  ['a long prayer', async () => { await d.js(`const m = await import('/js/adiya.js'); m.openAdiyaText('m126.4'); return 1`); await d.until(`return document.querySelectorAll('.adprint .adp').length > 3`, 40e3); await nap(900); await d.place(); for (let i = 0; i < 3; i++) { await d.draw([[200, 620], [205, 260, 110]]); await nap(1600); } return away(d, 'prayer'); }],
  ['a link, then another book: the link is not opened again', async () => {
    d.sim('openurl', '$', 'khizana://book/31/2/45'); await d.allow(6e3); await d.until(`const { S } = await import('/js/state.js'); return S.view === 'reader' && S.reader?.idx === 44`, 40e3); await nap(900); const link = await d.js(AT());
    await d.js(`const R = await import('/js/reader.js'), { S } = await import('/js/state.js'); await R.openBook(S.books[0].id, 0, 7); return 1`); await nap(1200); const r = await away(d, 'link'); return { link: [link.book, link.idx], ...r };
  }],
  ['ended while it is seen: the first page', async () => { const n = kill(); await nap(500); const t = Date.now(); await d.until(READ, 30e3); const ms = Date.now() - t; await nap(1500); await d.shot('seen'); return { ended: n, ms, at: await d.js(AT()) }; }],
  ['Khizana itself ended out of sight, and opened: where it was', async () => { await toBook(d); const was = await d.js(AT()); await d.home(); await nap(1200); d.sim('terminate', '$', 'org.khizanalibrary.app'); await nap(1200); await d.open(); await d.until(`return (document.querySelector('main')?.innerText || '').trim().length > 20`, 60e3); await nap(2500); const at = await d.js(AT(null, was.idx)); if (at.view !== was.view || at.book !== was.book || Math.abs(at.dy - was.dy) > 14) throw new Error(JSON.stringify({ was, at })); return at; }],
];
