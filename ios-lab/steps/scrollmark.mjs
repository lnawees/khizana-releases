// KID-10: the thin line that shows how far down the page is, on an iPad's wide page: where it begins and how long it is, frame by frame
// while the page glides (WebKit tells the place of the bar over the page only once it rests)
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
import { P, BOOKS } from './longs.mjs';

export default (d) => [
  ['Khizana, on its side', async () => { await d.open(); await d.turn('LANDSCAPE'); await nap(1800); await d.place(); await past(d); return d.js('return [innerWidth, innerHeight, document.body.className]'); }],
  ['the line while «كتبي» glides', async () => {
    const [w, h] = await d.js(`${P} ${BOOKS} S.libView = 'covers'; act('mybooks'); await nap(1200); return [innerWidth, innerHeight];`);
    await d.js(`const l = window.kzL = [], t0 = performance.now(), e = document.querySelector('.kzscroll'); window.kzOn = true; (function f() { if (!window.kzOn) return; const head = document.querySelector('header.top').getBoundingClientRect(); l.push([Math.round(performance.now() - t0), Math.round(scrollY), Math.round(head.bottom), parseInt(e.style.top), parseInt(e.style.height), e.className]); requestAnimationFrame(f); })(); return 1`);
    for (let i = 0; i < 3; i++) await d.draw([[w / 2, h * 0.8], [w / 2 + 4, h * 0.25, 70]]);
    await d.shot('scrollmark'); await nap(3000);
    const l = await d.js('window.kzOn = false; return window.kzL'), of = (k) => { const s = l.map((x) => x[k]); return `${Math.min(...s)} to ${Math.max(...s)} (${new Set(s).size} values)`; };
    const said = `${l.length} frames, ${l[0][1]} to ${l.at(-1)[1]} | the bar's foot ${of(2)} | the line begins ${of(3)} | its length ${of(4)}`;
    if (new Set(l.map((x) => x[3])).size > 1) throw new Error(said);
    return said;
  }],
];
