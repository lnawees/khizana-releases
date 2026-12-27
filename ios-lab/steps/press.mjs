// «المطبعة»: a Word file made a book, and its PDF written by the system.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { nap } from '../tools/drive.mjs';
import { LOOK, past } from './look.mjs';

const DOC = process.env.DOC || `${process.env.KZ || '/home/user/khizana'}/core/tests/fixtures/press/lists.docx`;
const OV = `return [...document.querySelectorAll('.overlay')].map((e) => e.innerText.replace(/\\s+/g, ' ').slice(0, 260)).join(' | ')`;
export default (d) => [
  ['the tool', async () => { await d.open(); await d.place(); await past(d);
    const data = d.local ? '/tmp' : d.sim('get_app_container', '$', 'org.khizanalibrary.app', 'data').trim();
    const f = path.join(data, 'tmp', path.basename(DOC)); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.copyFileSync(DOC, f);
    await d.js(`const P = await import('/js/presstool.js'); await P.pressTake([${JSON.stringify(f)}], false); return 1`, 60e3);
    await nap(2500); await d.shot('press'); return d.js(LOOK); }],
  ['PDF', async () => { await d.tapOn('[data-act=prpdf]'); await nap(1200); await d.shot('ways'); if (await d.js(`return !!document.querySelector('[data-act=ixyes]')`)) { await d.tapOn('[data-act=ixyes]'); await nap(1200); await d.shot('ways-2'); } return d.js(OV); }],
  ['and its window', async () => { const t = Date.now(), way = []; for (;;) { const s = await d.js(OV); if (s !== way.at(-1)?.[1]) way.push([Date.now() - t, s]); if (/جاهز|حُفظ|تم |مشاركة|افتح/.test(s) || Date.now() - t > 60e3) break; await nap(300); } await d.shot('saved'); return way.slice(-6); }],
  ['its file', async () => { const l = d.local ? '' : execFileSync('find', [d.sim('get_app_container', '$', 'org.khizanalibrary.app', 'data').trim(), '-name', '*.pdf', '-size', '+1k', '-mmin', '-3'], { encoding: 'utf8' }).trim(); for (const [i, f] of l.split('\n').filter(Boolean).slice(0, 2).entries()) fs.copyFileSync(f, path.join(d.out, `press-${i}.pdf`)); return l.split('\n').map((f) => f.slice(-90)); }],
  ['shared', async () => { const b = await d.js(`return [...document.querySelectorAll('.overlay [data-act]')].map((e) => e.dataset.act + ':' + e.innerText.trim().slice(0, 30))`); const s = b.find((x) => /share|مشاركة|حفظ/.test(x)); if (s) { await d.tapOn(`.overlay [data-act=${s.split(':')[0]}]`); await nap(2500); await d.shot('shared'); } return [b, s]; }],
];
