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
// (SET=cure: nothing cut to the round corners; the shadow of a cover that of a square; and the same for covers that are pictures)
const FREE = 'main .cvb { overflow: visible !important; } main .cvb > i { border-radius: inherit; }', SOFT = '0 3px 10px rgba(17,24,39,.25)', RING = '0 0 0 1px rgba(17,24,39,.06)';
const SQUARE = (own, before) => `${FREE} main .cvb { box-shadow: ${own} !important; } main .cvb::before { content: ''; position: absolute; inset: 0; box-shadow: ${before}; }`;
const drawnWays = {
  'as it is': '',
  'nothing cut': FREE,
  'nothing cut, the ornament square': 'main .cvb { overflow: visible !important; }',
  'nothing cut, its shadow a square one, the ring round': SQUARE(RING, SOFT),
  'nothing cut, shadow and ring square': SQUARE('none', `${SOFT}, ${RING}`),
  'nothing cut, all corners alike': `${FREE} main .cvb { border-radius: 3px !important; }`,
  'nothing cut, no shadow': `${FREE} main .cvb { box-shadow: none !important; }`,
  'nothing cut, shadow and ring square, the words with none': `${SQUARE('none', `${SOFT}, ${RING}`)} main .cvt { text-shadow: none !important; }`,
  'no round corners': 'main .cvb { border-radius: 0 !important; }',
  'again': '',
};
const picWays = {
  'as it is': '',
  'no shadow': 'main .cover.pic img { box-shadow: none !important; }',
  'no round corners': 'main .cover.pic img { border-radius: 0 !important; }',
  'neither': 'main .cover.pic img { box-shadow: none !important; border-radius: 0 !important; }',
  'nothing painted': 'main, main * { visibility: hidden !important; }',
};
// (SET=row: what else a row of the list costs; a picture's shadow with its four corners alike)
const ALIKE = 'main .cover.pic img { border-radius: 2px !important; }', UNCUT = 'main .bookrow .rowmain .t, main .bookrow .rowmain .m { overflow: visible !important; text-overflow: clip !important; white-space: nowrap !important; display: block !important; -webkit-line-clamp: none !important; }';
const rowWays = {
  'as it is': '',
  'no covers': 'main .bookrow .cover-btn { visibility: hidden !important; }',
  'no words': 'main .bookrow .rowmain { visibility: hidden !important; }',
  'no dots': 'main .bookrow > span:last-child { visibility: hidden !important; }',
  'no edges': 'main .booklist { border: 0 !important; border-radius: 0 !important; } main .bookrow { border-top: 0 !important; }',
  'words not cut': UNCUT,
  'names in the plain font': 'main .bookrow .rowmain .t { font-family: system-ui !important; }',
  'corners alike': ALIKE,
  'corners alike, words not cut': `${ALIKE} ${UNCUT}`,
  'no shadow': 'main .cover.pic img, main .cvl::before { box-shadow: none !important; }',
  'no covers, no words': 'main .bookrow .cover-btn, main .bookrow .rowmain { visibility: hidden !important; }',
  'again': '',
};
const ROWS = { covers: { 'as it is': '', again: '' }, list: rowWays, 'pictures covers': { 'as it is': '', 'corners alike': ALIKE, 'no shadow': picWays['no shadow'], again: '' }, 'pictures list': rowWays };
// (SET=shade: a little cover's shadow, its blur and its corners; its cloth and its ornament)
const RING1 = '0 0 0 1px rgba(17,24,39,.06)', UNDER = (sh, r = '') => `main .cvl::before { box-shadow: ${sh} !important; ${r ? `border-radius: ${r} !important;` : ''} } main .cover.pic img { box-shadow: ${sh} !important; ${r ? `border-radius: ${r} !important;` : ''} }`;
const shadeWays = {
  'as it is': '',
  'no shadow': UNDER('none'),
  'the ring alone': UNDER(RING1),
  'corners alike in px': UNDER(`0 3px 10px rgba(17,24,39,.25), ${RING1}`, '1.5px'),
  'square': UNDER(`0 3px 10px rgba(17,24,39,.25), ${RING1}`, '0'),
  'blur 5': UNDER(`0 2px 5px rgba(17,24,39,.25), ${RING1}`),
  'blur 5, corners alike': UNDER(`0 2px 5px rgba(17,24,39,.25), ${RING1}`, '1.5px'),
  'blur 5, square': UNDER(`0 2px 5px rgba(17,24,39,.25), ${RING1}`, '0'),
  'blur 3, corners alike': UNDER(`0 1px 3px rgba(17,24,39,.3), ${RING1}`, '1.5px'),
  'no blur': UNDER(`0 1px 0 rgba(17,24,39,.25), ${RING1}`),
  'no cloth': 'main .cvb { background-image: none !important; background-blend-mode: normal !important; }',
  'no ornaments': 'main .cvb > i { background-image: none !important; }',
  'no shadow, no cloth, no ornaments': `${UNDER('none')} main .cvb { background-image: none !important; background-blend-mode: normal !important; } main .cvb > i { background-image: none !important; }`,
  'again': '',
};
const SHADES = { covers: shadeWays, list: shadeWays, 'pictures covers': shadeWays, 'pictures list': shadeWays };
const CURES = { covers: drawnWays, list: drawnWays, 'pictures covers': picWays, 'pictures list': picWays };
const PICS = `window.__pics ||= Array.from({ length: 40 }, (_, i) => { const c = document.createElement('canvas'); c.width = 320; c.height = 480; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 320, 480); g.addColorStop(0, 'hsl(' + i * 9 + ' 50% 30%)'); g.addColorStop(1, 'hsl(' + (i * 9 + 40) + ' 50% 50%)'); x.fillStyle = g; x.fillRect(0, 0, 320, 480); x.fillStyle = '#ffd'; x.font = '700 40px serif'; x.textAlign = 'center'; for (let k = 0; k < 6; k++) x.fillText('كتاب ' + (i * 7 + k), 160, 80 + k * 60); return c.toDataURL('image/jpeg', .8); }); S.books.forEach((b, i) => { b.cover = { image: window.__pics[i % 40] }; });`;
const waysOf = (v) => (process.env.SET === 'parts' ? PARTS[v] : process.env.SET === 'cure' ? CURES[v] : process.env.SET === 'row' ? ROWS[v] : process.env.SET === 'shade' ? SHADES[v] : WAYS), AT = +(process.env.AT || 0);
const some = (process.env.WAYS || '').split('|').filter(Boolean);
const roll = (view, css) => `${P} document.querySelector('#labcss')?.remove(); const st = document.createElement('style'); st.id = 'labcss'; st.textContent = ${JSON.stringify(css)}; document.head.append(st);
  home({ ask: false }); await nap(700); for (let i = 0; i < 9 && S.books.length !== 1000; i++) { ${BOOKS} ${view.startsWith('pictures') ? PICS : ''} await nap(400); } S.libView = '${view.split(' ').pop()}'; let t = performance.now(); act('mybooks'); const js = Math.round(performance.now() - t), first = await gaps(4); await nap(700); if (${AT}) { S.libMax = ${AT}; (await import('/js/app.js')).render(); await nap(900); scrollTo(0, document.documentElement.scrollHeight - 5200); await nap(700); }
  const plain = [], grown = []; let n = rows().length; t = performance.now(); const t0 = t;
  for (let i = 0; i < 170; i++) { scrollTo(0, scrollY + 90); await new Promise((r) => requestAnimationFrame(r)); const x = performance.now(), m = rows().length; (m === n ? plain : grown).push(Math.round(x - t)); n = m; t = performance.now(); }
  const mid = (l) => l.slice().sort((a, b) => a - b)[l.length >> 1], sum = (l) => l.reduce((a, b) => a + b, 0);
  return [js + '|' + first.join(' '), 'rows ' + n, 'plain: middle ' + mid(plain) + ', over 34: ' + plain.filter((x) => x > 34).length + ' of ' + plain.length + ', longest ' + Math.max(...plain), 'as rows come: ' + grown.join(' '), 'all ' + Math.round(performance.now() - t0)].join('   ');`;
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); await nap(1500); return d.js('return [innerWidth, innerHeight, document.body.className]'); }],
  ...(process.env.VIEWS || 'covers|list').split('|').flatMap((v) => Object.entries(waysOf(v)).filter(([k]) => !some.length || some.includes(k)).map(([k, css]) => [`${v}: ${k}`, () => d.js(roll(v, css), 60e3)])),
];
