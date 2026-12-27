// The same presses on an iPad: each part is pressed where the screen itself says it stands (WID-6).
import { nap } from '../tools/drive.mjs';
import { onPage } from './pages.mjs';
import { goHome } from './place.mjs';

const has = (w) => `return document.body.innerText.slice(0, 900).includes('${w}')`;
const Q = [
  ['button', 0, /^أعمال هذا اليوم$/, has('أعمال يوم الأحد')], ['occasion', 0, /^فتح خيبر/, has('فتح خيبر')], ['read', 0, /^تابع القراءة:/, has('كفاية الأصول')],
  ['pin', 0, /^رسالة في الطهارة$/, has('رسالة في الطهارة')], ['search', 0, /^ابحث عن كتاب/, `return document.activeElement?.tagName === 'INPUT'`], ['tool', 0, /المعاجم/, has('المعاجم')],
  ['large', 1, /^المبعث/, has('المبعث')],
];
/** Every part with a name on the screen: [name, x, y, width, height]. */
async function parts(d) {
  const t = String((await d.ask('GET', `${d.s}/source?format=description`)).value || '');
  return [...t.matchAll(/(Button|Other|StaticText|Link|Icon), 0x[0-9a-f]+, \{\{([-\d.]+), ([-\d.]+)\}, \{([\d.]+), ([\d.]+)\}\}.*?label: '([^'\n]*)'/g)].filter((m) => m[1] !== 'Icon').map((m) => [m[6], +m[2], +m[3], +m[4], +m[5]]);
}
export default (d) => [
  ...Q.map(([n, page, q, there]) => [`press: ${n}`, async () => {
    await onPage(d, page);
    const l = await parts(d), p = l.find((x) => q.test(x[0]) && x[3] > 8);
    if (!p) { console.log(l.map((x) => x.join(' ')).join('\n').slice(0, 1500)); throw new Error('not on the home screen'); }
    const t0 = Date.now();
    await d.tap(p[1] + p[3] / 2, p[2] + Math.min(p[4] / 2, 40)); await nap(1500);
    const ok = await d.until(there, 60e3).then(() => true, () => false);
    await nap(1500); await d.shot(n);
    if (!ok) throw new Error(`opened something else: ${await d.js(`return document.body.innerText.replace(/\\s+/g, ' ').slice(0, 160)`)}`);
    return { ms: Date.now() - t0, at: p };
  }]),
  ['Khizana closed, then the button', async () => {
    await goHome(d); d.sim('terminate', '$', 'org.khizanalibrary.app'); await onPage(d, 0);
    const p = (await parts(d)).find((x) => Q[1][2].test(x[0])); await d.tap(p[1] + p[3] / 2, p[2] + p[4] / 2); await nap(1500);
    const ok = await d.until(Q[1][3], 60e3).then(() => true, () => false); await nap(1500); await d.shot('closed'); if (!ok) throw new Error('something else'); return 'right';
  }],
];
