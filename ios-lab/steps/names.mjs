// What the home screen's pages are called to a finger and to VoiceOver.
import { onPage } from './pages.mjs';
export default (d) => [0, 1, 2].map((n) => [`names ${n + 1}`, async () => {
  await onPage(d, n);
  const t = String((await d.ask('GET', `${d.s}/source?format=description`)).value || '').split('\n').filter((l) => /[\u0621-\u064a]/.test(l));
  console.log(t.map((l) => l.replace(/0x[0-9a-f]+, /, '').slice(0, 260)).join('\n'));
}]);
