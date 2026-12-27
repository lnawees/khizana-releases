// The four widgets put on the home screen by a finger, as a reader does it: a long press, «Edit», «Add Widget», Khizana's, each size.
import { nap } from '../tools/drive.mjs';

/** What the system shows now, by a predicate; null when it is not there within `t` ms. */
export async function find(d, q, t = 6000) {
  for (const end = Date.now() + t; ;) {
    const r = await d.ask('POST', `${d.s}/elements`, { using: 'predicate string', value: q }).catch(() => null);
    const l = (r?.value || []).map((x) => x['element-6066-11e4-a52e-4f735466cecf'] || x.ELEMENT);
    if (l.length) return l;
    if (Date.now() > end) return null;
    await nap(300);
  }
}
export const box = async (d, id) => (await d.ask('GET', `${d.s}/element/${id}/rect`)).value;
export async function hit(d, q, t) { const l = await find(d, q, t); if (!l) throw new Error(`not there: ${q}`); const r = await box(d, l[0]); await d.tap(r.x + r.width / 2, r.y + r.height / 2); return r; }
export const goHome = async (d) => { await d.ask('POST', '/wda/homescreen', {}); await nap(1500); d.off = { x: 0, y: 0 }; await d.session(); };
const tree = async (d) => String((await d.ask('GET', `${d.s}/source?format=description`)).value || '').split('\n').filter((l) => /label|Button|identifier/.test(l)).slice(0, 120).join('\n');

export default (d) => {
  const steps = [];
  const add = (page, name) => steps.push([`${name}`, async () => {
    await goHome(d);
    const size = (await d.ask('GET', `${d.s}/window/size`)).value;
    await d.press(size.width / 2, size.height * .62, 1600); await nap(1200);
    if (page === 0) await d.shot('edit');
    if (!await find(d, "label == 'Add Widget' OR label == 'Edit'", 5000)) { await d.shot('no-edit'); console.log(await tree(d)); }
    const e = await find(d, "label == 'Edit' AND type == 'XCUIElementTypeButton'", 1500);
    if (e) { const r = await box(d, e[0]); await d.tap(r.x + r.width / 2, r.y + r.height / 2); await nap(900); }
    await hit(d, "label == 'Add Widget'", 5000); await nap(2500);
    if (page === 0) await d.shot('gallery');
    const s = await find(d, "type == 'XCUIElementTypeSearchField'", 6000); if (!s) { console.log(await tree(d)); throw new Error('no search'); }
    const r = await box(d, s[0]); await d.tap(r.x + r.width / 2, r.y + r.height / 2); await nap(1200);
    await d.type('خزانة'); await nap(2500); await d.shot(`found-${page}`);
    const f = await find(d, "label CONTAINS 'خزانة' AND type != 'XCUIElementTypeSearchField' AND type != 'XCUIElementTypeKeyboard'", 5000);
    if (!f) { console.log(await tree(d)); throw new Error('Khizana not found'); }
    const q = await box(d, f.at(-1)); await d.tap(q.x + q.width / 2, q.y + q.height / 2); await nap(3500);
    for (let i = 0; i < page; i++) { await d.draw([[size.width * .85, size.height * .5], [size.width * .12, size.height * .5, 180]]); await nap(1300); }
    await d.shot(`choice-${page}`);
    await hit(d, "label CONTAINS 'Add Widget' AND type == 'XCUIElementTypeButton'", 5000); await nap(2500);
    await goHome(d); await nap(1500); await d.shot(`placed-${page}`);
  }]);
  // (the order of the bundle and its sizes: adiya M S L, read M S, pins M L, search M)
  for (const [i, n] of [[0, 'adiya medium'], [3, 'read medium'], [5, 'pins medium'], [7, 'search'], [1, 'adiya small'], [4, 'read small'], [2, 'adiya large'], [6, 'pins large']]) add(i, n);
  return steps;
};
