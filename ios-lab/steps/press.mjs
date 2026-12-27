// A press on each of the widgets on the home screen, and what Khizana opens (WID-6). The pages are those of run/*-home-*.sh.
import { nap } from '../tools/drive.mjs';
import { box, find, goHome } from './place.mjs';
import { onPage } from './pages.mjs';

const SEE = `return { text: document.body.innerText.replace(/\\s+/g, ' ').slice(0, 140), focus: document.activeElement?.tagName, tall: innerHeight, vv: Math.round(visualViewport.height) }`;
const ICON = "type != 'XCUIElementTypeIcon'", OCC = `label CONTAINS 'فتح خيبر' AND ${ICON}`;
// each: its page of the home screen, its name there, and what must stand in Khizana after it
const has = (w) => `return document.body.innerText.slice(0, 400).includes('${w}')`;
const NIGHT_OR_DAY = `return /أعمال (يوم الأحد|هذه الليلة)/.test(document.body.innerText.slice(0, 400))`;     // (by the hour it is tried at)
const Q = {
  button: [0, "label BEGINSWITH 'أعمال هذ'", NIGHT_OR_DAY],
  occasion: [0, OCC, has('فتح خيبر')],
  read: [0, "label BEGINSWITH 'تابع القراءة:'", has('كفاية الأصول')],
  pin: [0, "label == 'رسالة في الطهارة'", has('رسالة في الطهارة')],
  search: [1, "label BEGINSWITH 'ابحث عن كتاب'", `return document.activeElement?.tagName === 'INPUT'`],
  tool: [1, "label CONTAINS 'المعاجم'", has('المعاجم')],
  small: [1, "label CONTAINS 'أعمال هذا اليوم' OR label CONTAINS 'أعمال هذه الليلة' OR label BEGINSWITH 'الأحد،' OR label BEGINSWITH 'ليلة الاثنين'", NIGHT_OR_DAY],
  large: [2, OCC, has('فتح خيبر')],
};
// (a part of a widget says where it stands in its widget: here is where each widget stands on an iPhone 17's screen)
const AT = { button: [26.3, 90], occasion: [26.3, 90], read: [26.3, 290.7], pin: [26.3, 491.3], search: [26.3, 290.7], tool: [26.3, 290.7], small: [26.3, 90], large: [26.3, 90] };
// (an iPad's home screen is not listed for the finger: where each part stands on an iPad (A16)'s, by its picture; pages of run/a26-pad-*.sh)
const PAD = { button: [0, 234, 171], occasion: [0, 193, 88], read: [0, 586, 129], pin: [0, 281, 287], search: [0, 562, 250], tool: [0, 580, 307], small: [0, 164, 451], large: [1, 302, 241] };
/** The first of them that stands on the screen, with its place. */
async function seen(d, q, t = 40000) {
  for (const id of await find(d, q, t) || []) { const r = await box(d, id); if (r.width > 8 && r.x >= 0 && r.x + r.width <= 1400 && r.y >= 0) return r; }
  return null;
}
async function press(d, n) {
  const [first, q, there] = Q[n], pad = d.kind === 'pad' && PAD[n], page = pad ? pad[0] : first; await onPage(d, page);
  let at = pad && pad.slice(1);
  if (!at) {
    const r = await seen(d, q), [ox, oy] = AT[n]; if (!r) { await d.shot(`no-${n}`); throw new Error('not on the home screen'); }
    at = [ox + r.x + r.width / 2, oy + r.y + Math.min(r.height / 2, 40)];
  }
  const t0 = Date.now(); await d.tap(...at); await nap(1500);
  const ok = await d.until(there, 60e3).then(() => true, () => false), ms = Date.now() - t0;
  await nap(1500); await d.shot(n); const s = await d.js(SEE);
  if (!ok) throw new Error(`opened something else: ${JSON.stringify(s)}`);
  return { ms, ...s };
}
const ONLY = process.env.ONLY?.split(' ');
export default (d) => [
  ...(ONLY || Object.keys(Q)).map((n) => [`press: ${n}`, () => press(d, n)]),
  ...(ONLY ? [] : ['occasion', 'search']).map((n) => [`Khizana closed, then: ${n}`, async () => { await goHome(d); d.sim('terminate', '$', 'org.khizanalibrary.app'); await nap(1000); return press(d, n); }]),
];
