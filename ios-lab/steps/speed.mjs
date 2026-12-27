// How long a great work takes from «نزّل الكتاب» to the reader's books (NET-51), beside the same bytes brought by this Mac's own curl. BOOK=<n>, once not yet
// among the reader's books; at its end the book is taken out again.
import { execSync } from 'node:child_process';
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const BOOK = process.env.BOOK || '9827';
const NOW = `const { S } = await import('/js/state.js'), { api } = await import('/js/api.js'); const l = (await api('net_downloads')).jobs, j = l.filter((x) => x.ref === '${BOOK}').at(-1); return { n: S.books.length, job: j ? { state: j.state, done: j.done, total: j.total, parts: j.parts_done, fetch: j.fetch_ms, add: j.add_ms, book: j.book_id } : null, error: j?.error || null }`;
export default (d) => [
  ['Khizana', async () => { await d.open(); console.log(`     asked: ${await d.allow(6e3)}`); await d.place(); await past(d); return d.js(NOW); }],
  ['its window', async () => { d.sim('openurl', '$', `khizana://book/${BOOK}`); await d.allow(3e3); await d.until(`return !!document.querySelector('.overlay [data-act=netaddall]')`, 20e3); await nap(600); await d.shot('window'); return 1; }],
  ['from «نزّل الكتاب» to the reader’s books', async () => {
    const t = Date.now(); await d.tapOn('.overlay [data-act=netaddall]'); const seen = []; let last = -1, at = null;
    for (let i = 0; i < 1200; i++) { at = await d.js(NOW); const j = at.job; if (j && j.done !== last && (seen.length < 60)) { seen.push(`${((Date.now() - t) / 1000).toFixed(1)}s ${j.done}`); last = j.done; } if (j?.state === 'done' || at.error) break; await nap(j ? 500 : 100); }
    const ms = Date.now() - t; console.log(`     ${seen.join(' · ')}`); await d.shot('in'); if (at.job?.state !== 'done') throw new Error(`not in after ${ms} ms: ${JSON.stringify(at)}`); return { ms, ...at.job, load: execSync('uptime', { encoding: 'utf8' }).trim().slice(-30) };
  }],
  ['it opens', async () => { await nap(800); await d.tapOn('.overlay [data-act=open]'); const t = Date.now(); await d.until(`return !!document.querySelector('.reader [data-keep=main]')?.innerText.trim()`, 20e3, 40); const ms = Date.now() - t; await nap(900); await d.shot('open'); return { ms }; }],
  ['taken out again', async () => { const id = (await d.js(NOW)).job.book; return d.js(`const { api } = await import('/js/api.js'), { actions } = await import('/js/actions.js'); await actions.home(document.createElement('button')); await api('delete_book', { id: ${id} }).catch(async () => api('delete_books', { ids: [${id}] })); const { S } = await import('/js/state.js'); S.books = await api('books'); return S.books.length`, 60e3); }],
];
