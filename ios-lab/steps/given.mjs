// A file given to Khizana by another app (PLAT-16): from the system's «Files», by its share sheet, with Khizana closed and open.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const FILES = 'com.apple.DocumentsApp', APP = 'org.khizanalibrary.app';
const ID = 'element-6066-11e4-a52e-4f735466cecf';
/** A thing of the system's own screens, by its words. */
async function thing(d, words, t = 12e3, whole = false, under = 0) {
  let had = '';
  for (const end = Date.now() + t; ; await nap(400)) {
    try {
      const list = (await d.ask('POST', `${d.s}/elements`, { using: 'predicate string', value: whole ? `label == "${words}"` : `label CONTAINS "${words}" OR name CONTAINS "${words}"` })).value;
      const seen = [], all = []; for (const e of list.slice(0, under ? 40 : 6)) { const r = (await d.ask('GET', `${d.s}/element/${e[ID] || e.ELEMENT}/rect`)).value; all.push([r.x, r.y, r.width, r.height].map(Math.round).join()); if (r.width > 1 && r.height > 1 && r.y >= under) seen.push(r); }
      had = all.join(' ');
      if (seen.length) return seen.at(-1);
    } catch (e) { if (Date.now() > end) throw e; }
    if (Date.now() > end) throw new Error(`the system shows no «${words}» (${had})`);
  }
}
const bare = (d, f) => { const off = d.off; d.off = { x: 0, y: 0 }; return f().finally(() => { d.off = off; }); };
const mid = (r) => [r.x + r.width / 2, r.y + r.height / 2];
const SEEN = `const { S } = await import('/js/state.js'); return { view: S.view, dialog: S.dialog?.kind || null, state: S.dialog?.state || null, files: S.dialog?.files || null, words: (document.querySelector('.overlay')?.innerText || document.querySelector('main')?.innerText || '').replace(/\\s+/g, ' ').slice(0, 260) };`;
const NAMES = { txt: 'kz-one.txt', docx: 'kz-two.docx', pdf: 'kz-three.pdf' };
function lay(d) {
  const at = d.sim('get_app_container', '$', FILES, 'groups').split('\n').find((l) => l.includes('FileProvider.LocalStorage'))?.split('\t').pop().trim();
  if (!at) throw new Error('no place for files');
  const to = path.join(at, 'File Provider Storage'); fs.mkdirSync(to, { recursive: true });
  const words = Array.from({ length: 40 }, (_, i) => `الفصل ${i + 1}\n\nهذا نصّ للتجربة، فيه كلمات تُقرأ وتُبحث، وهو السطر رقم ${i + 1} من الكتاب.\n`).join('\n');
  fs.writeFileSync(path.join(to, NAMES.txt), words);
  execFileSync('textutil', ['-convert', 'docx', '-inputencoding', 'UTF-8', '-output', path.join(to, NAMES.docx), path.join(to, NAMES.txt)]);
  try { fs.writeFileSync(path.join(to, NAMES.pdf), execFileSync('cupsfilter', ['-i', 'text/plain', '-m', 'application/pdf', path.join(to, NAMES.txt)], { stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64e6 })); } catch (e) { console.log(`     no PDF made: ${String(e.message).slice(0, 80)}`); }
  return fs.readdirSync(to).map((f) => `${f} ${fs.statSync(path.join(to, f)).size}`);
}
async function share(d, file, name, by = 'Share') {
  await d.ask('POST', `${d.s}/wda/apps/terminate`, { bundleId: FILES }).catch(() => {});
  await d.ask('POST', `${d.s}/wda/apps/launch`, { bundleId: FILES }); await nap(2500);
  await bare(d, async () => {
    for (const w of ['On My iPhone', 'On My iPad']) { try { const r = await thing(d, w, 1500); await d.tap(...mid(r)); await nap(1500); break; } catch { /* there already */ } }
    let r; try { r = await thing(d, file.replace(/\.\w+$/, ''), 6000); } catch (e) { const b = await thing(d, 'Browse', 3000, true).catch(() => null); if (b) { await d.tap(...mid(b)); await nap(1200); } r = await thing(d, file.replace(/\.\w+$/, ''), 6000); }
    await d.press(...mid(r), 1100); await nap(1200); await d.shot(`${name}-held`);
    await d.tap(...mid(await thing(d, by, 6000, true))); await nap(2500); await d.shot(`${name}-sheet`);
    // (the sheet is another program's: its places are counted from its own corner, so the icon is pressed by itself)
    let cell; for (const end = Date.now() + 9000; !cell; await nap(300)) { cell = (await d.ask('POST', `${d.s}/elements`, { using: 'predicate string', value: 'type == "XCUIElementTypeCell" AND label CONTAINS "خزانة"' })).value[0]; if (!cell && Date.now() > end) throw new Error('the sheet has no «مكتبة خزانة»'); }
    await d.ask('POST', `${d.s}/element/${cell[ID] || cell.ELEMENT}/click`, {}); await nap(3500);
  });
  await d.shot(`${name}-given`);
}
export default (d) => [
  ['ready', async () => { await d.open(); await d.place(); await past(d); return lay(d); }],
  ['a text, Khizana open behind', async () => { await share(d, NAMES.txt, 'txt'); return d.js(SEEN); }],
  ['to the library', async () => { await d.tapOn('[data-act=sharein][data-v=books]'); await nap(3000); await d.shot('books'); return d.js(SEEN); }],
  ['a Word file, Khizana closed', async () => { d.sim('terminate', '$', APP); await share(d, NAMES.docx, 'docx'); await d.until(`return document.body?.innerText.length > 20`, 40e3); await nap(2500); await d.shot('docx-open'); return d.js(SEEN); }],
  ['to «المطبعة»', async () => { await d.tapOn('[data-act=sharein][data-v=press]'); await nap(6000); await d.shot('press'); return d.js(SEEN); }],
  ['a PDF, after it', async () => { await share(d, NAMES.pdf, 'pdf'); return d.js(SEEN); }],
];
