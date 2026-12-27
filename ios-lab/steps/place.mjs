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

/** A press by the system's own hand on what it sees by that name. */
export async function click(d, q, t = 8000) { const l = await find(d, q, t); if (!l) throw new Error(`not there: ${q}`); await d.ask('POST', `${d.s}/element/${l[0]}/click`, {}); }
/** What another program asks meanwhile (the Watch's notifications …) is sent away. */
const alone = async (d) => { for (let i = 0; i < 3; i++) { if (!await find(d, "label IN {'Don’t Allow', 'Not Now', 'Cancel'} AND type == 'XCUIElementTypeButton'", 700)) return; await click(d, "label IN {'Don’t Allow', 'Not Now', 'Cancel'} AND type == 'XCUIElementTypeButton'", 700); await nap(1200); } };

export default (d) => {
  const steps = [];
  const add = (page, name) => steps.push([`${name}`, async () => {
    await goHome(d); await alone(d); await goHome(d);
    const size = (await d.ask('GET', `${d.s}/window/size`)).value;
    await d.press(size.width / 2, size.height * .62, 1600); await nap(2500);
    if (!await find(d, "label == 'Edit' AND type == 'XCUIElementTypeButton'", 5000)) { await d.shot('no-edit'); console.log(await tree(d)); }
    await click(d, "label == 'Edit' AND type == 'XCUIElementTypeButton'"); await nap(2500);
    if (page === 0) { await d.shot('menu'); console.log(await tree(d)); }
    await click(d, "label == 'Add Widget'"); await nap(5000);
    if (page === 0) await d.shot('gallery');
    if (!await find(d, "type == 'XCUIElementTypeSearchField'", 12000)) { console.log(await tree(d)); throw new Error('no search'); }
    await click(d, "type == 'XCUIElementTypeSearchField'"); await nap(2000);
    await d.type('خزانة'); await nap(3500); await d.shot(`found-${page}`);
    const f = await find(d, "label CONTAINS 'خزانة' AND type != 'XCUIElementTypeSearchField' AND type != 'XCUIElementTypeKeyboard'", 6000);
    if (page === 0 || !f) console.log(await tree(d));
    if (!f) throw new Error('Khizana not found');
    const q = await box(d, f.at(-1)); await d.tap(q.x + q.width / 2, q.y + q.height / 2); await nap(5000);
    for (let i = 0; i < page; i++) { await d.draw([[size.width * .85, size.height * .5], [size.width * .12, size.height * .5, 180]]); await nap(1300); }
    await d.shot(`choice-${page}`); if (page === 0) console.log(await tree(d));
    await click(d, "label CONTAINS 'Add Widget' AND type == 'XCUIElementTypeButton'"); await nap(3500);
    await goHome(d); await nap(2500); await d.shot(`placed-${page}`);
  }]);
  // (the order of the bundle and its sizes: adiya M S L, read M S, pins M L, search M)
  for (const [i, n] of [[0, 'adiya medium'], [3, 'read medium'], [5, 'pins medium'], [7, 'search'], [1, 'adiya small'], [4, 'read small'], [2, 'adiya large'], [6, 'pins large']]) add(i, n);
  return steps;
};
