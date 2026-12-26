// PERF-4: the gold words of the drawn covers, as the worker draws them (packing.js) and as WebKit draws the same SVG in the page: the same dots?
// And that it is the worker that makes them here, not the page after it failed.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const TRY = `const { S } = await import('/js/state.js'), { nameKey } = await import('/js/coverpick.js'), { picSrc } = await import('/js/cover.js');
  const items = (S.online?.results?.items || []).slice(0, 60), foils = ['gold', 'silver', 'copper', 'white', 'black', 'navy'], w = new Worker('/js/packing.js');
  const ask = (svg, W, H) => new Promise((ok) => { w.onmessage = ({ data }) => ok(data[1]); w.onerror = (e) => ok(null); w.postMessage([1, svg, W, H]); setTimeout(() => ok(null), 8000); });
  const dots = (pic, W, H) => { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d', { willReadFrequently: true }); g.fillStyle = '#5A2726'; g.fillRect(0, 0, W, H); g.drawImage(pic, 0, 0); return [c, g.getImageData(0, 0, W, H).data]; };
  const load = (url) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = url; });
  let tried = 0, none = 0, nothing = 0, most = 0, mean = 0, over = 0, worst = null, took = 0;
  for (const [k, r] of items.entries()) for (const [side, foil, small, B] of [[k % 2, foils[k % 6], '', 186], [1 - k % 2, foils[(k + 3) % 6], '-s', 128]]) {
    const n = 'n' + r.id + '-' + nameKey(r.title).toString(16) + '-' + foil + '-' + side + small, q = await fetch(picSrc('kzcover:' + n)).catch(() => null); if (!q?.ok) { none++; continue; }
    const svg = await q.text(), W = B * 2, H = Math.round(B * 1.5) * 2, t0 = performance.now(), bytes = await ask(svg, W, H); took += performance.now() - t0; tried++; if (!bytes) { nothing++; continue; }
    const [ca, a] = dots(await load(URL.createObjectURL(bytes)), W, H), [cz, z] = dots(await load(URL.createObjectURL(new Blob([svg.replace('<svg ', '<svg width="' + W + '" height="' + H + '" ')], { type: 'image/svg+xml' }))), W, H);
    let sum = 0, big = 0, far = 0; for (let j = 0; j < a.length; j++) { const d = Math.abs(a[j] - z[j]); sum += d; if (d > big) big = d; if (d > 40) far++; }
    sum /= a.length; if (sum > mean) { mean = sum; worst = { n, W, big, far, a: ca.toDataURL(), z: cz.toDataURL() }; } if (big > most) most = big; over += far;
  }
  w.terminate(); return { tried, none, nothing, most, mean, over, took: Math.round(took / tried), worst };`;
export default (d) => [
  ['«الكتب»', async () => { await d.open(); await d.place(); await past(d); await d.js(`const { actions } = await import('/js/actions.js'); actions.allbooks(document.createElement('b'), {}); return 1`); await nap(5000); return d.js(`return { covers: document.querySelectorAll('.cvb').length, drawn: document.querySelectorAll('.cvok').length, made: [...document.querySelectorAll('.cvpic')].filter((i) => i.src.startsWith('blob:')).length }`); }],
  ['the same words', async () => { const r = await d.js(TRY); const fs = await import('node:fs'), path = await import('node:path'); for (const k of ['a', 'z']) if (r.worst?.[k]) { fs.writeFileSync(path.join(d.out, `word-${k}.png`), Buffer.from(r.worst[k].split(',')[1], 'base64')); delete r.worst[k]; } if (r.nothing || r.most > 60) throw new Error(JSON.stringify(r)); return r; }],
];
