// PERF-2, PERF-4: «كتبي» with a thousand books scrolled frame by frame in the real WebKit: what a frame costs that only moves, what one costs
// in which rows come, and which part of a cover it is that costs (one change of the styles after another).
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
import { BOOKS, P } from './longs.mjs';
const WAYS = {
  'as it is': '', 'again': '',
  'no words on the covers': 'main .cvt { visibility: hidden !important; }',
  'no shadow of the words': 'main .cvt { text-shadow: none !important; }',
  'no cloth': 'main .cvb { background-image: none !important; background-blend-mode: normal !important; }',
  'no ornaments': 'main .cvb > i { background-image: none !important; }',
  'no covers': 'main .cvb, main .cvb * { visibility: hidden !important; }',
  'no words at all': 'main * { color: transparent !important; text-shadow: none !important; }',
  'nothing painted': 'main, main * { visibility: hidden !important; }',
  'rows beside each other': 'main .grid > *, main .booklist > * { contain: layout style; }',
  'rows kept apart': 'main .grid > *, main .booklist > * { contain: content; }',
  'rows out of sight left out': 'main .grid > * { content-visibility: auto; contain-intrinsic-size: auto 260px; } main .booklist > * { content-visibility: auto; contain-intrinsic-size: auto 80px; }',
};
// (SET=parts: which part of a drawn cover costs, and how the rows stand beside each other)
const PARTS = {
  covers: {
    'as it is': '',
    'no shadow under the covers': 'main .cvb { box-shadow: none !important; }',
    'no round corners': 'main .cvb { border-radius: 0 !important; }',
    'no clip': 'main .cvb { overflow: visible !important; }',
    'no blend': 'main .cvb { background-blend-mode: normal !important; }',
    'a hard shadow of the words': 'main .cvt { text-shadow: 0 1px 0 rgba(0,0,0,.4) !important; }',
    'no shadow of either': 'main .cvt { text-shadow: none !important; } main .cvb { box-shadow: none !important; }',
    'words not balanced': 'main .cvt > span, main .t { text-wrap: wrap !important; }',
    'nothing painted': 'main, main * { visibility: hidden !important; }',
    'nothing painted, tiles apart': 'main, main * { visibility: hidden !important; } main .grid > * { contain: layout style; }',
    'nothing painted, words not balanced': 'main, main * { visibility: hidden !important; } main .cvt > span, main .t { text-wrap: wrap !important; }',
    'again': '',
  },
  list: {
    'as it is': '',
    'a plain block': 'main .booklist { display: block !important; }',
    'no shadow under the covers': 'main .cvb { box-shadow: none !important; }',
    'no round corners': 'main .cvb { border-radius: 0 !important; }',
    'no clip': 'main .cvb { overflow: visible !important; }',
    'no blend': 'main .cvb { background-blend-mode: normal !important; }',
    'a plain block, no shadow under the covers': 'main .booklist { display: block !important; } main .cvb { box-shadow: none !important; }',
    'the cloth colour alone': 'main .cvb { box-shadow: none !important; border-radius: 0 !important; background-image: none !important; background-blend-mode: normal !important; } main .cvb > * { display: none !important; }',
    'again': '',
  },
};
const waysOf = (v) => (process.env.SET === 'parts' ? PARTS[v] : WAYS), AT = +(process.env.AT || 0);
const some = (process.env.WAYS || '').split('|').filter(Boolean);
const roll = (view, css) => `${P} document.querySelector('#labcss')?.remove(); const st = document.createElement('style'); st.id = 'labcss'; st.textContent = ${JSON.stringify(css)}; document.head.append(st);
  home({ ask: false }); await nap(700); for (let i = 0; i < 9 && S.books.length !== 1000; i++) { ${BOOKS} await nap(400); } S.libView = '${view}'; let t = performance.now(); act('mybooks'); const js = Math.round(performance.now() - t), first = await gaps(4); await nap(700); if (${AT}) { S.libMax = ${AT}; (await import('/js/app.js')).render(); await nap(900); scrollTo(0, document.documentElement.scrollHeight - 5200); await nap(700); }
  const plain = [], grown = []; let n = rows().length; t = performance.now(); const t0 = t;
  for (let i = 0; i < 170; i++) { scrollTo(0, scrollY + 90); await new Promise((r) => requestAnimationFrame(r)); const x = performance.now(), m = rows().length; (m === n ? plain : grown).push(Math.round(x - t)); n = m; t = performance.now(); }
  const mid = (l) => l.slice().sort((a, b) => a - b)[l.length >> 1], sum = (l) => l.reduce((a, b) => a + b, 0);
  return [js + '|' + first.join(' '), 'rows ' + n, 'plain: middle ' + mid(plain) + ', over 34: ' + plain.filter((x) => x > 34).length + ' of ' + plain.length + ', longest ' + Math.max(...plain), 'as rows come: ' + grown.join(' '), 'all ' + Math.round(performance.now() - t0)].join('   ');`;
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); await nap(1500); return d.js('return [innerWidth, innerHeight, document.body.className]'); }],
  ...(process.env.VIEWS || 'covers|list').split('|').flatMap((v) => Object.entries(waysOf(v)).filter(([k]) => !some.length || some.includes(k)).map(([k, css]) => [`${v}: ${k}`, () => d.js(roll(v, css), 60e3)])),
];
