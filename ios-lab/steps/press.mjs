// A press on each of the widgets on the home screen, and what Khizana opens (WID-6). The pages are those of run/*-home-*.sh.
import { nap } from '../tools/drive.mjs';
import { box, find, goHome } from './place.mjs';
import { onPage } from './pages.mjs';

const SEE = `return { text: document.body.innerText.replace(/\\s+/g, ' ').slice(0, 140), focus: document.activeElement?.tagName, tall: innerHeight, vv: Math.round(visualViewport.height) }`;
const Q = {
  button: [0, "label BEGINSWITH 'أعمال هذ'"], occasion: [0, "label CONTAINS 'كانون' AND label CONTAINS '،' AND type != 'XCUIElementTypeIcon'"], read: [0, "label BEGINSWITH 'تابع القراءة:'"], pin: [0, "label == 'غرر الأصول'"],
  search: [1, "label BEGINSWITH 'ابحث عن كتاب'"], tool: [1, "label CONTAINS 'المعاجم'"], small: [1, "label BEGINSWITH 'أعمال هذ' OR label BEGINSWITH 'الأحد' OR label BEGINSWITH 'ليلة'"], large: [2, "label CONTAINS 'كانون' AND label CONTAINS '،' AND type != 'XCUIElementTypeIcon'"],
};
/** The first of them that stands on the screen, with its place. */
async function seen(d, q, t = 5000) {
  for (const id of await find(d, q, t) || []) { const r = await box(d, id); if (r.width > 8 && r.x >= 0 && r.x + r.width <= 1400 && r.y > 0) return r; }
  return null;
}
async function press(d, n, wait) {
  const [page, q] = Q[n]; await onPage(d, page);
  const r = await seen(d, q); if (!r) { await d.shot(`no-${n}`); throw new Error('not on the home screen'); }
  await d.tap(r.x + r.width / 2, r.y + r.height / 2); 
  // (what it opens is there: the start of the program is over and the page has words)
  await d.until(`return document.body.innerText.replace(/\\s+/g, '').length > 30`, 40e3).catch(() => {});
  await nap(wait); await d.shot(n); return d.js(SEE);
}
export default (d) => [
  ...Object.keys(Q).map((n) => [`press: ${n}`, () => press(d, n, 4500)]),
  ...['button', 'search'].map((n) => [`Khizana closed, then: ${n}`, async () => { await goHome(d); d.sim('terminate', '$', 'org.khizanalibrary.app'); await nap(1000); return press(d, n, 9000); }]),
];
