// Ali's messages on an iPhone: what came, what is shown. One that sends everyone to the new version is not for it (PLAT-17).
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

export default (d) => [
  ['home', async () => { await d.open(); await d.place(); await past(d); return 1; }],
  ['what came, what is shown', async () => {
    const r = await d.js(`const { newsItems, newsCheck, newsUnread } = await import('/js/news.js'); await newsCheck(); await new Promise((f) => setTimeout(f, 1500));
      const N = JSON.parse(localStorage.getItem('khizana.news') || '{}'); const get = (m) => m.action?.kind === 'update' || /khizanalibrary\\.org\\/download/.test(m.action?.value || '');
      return { came: (N.items || []).map((m) => [m.id, m.platform || '', get(m)]), shown: newsItems().filter((m) => m.nid).map((m) => [m.nid, get(m)]), unread: newsUnread(), line: document.querySelector('.newsline')?.innerText || '' }`);
    if (!r.came.length) throw new Error('nothing came: ' + JSON.stringify(r));
    if (r.shown.some((m) => m[1])) throw new Error('told to get the new version: ' + JSON.stringify(r));
    return r; }],
  ['the page of messages', async () => { await d.js(`const { openNews } = await import('/js/news.js'); openNews(); return 1`); await nap(1500); await d.shot('news'); const t = await d.js(`return document.querySelector('.main, main')?.innerText.replace(/\\s+/g, ' ').slice(0, 400)`); return t; }],
];
