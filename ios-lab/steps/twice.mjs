// `scrollBy` on this iPhone's WebKit: how far it goes (told 300), in the page itself and in a box; what `scrollTo` and `scrollIntoView` do.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const ASK = `const f = document.createElement('iframe'); f.remove(); const two = () => new Promise((r) => setTimeout(r, 350)), out = [];
  const own = Object.getOwnPropertyDescriptor(window, 'scrollBy'); // (Khizana's own in its place?)
  const pad = document.createElement('div'); pad.style.cssText = 'height:9000px'; document.body.append(pad);
  const box = document.createElement('div'); box.style.cssText = 'position:fixed;left:0;top:80px;width:200px;height:300px;overflow-y:auto;background:#fff;z-index:99999'; box.innerHTML = '<div style="height:9000px"></div>'; document.body.append(box);
  await two();
  const say = async (k, get, go) => { const a = get(); go(); const b = get(); await two(); out.push(k + ': ' + Math.round(b - a) + ' at once, ' + Math.round(get() - a) + ' after'); };
  const W = () => scrollY, B = () => box.scrollTop;
  await say('page scrollBy 300', W, () => window.scrollBy(0, 300));
  await say('page scrollBy {300}', W, () => window.scrollBy({ top: 300 }));
  await say('page scrollTo +300', W, () => window.scrollTo(0, scrollY + 300));
  await say('box scrollBy 300', B, () => box.scrollBy(0, 300));
  await say('box scrollBy 300 again', B, () => box.scrollBy(0, 300));
  await say('box scrollTop += 300', B, () => { box.scrollTop += 300; });
  await say('box scrollBy smooth 300', B, () => box.scrollBy({ top: 300, behavior: 'smooth' }));
  await say('box scrollBy -300', B, () => box.scrollBy(0, -300));
  box.remove(); pad.remove(); window.scrollTo(0, 0);
  return [navigator.userAgent.slice(-60), String(window.scrollBy).slice(0, 40), out];`;
export default (d) => [
  ['home', async () => { await d.open(); await d.place(); await past(d); return 1; }],
  ['scrollBy', () => d.js(ASK, 20e3)],
];
