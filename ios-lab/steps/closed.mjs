// Khizana ended by the system, then opened by a widget, again and again: its place, and never one more window (WID-6).
import { nap } from '../tools/drive.mjs';
import { goHome } from './place.mjs';
import { onPage } from './pages.mjs';
const T = { read: [26.3 + 260, 290.7 + 60, 'كفاية الأصول'], occasion: [26.3 + 130, 90 + 30, 'فتح خيبر'], button: [26.3 + 161, 90 + 140, 'أعمال يوم الأحد'] };
const wins = (d) => d.js(`return (await import('/js/windows.js')).winCount()`);
export default (d) => ['read', 'occasion', 'button', 'occasion'].map((n) => [`closed, then ${n}`, async () => {
  const was = await wins(d).catch(() => '?');
  await nap(2500); await goHome(d); await nap(2500); d.sim('terminate', '$', 'org.khizanalibrary.app'); await onPage(d, 0);
  await d.tap(T[n][0], T[n][1]); await nap(2000);
  const ok = await d.until(`return document.body.innerText.slice(0, 500).includes('${T[n][2]}')`, 60e3).then(() => true, () => false); await nap(2500); await d.shot(n);
  const now = await wins(d); if (!ok) throw new Error('something else opened'); return { was, now };
}]);
