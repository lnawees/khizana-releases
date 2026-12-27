// The home screen's pages, one after the other (tools/icons.sh put the widgets on them).
import { nap } from '../tools/drive.mjs';
import { goHome } from './place.mjs';

export async function onPage(d, n) {
  await goHome(d);
  const size = (await d.ask('GET', `${d.s}/window/size`)).value;
  for (let i = 0; i < 7; i++) { await d.draw([[size.width * .12, size.height * .84], [size.width * .9, size.height * .84, 160]]); await nap(500); } // beyond the first page, to Today
  for (let i = 0; i <= n; i++) { await d.draw([[size.width * .85, size.height * .82], [size.width * .1, size.height * .82, 180]]); await nap(1300); }
}
export default (d) => [-1, 0, 1, 2, 3].map((n) => [`page ${n + 1}`, async () => { await onPage(d, n); await nap(1200); await d.shot(`page-${n + 1}`); }]);
