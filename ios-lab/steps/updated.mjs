// The new copy put in over the older one: the books, the notes, the letters' size, the paper and the page read are those `before.mjs` left; nothing asks anew.
import fs from 'node:fs';
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
import { HAS } from './before.mjs';

const was = () => JSON.parse(fs.readFileSync('/tmp/before.json', 'utf8'));
const same = (a, b) => ['books', 'notes', 'many', 'size', 'look', 'paper', 'name'].filter((k) => JSON.stringify(a[k]) !== JSON.stringify(b[k])).map((k) => `${k}: ${JSON.stringify(a[k])} → ${JSON.stringify(b[k])}`);
export default (d) => [
  ['the new copy begins', async () => { const t = Date.now(); await d.open({ fresh: false }); await d.until('return document.body?.innerText.trim().length > 20', 60e3, 100); await nap(1500); await d.shot('new'); return [Date.now() - t, await d.js(`return document.body.innerText.replace(/\\s+/g, ' ').slice(0, 160)`)]; }],
  ['all is there', async () => { await d.place(); const now = await d.js(HAS), l = same(was().has, now); if (l.length) throw new Error(l.join('; ')); return now; }],
  ['its page', async () => { await past(d); await d.js(`const { S } = await import('/js/state.js'), R = await import('/js/reader.js'); const b = S.books.find((x) => x.title === ${JSON.stringify(was().r[0])}); await R.openBook(b.id); return 1`); await nap(2500); await d.shot('page'); const r = await d.js(`const { S } = await import('/js/state.js'); return [S.reader.detail.summary.title, S.reader.part, S.reader.idx, S.reader.marks.length, document.querySelectorAll('[data-keep=main] mark, [data-keep=main] .hl').length]`), [t, p, i] = was().r; if (r[0] !== t || r[1] !== p || r[2] !== i || !r[3]) throw new Error(JSON.stringify([was().r, r])); return r; }],
  ['a second start', async () => { await d.open(); await d.until('return document.body?.innerText.trim().length > 20', 60e3, 100); await nap(1500); const l = same(was().has, await d.js(HAS)); if (l.length) throw new Error(l.join('; ')); return 1; }],
];
