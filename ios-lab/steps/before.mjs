// A copy of Khizana put in over an older one (TestFlight, UPD): what a reader has, made in the old copy and written down; `updated.mjs` looks for it in the new.
import fs from 'node:fs';
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

export const HAS = `const { api } = await import('/js/api.js'), { S } = await import('/js/state.js'); const notes = await api('all_annotations'); const l = (Array.isArray(notes) ? notes : notes.books || notes.items || Object.values(notes)).flat();
  return { books: S.books.map((b) => b.title).sort(), notes: JSON.stringify(notes).replace(/"(created|updated)[a-z_]*":[^,}]+/g, '').length, many: l.length, size: S.size, look: S.look ?? null, paper: S.paper, name: S.userName ?? S.name ?? null, view: S.view };`;
export default (d) => [
  ['Khizana, the older copy', async () => { await d.open(); await d.place(); await past(d); await nap(1500); return d.js(HAS); }],
  ['a book read on, a note in it, larger letters, another paper', async () => {
    await d.js(`const { S } = await import('/js/state.js'), R = await import('/js/reader.js'); const b = S.books.find((x) => x.pages > 100 && !x.pdf_only) || S.books[0]; await R.openBook(b.id, 0, 40, null, { fresh: true }); return b.title`); await nap(2500);
    await d.js(`const { api } = await import('/js/api.js'), { S } = await import('/js/state.js'); const r = S.reader; await api('add_annotation', { book: r.detail.summary.id, part: r.part, page: r.idx, kind: 'highlight', start: 5, end: 30, colour: 'yellow', note: 'ملاحظة من النسخة السابقة' }); return r.idx`);
    // (as a finger on them does: chosen, and written down)
    await d.js(`const { S, store } = await import('/js/state.js'); S.size = 25; store.set('textsize', 25); S.paper = 'book'; store.set('paper', 'book'); (await import('/js/app.js')).render(); return 1`); await nap(3500); await d.shot('old');
    const r = await d.js(`const { S } = await import('/js/state.js'); return [S.reader.detail.summary.title, S.reader.part, S.reader.idx]`), has = await d.js(HAS); fs.writeFileSync('/tmp/before.json', JSON.stringify({ r, has })); return { r, has };
  }],
  ['put away', async () => { d.sim('terminate', '$', 'org.khizanalibrary.app'); await nap(1200); return 1; }],
];
