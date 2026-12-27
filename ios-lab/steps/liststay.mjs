// NAV-2: far down a list the row at the head of the screen stays where it stands: the screen turned and turned back, books that finished
// downloading put in over it, the strip of those on their way coming and going; the settings by their words. (The books are made up in the
// page: nothing of them is kept.)
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
import { P, BOOKS, NOTES } from './longs.mjs';

const HEAD = `const key = (e) => e.dataset.row || e.dataset.kv || e.textContent.trim(), y0 = document.querySelector('header.top').getBoundingClientRect().bottom, y = (e) => Math.round(10 * (e.getBoundingClientRect().top - y0)) / 10,
  all = () => { const l = [...document.querySelectorAll('main [data-row], main [data-kv]')]; return l.length ? l : [...document.querySelectorAll('main *')].filter((e) => !e.childElementCount && e.textContent.trim().length > 3).filter((e, i, l) => l.filter((x) => x.textContent.trim() === e.textContent.trim()).length === 1); };`;
// (a page that is too short to have it at the same height, turned near its end, is no fault: turned back it stands where it stood)
// (at rest: the same place read six times over, a throw's last points come slowly, and late to a page that is busy)
const REST = `for (let k = -1, i = 0, same = 0; i < 60 && same < 6; i++) { same = k === scrollY ? same + 1 : 0; k = scrollY; await nap(200); }`;
// (the downloads are not looked at meanwhile: with the made-up ones on their way they were read anew, and with them the device's own books, y28 b-001)
const QUIET = "const { live } = await import('/js/state.js'); clearTimeout(live.dlTimer);";
export default (d) => {
  const at = (k) => d.js(`${P} ${REST} ${HEAD} const l = all(), k = ${JSON.stringify(k ?? null)}, e = l.find((e) => e.getClientRects().length && (k ? key(e) === k : y(e) >= 0)); return e ? [key(e), y(e), Math.round(scrollY), l.indexOf(e), scrollY + innerHeight > document.scrollingElement.scrollHeight - 3 ? 'at the end' : ''] : null;`);
  const list = (what, code, books) => [what, async () => {
    const [w, h] = await d.js(`${P} ${QUIET} ${BOOKS} ${code} await nap(900); return [innerWidth, innerHeight];`);
    for (let i = 0; i < 4; i++) await d.draw([[w / 2, h * 0.8], [w / 2 + 4, h * 0.25, 70]]);
    await nap(3200); const was = await at(), said = [`at the head ${was}`], bad = [];
    const look = async (how, off) => { const now = await at(was[0]), by = now ? Math.round(10 * (now[1] - was[1])) / 10 : null; said.push(`${how} ${by ?? 'gone'} (${now?.slice(1)})`); if (by == null || (Math.abs(by) > off && !(how === 'turned' && now[4] && by > 0))) bad.push(how); };
    await d.turn(w < h ? 'LANDSCAPE' : 'PORTRAIT'); await nap(2200); await look('turned', books == null ? 40 : 3); await d.shot(`stay-${what.length}`);
    await d.turn(w < h ? 'PORTRAIT' : 'LANDSCAPE'); await nap(2200); await look('turned back', 1.5);
    if (books) {
      await d.js(`${P} ${QUIET} window.kzB = S.books; S.books = [...[1, 2, 3].map((i) => ({ ...S.books[0], id: 90000 + i, title: 'كتاب نزل الآن ' + i, added_at: 4e9 + i })), ...S.books]; render(); await nap(700); return 1;`); await look('three books came over it', 2);
      await d.js(`${P} const job = (i) => ({ id: 9000 + i, ref: String(i), site: 'khizana', site_name: 'خزانة', title: 'كتاب ينزل ' + i, author: '', cover: null, total: 300, done: 60, parts: 1, updated: 1, state: 'running' }); window.kzDl = S.dl; S.dl = { ...S.dl, jobs: [job(1), job(2)], runs: [], pdfs: [] }; render(); await nap(700); return 1;`); await look('two on their way', 2);
      await d.js(`${P} S.dl = window.kzDl; S.books = window.kzB; render(); await nap(700); return 1;`); await look('and none of it', 2);
    }
    if (bad.length) throw new Error(`moved: ${bad.join(', ')} | ${said.join(' | ')}`);
    return said.join(' | ');
  }];
  return [
    ['Khizana', async () => { await d.open(); await d.place(); await past(d); return d.js('return [innerWidth, innerHeight, document.body.className]'); }],
    list('«كتبي» as covers', `S.libView = 'covers'; act('mybooks');`, true),
    list('«كتبي» as a list', `S.libView = 'list'; act('mybooks');`, true),
    list('«ملاحظاتي»', NOTES, false),
    list('the settings', `S.dialog = null; act('settings');`, null),
    ['closed', () => d.js(`${P} S.dialog = null; render(); home({ ask: false }); await (await import('/js/state.js')).refreshLibrary(); await nap(500); return S.books.length;`)],
  ];
};
