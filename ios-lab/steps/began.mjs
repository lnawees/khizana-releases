// When the page's own shade begins (a sheet comes, and goes), beside the frames in which the strips are told of it (api.js `setBars`, PLAT-5).
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
export default (d) => [
  ['with which frame the shade begins', async () => {
    await d.open(); await d.allow(6e3); await d.place(); await past(d); await nap(800);
    return d.js(`const { S } = await import('/js/state.js'), { render } = await import('/js/app.js'), { actions } = await import('/js/actions.js'), nap = (ms) => new Promise((f) => setTimeout(f, ms)), out = [], r = (x) => x == null ? x : Math.round(x * 10) / 10;
      for (let i = 0; i < 4; i++) {
        const seen = []; let n = 0; const f = (t) => { seen.push([r(t), r(performance.now())]); if (++n < 6) requestAnimationFrame(f); };
        requestAnimationFrame(f); const t0 = performance.now(); if (i % 2) { S.dialog = null; render(); } else actions.newshelf(document.createElement('b')); const done = performance.now(); await nap(170);
        out.push({ told: r(t0), drawn: r(done), frames: seen, starts: document.getAnimations().map((a) => [a.animationName || a.id || a.constructor.name, String(a.effect?.target?.className || '').slice(0, 24), r(a.startTime)]) }); await nap(800);
      }
      return out;`);
  }],
];
