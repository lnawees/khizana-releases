// A finger at random (iPadOS 27.2) missed «إلغاء الاختيار» of «صفحة المصادر»: it stood elsewhere than where it had been measured, half a second after
// the page was opened. Where it stands, frame by frame, as the page opens by a tap on its cover; then the button tapped as the walk did.
import { nap } from '../tools/drive.mjs';
import { past, toHome } from './look.mjs';

const P = `const { S, home } = await import('/js/state.js'), { render } = await import('/js/app.js'), { actions } = await import('/js/actions.js'); const nap = (ms) => new Promise((r) => setTimeout(r, ms)); const act = (n, x = {}) => { const b = document.createElement('button'); Object.assign(b.dataset, x); return actions[n](b); };`;
const WATCH = `window.__w = []; const t0 = performance.now(); let was = ''; const top = (s) => { const r = document.querySelector(s)?.getBoundingClientRect(); return r && r.height ? [Math.round(r.top), Math.round(r.height)] : null; };
  const step = () => { const s = JSON.stringify({ btn: top('[data-act="srcclear"]'), box: top('main input'), head: top('header.top'), main: top('main'), y: Math.round(scrollY), h: innerHeight, vv: Math.round(visualViewport.offsetTop) }); if (s !== was) { was = s; window.__w.push(Math.round(performance.now() - t0) + ' ' + s); } if (performance.now() - t0 < 5000) requestAnimationFrame(step); }; step();
  for (const k of ['touchstart', 'touchend', 'click']) addEventListener(k, (e) => window.__w.push(Math.round(performance.now() - t0) + ' ' + k + ' ' + (e.target.localName || e.target.nodeName) + '.' + (e.target.className || '') + ' ' + Math.round(e.changedTouches?.[0]?.clientX ?? e.clientX) + ',' + Math.round(e.changedTouches?.[0]?.clientY ?? e.clientY)), true); return 1`;
const once = async (d, wait) => {
  await d.js(`${P} home({ ask: false }); await nap(900); return 1`);
  const c = await d.js(`const e = document.querySelector('main [data-act="sources"]'); e.scrollIntoView({ block: 'center' }); await new Promise((r) => setTimeout(r, 600)); const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }`);
  await d.js(WATCH); await d.tap(c.x, c.y); await nap(wait);
  const b = await d.js(`const e = document.querySelector('[data-act="srcclear"]'); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, w: Math.round(r.width), h: Math.round(r.height) }`);
  if (b) { await d.tap(b.x, b.y); await nap(1200); }
  const w = await d.js(`${P} const w = window.__w; const left = S.src?.ids?.length; if (!left) { S.src.ids = [String(S.books.find((x) => !x.scanned).id)]; } return { w, left }`);
  return { b, left: w.left, w: w.w };
};
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); await toHome(d); return d.js(`${P} await act('sources'); await nap(900); S.src.ids = [String(S.books.find((x) => !x.scanned).id)]; render(); await nap(300); return [innerWidth, innerHeight, S.src.ids.length]`); }],
  ['from the home page', async () => { for (const wait of [420, 700, 900]) { const r = await once(d, wait); console.log(`     waited ${wait}: ${JSON.stringify(r).slice(0, 1800)}`); } return 'told'; }],
  ['after a book read on its side, turned upright', async () => {
    for (const wait of [420, 900]) {
      await d.turn('LANDSCAPE'); await nap(900);
      await d.js(`${P} await act('open', { id: S.books.find((x) => !x.scanned).id }); await nap(1500); return 1`);
      await d.draw([[500, 500], [500, 260, 200]]); await nap(800); await d.turn('PORTRAIT'); await nap(600); await d.draw([[400, 700], [400, 400, 200]]); await nap(700);
      const r = await once(d, wait); console.log(`     waited ${wait}: ${JSON.stringify(r).slice(0, 1800)}`);
    }
    return 'told';
  }],
];
