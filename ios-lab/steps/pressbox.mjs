// «المطبعة» with the keyboard up (PLAT-17): the book's names, a paper's own size, a title's words: each box in sight, whole, with nothing over it.
import fs from 'node:fs';
import path from 'node:path';
import { nap } from '../tools/drive.mjs';
import { box } from './boxes.mjs';
import { past } from './look.mjs';

const DOC = process.env.DOC || `${process.env.KZ || '/home/user/khizana'}/core/tests/fixtures/press/lists.docx`;
const OVER = `const a = document.activeElement, r = a.getBoundingClientRect(), x = r.left + r.width / 2; return [a.dataset.in || a.tagName, innerHeight, Math.round(r.top), Math.round(r.bottom), [r.top + 4, r.top + r.height / 2, r.bottom - 4].map((y) => { const t = document.elementFromPoint(x, y); return t === a || a.contains(t) ? '' : t?.className || t?.tagName || 'nothing'; }).filter(Boolean)]`;
const say = (d, js) => d.js(`const { S } = await import('/js/state.js'); ${js}; (await import('/js/app.js')).render(); return 1`);
/** The box typed in, and what lies over it while the keyboard is up. */
const one = async (d, name, css, words) => {
  let r; const b = await box(d, name, css, words, async () => { r = await d.js(OVER); await d.js('document.activeElement.blur(); return 1'); }, { long: true });
  if (r[4].length || r[2] < 0 || r[3] > r[1]) throw new Error(`${name}: ${JSON.stringify(r)}`);
  return [r, b[2].h, b[2].page];
};
export default (d) => [
  ['the tool', async () => { await d.open(); await d.place(); await past(d);
    const data = d.local ? '/tmp' : d.sim('get_app_container', '$', 'org.khizanalibrary.app', 'data').trim(), f = path.join(data, 'tmp', path.basename(DOC));
    fs.mkdirSync(path.dirname(f), { recursive: true }); fs.copyFileSync(DOC, f);
    await d.js(`const P = await import('/js/presstool.js'); await P.pressTake([${JSON.stringify(f)}], false); return 1`, 60e3); await nap(2500);
    return d.js(`const { S } = await import('/js/state.js'); return [S.view, S.press?.step, S.press?.kind, S.press?.papers?.length, innerWidth, innerHeight, document.body.className]`); }],
  ['its names', async () => { await say(d, 'S.press.full = false; S.press.naming = true'); await nap(1200); await d.shot('names'); return [await one(d, 'prname0', '.prnames [data-in=prmeta]', 'كتاب الورق'), await one(d, 'prnameZ', '.prnames > :last-child [data-in=prmeta]', 'المؤلف')]; }],
  ['and the book again', async () => { await say(d, 'S.press.naming = false'); await nap(1500); await d.shot('names-after'); return d.js(`const p = [...document.querySelectorAll('.prbook .prpg')].map((e) => { const r = e.getBoundingClientRect(); return [Math.round(r.top), Math.round(r.bottom), getComputedStyle(e).display]; }); return [p, innerHeight, Math.round(scrollY)]`); }],
  ['a paper of one’s own size', async () => { await say(d, "S.press.full = true; S.press.piece = 'page'"); await nap(1200); if (!(await d.js(`return !!document.querySelector('.prmyf input')`))) return 'no such box for this file'; return [await one(d, 'prpage0', '.prmyf input', ''), await one(d, 'prpageZ', '.prmyf label:last-child input', '')]; }],
  ['a title’s words', async () => { await d.js(`(await import('/js/pressindex.js')).indexActions.ixopen(); return 1`); await nap(900); if (!(await d.js(`return document.querySelectorAll('.ixlist button').length`))) return 'no titles in this file';
    await d.tapOn('.ixlist li:first-child button'); await nap(700); await d.tapOn('[data-act=ixtype][data-v="1"]'); await nap(900); const r = await one(d, 'ixword', '[data-in=ixword]', ''); await d.shot('ixword-after'); return r; }],
  ['the first page again', async () => { await say(d, "S.press = null; S.view = 'library'"); await nap(900); return d.js('return document.body.className'); }],
];
