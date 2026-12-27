// The home screen's pages, one after the other (tools/icons.sh put the widgets on them).
import { nap } from '../tools/drive.mjs';
import { goHome } from './place.mjs';

export async function onPage(d, n) {
  await goHome(d); await goHome(d);
  const size = (await d.ask('GET', `${d.s}/window/size`)).value;
  for (let i = 0; i < n; i++) { await d.draw([[size.width * .85, size.height * .82], [size.width * .1, size.height * .82, 180]]); await nap(1300); }
}
export default (d) => [0, 1, 2, 3].map((n) => [`page ${n + 1}`, async () => { await onPage(d, n); await nap(1200); await d.shot(`page-${n + 1}`); }]);
