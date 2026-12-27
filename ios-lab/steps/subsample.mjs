// From how many dots on does WebKit on iOS read a JPEG at half its size as soon as it stands a hair smaller than it is? The same drawing (small letters)
// kept at five sizes as the program keeps a PDF's page (JPEG 0.9), each shown smaller than it is, beside the same picture drawn to that size on a canvas.
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const cut = (d, name) => {
  const f = `/tmp/ss-${name}.png`, o = path.join(d.out, `ss-${name}.png`);
  execFileSync('xcrun', ['simctl', 'io', d.udid, 'screenshot', '--type=png', f], { stdio: 'ignore' });
  execFileSync('sips', ['-c', '900', '1400', '--cropOffset', '200', '100', f, '--out', o], { stdio: 'ignore' });
};
// (the left 700 dots: the picture as an <img>; the right 700: the canvas)
const SHOW = (w, by) => `const k = devicePixelRatio, W = ${w}, H = Math.round(W * 1.414), src = document.createElement('canvas'); src.width = W; src.height = H; const c = src.getContext('2d');
  c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); c.fillStyle = '#111'; const px = Math.round(12 / ${by} * k); c.font = px + 'px serif'; c.direction = 'rtl'; c.textAlign = 'right';
  for (let y = px * 1.5, n = 0; y < H; y += px * 1.6, n++) c.fillText('الحمد لله رب العالمين والصلاة والسلام على محمد وآله الطاهرين ' + n + ' وبعد فهذه رسالة في الأصول العملية كتبتها لنفسي ولمن شاء من إخواني المشتغلين', Math.min(W, 700 / ${by}), y);
  const blob = await new Promise((r) => src.toBlob(r, 'image/jpeg', 0.9)), url = URL.createObjectURL(blob);
  document.getElementById('lab-ss')?.remove(); const box = document.createElement('div'); box.id = 'lab-ss'; box.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#888;direction:ltr';
  const at = (x) => { const v = document.createElement('div'); v.style.cssText = 'position:absolute;top:' + 200 / k + 'px;left:' + x / k + 'px;width:' + 690 / k + 'px;height:' + 900 / k + 'px;overflow:hidden'; box.append(v); return v; };
  const i = new Image(); i.src = url; await i.decode(); const w = Math.round(W * ${by}), h = Math.round(H * ${by}); i.style.cssText = 'display:block;max-width:none;width:' + w / k + 'px;height:' + h / k + 'px'; at(100).append(i);
  const t = document.createElement('canvas'); t.width = w; t.height = h; const x = t.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(src, 0, 0, w, h); t.style.cssText = i.style.cssText; at(800).append(t);
  document.body.append(box); return { dots: W * H, kb: Math.round(blob.size / 1024), shown: [w, h] }`;
export default (d) => [
  ['Khizana', async () => { await d.open(); await d.place(); await past(d); return d.js('return [innerWidth, innerHeight, devicePixelRatio]'); }],
  ...[[1640, 0.8], [1900, 0.8], [1960, 0.8], [2360, 0.99], [2360, 0.8], [2360, 0.6]].map(([w, by]) => [`${w} wide, shown at ${by}`, async () => {
    const a = await d.js(SHOW(w, by)); await nap(900); cut(d, `${w}-${by}`); return a;
  }]),
  ['taken away', () => d.js(`document.getElementById('lab-ss')?.remove(); return 1`)],
];
