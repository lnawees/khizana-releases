// How soon after it goes out of sight may iOS end Khizana, and all still come back? (what is open is told to WebKit's own store, which writes it down by and by)
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const APP = 'org.khizanalibrary.app';
const AT = `const { S } = await import('/js/state.js'); return { run: window.KHIZANA_RUN, view: S.view, idx: S.view === 'reader' ? S.reader?.idx : null }`;
const BEGUN = `return (document.querySelector('main')?.innerText || '').trim().length > 5`;
export default (d) => [
  ['Khizana', async () => { await d.open(); console.log(`     asked: ${await d.allow(6e3)}`); await d.place(); await past(d); return 1; }],
  ...[300, 700, 1200, 2000, 3000].map((ms, i) => [`ended ${ms} ms after it went out of sight`, async () => {
    await d.js(`const R = await import('/js/reader.js'), { S } = await import('/js/state.js'); await R.openBook(S.books[0].id, 0, ${20 + i * 5}, null, { fresh: true }); return 1`); await nap(2500); const was = await d.js(AT);
    await d.home(); await nap(ms); d.sim('terminate', '$', APP); await nap(1500); d.front(); await d.until(BEGUN, 40e3, 60); await nap(3000); const at = await d.js(AT);
    if (at.run === was.run) throw new Error('it was not ended'); return at.view === was.view && at.idx === was.idx ? 'came back' : `LOST: ${JSON.stringify({ was, at })}`;
  }]),
];
