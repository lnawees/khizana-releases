// A press on each of the widgets on the home screen, and what Khizana opens (WID-6).
import { nap } from '../tools/drive.mjs';
import { box, find, goHome } from './place.mjs';

const SEE = `return { text: document.body.innerText.replace(/\\s+/g, ' ').slice(0, 140), focus: document.activeElement?.tagName, tall: innerHeight, vv: Math.round(visualViewport.height) }`;
const Q = { button: "label BEGINSWITH 'أعمال هذ'", occasion: "label CONTAINS 'كانون' AND label CONTAINS '،' AND type != 'XCUIElementTypeIcon'", read: "label BEGINSWITH 'تابع القراءة:'", pin: "label == 'غرر الأصول'", search: "label BEGINSWITH 'ابحث عن كتاب'", tool: "label CONTAINS 'المعاجم'" };
export default (d) => [
  ['what the system sees', async () => { await goHome(d); const out = []; for (const [n, q] of Object.entries(Q)) { const l = await find(d, q, 1500) || []; for (const id of l) out.push([n, (await d.ask('GET', `${d.s}/element/${id}/attribute/label`)).value, await box(d, id)]); } return out; }],
  ...Object.entries(Q).map(([n, q]) => [`press: ${n}`, async () => {
    await goHome(d); const l = await find(d, q, 3000); if (!l) throw new Error('not on the home screen');
    const r = await box(d, l[0]); await d.tap(r.x + r.width / 2, r.y + r.height / 2); await nap(4000);
    await d.shot(n); return d.js(SEE);
  }]),
  ['Khizana closed, then the button', async () => {
    await goHome(d); d.sim('terminate', '$', 'org.khizanalibrary.app'); await nap(1000);
    const l = await find(d, Q.button, 3000), r = await box(d, l[0]); await d.tap(r.x + r.width / 2, r.y + r.height / 2); await nap(9000); await d.shot('cold'); return d.js(SEE);
  }],
  ['Khizana closed, then the search box', async () => {
    await goHome(d); d.sim('terminate', '$', 'org.khizanalibrary.app'); await nap(1000);
    const l = await find(d, Q.search, 3000), r = await box(d, l[0]); await d.tap(r.x + r.width / 2, r.y + r.height / 2); await nap(9000); await d.shot('cold-search'); return d.js(SEE);
  }],
];
