// NAV-2: a page left far down and gone back to stands where it was left, its rooms with it.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const put = (d, code) => d.js(`const { S } = await import('/js/state.js'), { actions } = await import('/js/actions.js'); S.menu = S.dialog = null; ${code}; return 1`);
const at = (d) => d.js(`const e = [...document.body.querySelectorAll('main .ktile, main .book, main .hm-tile, main .hbook')].find((x) => !x.closest('.mv-twin') && x.getBoundingClientRect().bottom > innerHeight / 2); return [Math.round(scrollY), e?.innerText.trim().slice(0, 24) || '', e ? Math.round(e.getBoundingClientRect().top) : 0]`);
export default (d) => [
  ['the app', async () => { await d.open(); await d.place(); await past(d); await d.turn('PORTRAIT'); return d.js('return document.body.className'); }],
  ...['PORTRAIT', 'LANDSCAPE'].flatMap((o) => ['klib', 'mybooks', 'drhome'].map((n) => [`${n} gone back to, ${o.toLowerCase()}`, async () => {
    await d.turn(o); await put(d, `actions.${n}(document.createElement('b'))`); await nap(2500);
    await d.js('window.scrollTo(0, Math.round((document.scrollingElement.scrollHeight - innerHeight) * .4)); return 1'); await nap(1200); const a = await at(d);
    await put(d, `actions.settings(document.createElement('b'))`); await nap(1200);
    await d.js(`(await import('/js/state.js')).back({ ask: false }); return 1`); await nap(1500); const b = await at(d);
    if (Math.abs(a[0] - b[0]) > 1 || a[1] !== b[1] || Math.abs(a[2] - b[2]) > 1) throw new Error(JSON.stringify([a, b])); return JSON.stringify(a); }])),
  ['home', async () => { await d.turn('PORTRAIT'); await put(d, `actions.drhome(document.createElement('b'))`); }],
];
