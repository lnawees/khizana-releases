// Why a page made bigger is not moved sideways on an iPhone: one thing changed at a time.
import { nap } from '../tools/drive.mjs';
import { toBook } from './reader.mjs';

const X = 200, MAIN = '[data-keep=main]';
const AT = `const m = document.querySelector('${MAIN}'); return [Math.round(m.scrollLeft), Math.round(m.scrollTop)]`;
const drag = async (d, y = 500) => { const a = await d.js(AT); await d.draw([[X, y], [X + 90, y + 3, 250]], 100); await nap(800); const b = await d.js(AT); await d.js(`document.querySelector('${MAIN}').scrollLeft = 0; return 1`); await nap(200); return `${b[0] - a[0]},${b[1] - a[1]}`; };
const css = (t) => `let s = document.getElementById('try'); if (!s) { s = document.createElement('style'); s.id = 'try'; document.head.append(s); } s.textContent = ${JSON.stringify(t)}; return 1`;
const size = (z) => `const Z = await import('/js/pagezoom.js'); Z.setPage(${z}); return 1`;
const again = async (d, before = '') => { await d.js(css('')); await d.js(size(1)); await nap(700); await d.js(css(before)); await nap(300); await d.js(size(1.5)); await nap(900); };
/** Told before the page is made bigger, or once it is (and it was seen not to move). */
const before = (name, t) => [`before: ${name}`, async (d) => { await again(d, t); const a = await drag(d), b = await drag(d); await d.js(size(1)); await nap(600); await d.js(size(1.5)); await nap(900); return [a, b, await drag(d)].join(' | '); }];
const after = (name, t) => [`after: ${name}`, async (d) => { await again(d); const a = await drag(d); await d.js(css(t)); await nap(400); return [a, await drag(d)].join(' | '); }];

const list = [
  before('nothing', ''),
  before('the place may always move sideways', `.main { overflow-x: auto !important; }`),
  before('the page always lets it', `.main .paper, .main .paper * { touch-action: pan-x pan-y !important; }`),
  before('the page is always auto', `.main .paper, .main .paper * { touch-action: auto !important; }`),
  before('both', `.main { overflow-x: auto !important; } .main .paper, .main .paper * { touch-action: pan-x pan-y !important; }`),
  after('the place scrolls', `.main { overflow-x: scroll !important; }`),
  after('body auto', `body { touch-action: auto !important; }`),
  after('the place pan-x pan-y', `.main { touch-action: pan-x pan-y !important; }`),
  after('the flow pan-x pan-y', `.flow { touch-action: pan-x pan-y !important; }`),
  after('the page and all in it auto', `.main .paper, .main .paper * { touch-action: auto !important; }`),
  after('all auto', `* { touch-action: auto !important; }`),
  after('a line of colour', `.main .paper { outline: 1px solid red; }`),
];
export default (d) => [['a book', () => toBook(d)], ...list.map(([n, f]) => [n, () => f(d)])];
