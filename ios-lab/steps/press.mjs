// «المطبعة»: a Word file made a book, and its PDF written by the system.
import fs from 'node:fs';
import path from 'node:path';
import { nap } from '../tools/drive.mjs';
import { LOOK, past } from './look.mjs';

const DOC = process.env.DOC || `${process.env.KZ || '/home/user/khizana'}/core/tests/fixtures/press/lists.docx`;
export default (d) => [
  ['the tool', async () => { await d.open(); await d.place(); await past(d);
    const data = d.local ? '/tmp' : d.sim('get_app_container', '$', 'org.khizanalibrary.app', 'data').trim();
    const f = path.join(data, 'tmp', path.basename(DOC)); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.copyFileSync(DOC, f);
    await d.js(`const P = await import('/js/presstool.js'); await P.pressTake([${JSON.stringify(f)}], false); return 1`, 60e3);
    await nap(2500); await d.shot('press'); return d.js(LOOK); }],
  ['PDF', async () => { await d.tapOn('[data-act=prpdf]'); await nap(1200); await d.shot('ways'); return d.js(LOOK); }],
  ['and its window', async () => { await nap(6000); await d.shot('saving'); return d.js(LOOK); }],
];
