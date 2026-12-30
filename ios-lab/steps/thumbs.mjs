// Is it the system's own that a finger scrolls nothing while a thumb rests beside it? A plain page of two columns in a frame of its own, with no code of
// Khizana's near it: a thumb rests on one column, a finger draws the other; with no listener at all, and with one that only listens.
import { nap } from '../tools/drive.mjs';
const FRAME = (ears) => `document.getElementById('plainf')?.remove(); const f = document.createElement('iframe'); f.id = 'plainf'; f.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;border:0;z-index:99999;background:#fff';
  f.srcdoc = '<!doctype html><meta name=viewport content="width=device-width,user-scalable=no"><style>html,body{margin:0;height:100%;overflow:hidden}div{position:absolute;top:0;bottom:0;width:50%;overflow:auto}#a{left:0;background:#eef}#b{right:0;background:#efe}p{margin:0;height:80px;border-bottom:1px solid #999}</style><div id=a></div><div id=b></div>';
  document.body.appendChild(f); await new Promise((ok) => { f.onload = ok; }); const D = f.contentDocument; for (const id of ['a', 'b']) D.getElementById(id).innerHTML = Array.from({ length: 80 }, (_, i) => '<p>' + id + i + '</p>').join('');
  ${ears ? `for (const k of ['touchstart', 'touchmove', 'touchend']) f.contentWindow.addEventListener(k, () => {}, { capture: true, passive: ${ears === 'passive'} });` : ''} return 1`;
const AT = `const D = document.getElementById('plainf').contentDocument; return ['a', 'b'].map((id) => Math.round(D.getElementById(id).scrollTop))`;
export default (d) => {
  const none = (ms) => ({ type: 'pause', duration: ms }), down = { type: 'pointerDown', button: 0 }, up = { type: 'pointerUp', button: 0 };
  return [
    ['the app', async () => { await d.open(); await d.place(); await nap(1500); await d.turn('LANDSCAPE'); await nap(1800); await d.place(); return d.js('return [innerWidth, innerHeight]'); }],
    ...['', 'passive', 'asking'].map((ears) => [`a plain page, ${ears || 'no'} listeners`, async () => {
      await d.js(FRAME(ears)); await nap(900); const [w, h] = await d.js('return [innerWidth, innerHeight]'), y = h * 0.7, out = {};
      await d.draw([[w * 0.25, y], [w * 0.25, y - 220, 250]], 60); await nap(1500); out.alone = await d.js(AT);
      for (const [name, tx, fx] of [['thumb right, finger left', w - 24, w * 0.25], ['thumb left, finger right', 24, w * 0.75], ['thumb in the middle of the right, finger left', w * 0.75, w * 0.25]]) {
        await d.js(`const D = document.getElementById('plainf').contentDocument; for (const id of ['a', 'b']) D.getElementById(id).scrollTop = 1000; return 1`); await nap(500);
        await d.fingers([d.at(tx, y), down, none(400), none(0), none(30), none(250), none(60), none(0), none(200), up], [none(0), none(400), d.at(fx, y), down, none(30), d.at(fx, y - 220, 250), none(60), up, none(200), none(0)]); await nap(1500);
        out[name] = await d.js(AT);
      }
      return out;
    }]),
    ['away with it', async () => { await d.js(`document.getElementById('plainf')?.remove(); return 1`); await d.turn('PORTRAIT'); await nap(1200); return 1; }],
  ];
};
