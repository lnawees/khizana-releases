// How long Khizana takes to open: from the tap on its icon to the first page, and to the home page's covers; cold and again.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const ONE = async (d) => {
  try { d.sim('terminate', '$', 'org.khizanalibrary.app'); } catch { /* not on */ }
  await nap(1200);
  const t = Date.now(); d.sim('launch', '$', 'org.khizanalibrary.app'); const up = Date.now() - t;
  const born = await d.until('return performance.timeOrigin', 40e3, 60) - t;
  await d.until(`return document.querySelector('main')?.innerText.length > 40`, 40e3, 40); const page = Date.now() - t;
  await d.until(`const i = [...document.querySelectorAll('main img')].filter((x) => x.getBoundingClientRect().top < innerHeight && x.getClientRects().length); return i.length > 2 && i.every((x) => x.complete && x.naturalWidth)`, 40e3, 60).catch(() => {}); const pics = Date.now() - t;
  await nap(2500); const marks = await d.js(`return { drawn: window.__first, first: Math.round(performance.getEntriesByType('paint').find((x) => x.name === 'first-contentful-paint')?.startTime || 0), dom: Math.round(performance.getEntriesByType('navigation')[0]?.domContentLoadedEventEnd || 0) }`);
  return { launched: up, born: Math.round(born), page, pics, ...marks };
};
export default (d) => [
  ['ready', async () => { await d.open(); await d.place(); await past(d); return 1; }],
  ...[1, 2, 3, 4].map((n) => [`start ${n}`, () => ONE(d)]),
];
