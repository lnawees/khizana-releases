// A tap 0.3 to 0.7 s after typing never reaches the app on an iPhone with iOS 26.5 (lost2.mjs): the keyboard, which is another program's there, has
// it. How far over the keyboard does it reach, is it so when the keys on the screen are touched, and does anything asked of the box change it?
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const WAITS = (process.env.WAITS || '300,450,600').split(',').map(Number), TIMES = +(process.env.TIMES || 2);
const KEYS = { a: [42, 664], s: [82, 664], d: [122, 664] }; // (on the screen of an iPhone 402 points wide)
const EARS = `if (!window.__l) { window.__l = []; for (const k of ['touchstart', 'click']) window.addEventListener(k, (e) => __l.push(k), true); } __l.length = 0; return 1`;
const WAYS = {
  'over the keyboard by 40': {}, 'by 80': { up: 80 }, 'by 120': { up: 120 }, 'by 220': { up: 220 },
  'the keys on the screen touched, by 40': { keys: 1 }, 'the keys touched, by 120': { keys: 1, up: 120 },
  'no correction, by 40': { attr: 'autocorrect=off spellcheck=false autocapitalize=off autocomplete=off' }, 'a search box, by 40': { attr: 'type=search' }, 'an address box, by 40': { attr: 'inputmode=url' }, 'a tall box, by 40': { tag: 'textarea' },
};
const some = (process.env.ONLY || '').split('|').filter(Boolean);
export default (d) => [
  ['home', async () => { await d.open(); await d.place(); await past(d); await nap(800); return d.off; }],
  ...Object.entries(WAYS).filter(([k]) => !some.length || some.some((x) => k.includes(x))).map(([way, o]) => [way, async () => {
    const heard = [], v = [];
    for (let i = 0; i < TIMES; i++) for (const w of WAITS) {
      await d.js(`document.activeElement?.blur(); document.querySelector('#labbox')?.remove(); return 1`); await nap(1000);
      await d.js(`const b = document.createElement('div'); b.id = 'labbox'; b.style.cssText = 'position:fixed;inset:0;background:#fff;z-index:99999'; b.innerHTML = '<${o.tag || 'input'} ${o.attr || ''} style="position:absolute;left:20px;bottom:${(o.up || 40) + 60}px;width:300px;height:40px;font-size:18px;border:1px solid"></${o.tag || 'input'}><button style="position:absolute;left:40px;bottom:${(o.up || 40) - 20}px;width:90px;height:40px">x</button>'; document.body.append(b); return 1`); await nap(300);
      await d.tapOn(`#labbox ${o.tag || 'input'}`); await nap(1500);
      await d.until('return innerHeight < 600', 8e3).catch(() => heard.push('NO KEYBOARD')); await nap(500); await d.js(EARS);
      if (o.keys) { for (const k of 'asd') await d.tap(KEYS[k][0] - d.off.x, KEYS[k][1] - d.off.y); } else await d.type('abc def');
      await nap(w); const p = await d.where('#labbox button'); await d.tap(p.x, p.y); await nap(700);
      const l = await d.js(`return [__l.length, document.querySelector('#labbox ${o.tag || 'input'}').value, innerHeight - ${p.y}]`);
      let again = ''; if (!l[0]) { await d.tap(p.x, p.y); await nap(500); again = `(${Math.round(p.y + d.off.y)}, again ${await d.js('return __l.length')})`; }
      heard.push(`${w}:${l[0] ? 1 : 0}${again}`); v.push(l[1]); if (!i && w === WAITS[0]) await d.shot(way.replace(/[^a-z0-9]+/g, '-'));
    }
    return `${heard.join(' ')}   ${[...new Set(v)].join('|')}`; }]),
];
