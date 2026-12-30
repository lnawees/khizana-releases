// The system's own file windows put away by a finger drawn down, or by their button: the page is told each time.
import fs from 'node:fs';
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const ASK = `window.kzPick = 'waiting'; import('/js/api.js').then((m) => m.pickFiles()).then((p) => { window.kzPick = p; }, (e) => { window.kzPick = 'error: ' + e; }); return 1`;
const save = (p) => `window.kzSave = 'waiting'; window.__TAURI__.core.invoke('plugin:khizana|save_file', { path: ${JSON.stringify(p)}, name: 'x.txt', mime: 'text/plain' }).then((r) => { window.kzSave = r; }, (e) => { window.kzSave = 'error: ' + e; }); return 1`;
/** Where the system's window over the app stands (points of the screen), by what the finger's helper sees. */
async function sheet(d) {
  for (let i = 0; i < 20; i++) {
    for (const q of ['XCUIElementTypeNavigationBar', 'XCUIElementTypeToolbar']) {
      try {
        const e = (await d.ask('POST', `${d.s}/elements`, { using: 'class name', value: q })).value;
        if (e.length) { const id = Object.values(e[0])[0]; return (await d.ask('GET', `${d.s}/element/${id}/rect`)).value; }
      } catch { /* not yet */ }
    }
    await nap(500);
  }
  return null;
}
// (by the top of the system's window, in its middle: slowly at first, as a finger does)
const down = async (d) => {
  const r = await sheet(d), size = (await d.ask('GET', `${d.s}/window/size`)).value;
  const x = size.width / 2, y = r ? Math.max(r.y - 16, 30) : 60, to = Math.min(size.height - 10, y + size.height * 0.75);
  await d.draw([[x - d.off.x, y - d.off.y], [x - d.off.x, y + 40 - d.off.y, 160], [x - d.off.x, to - d.off.y, 320]]);
  return { r, size, from: [x, y], to };
};
const button = async (d, names) => {
  for (const n of names) {
    try { const e = (await d.ask('POST', `${d.s}/element`, { using: 'accessibility id', value: n })).value; await d.ask('POST', `${d.s}/element/${Object.values(e)[0]}/click`, {}); return n; } catch { /* another name */ }
  }
  throw new Error(`none of ${names}`);
};
const make = (d) => { const c = d.sim('get_app_container', '$', 'org.khizanalibrary.app', 'data').trim(), f = `${c}/tmp/kz-${Date.now()}.txt`; fs.writeFileSync(f, 'خزانة'); return f; };
export default (d) => [
  ['home', async () => { await d.open(); await d.place(); await past(d); return 1; }],
  ['the window of files', async () => { await d.js(ASK); await nap(3500); await d.shot('picker'); return sheet(d); }],
  ['drawn down', async () => { const at = await down(d); await nap(2500); await d.shot('picker-down'); return [at, await d.js('return window.kzPick')]; }],
  ['again, and its own button', async () => { const was = await d.js('return window.kzPick'); await d.js(ASK); await nap(3000); await d.shot('picker-2'); const b = await button(d, ['Cancel', 'إلغاء', 'Close', 'إغلاق', 'close']); await nap(1500); return [was, b, await d.js('return window.kzPick')]; }],
  ['«حفظ باسم», drawn down', async () => { const f = make(d); await d.js(save(f)); await nap(3500); await d.shot('save'); const at = await down(d); await nap(2500); await d.shot('save-down'); return [at, await d.js('return window.kzSave'), fs.existsSync(f) ? 'its file is still there' : 'its file is gone']; }],
  ['«حفظ باسم», kept', async () => { const f = make(d); await d.js(save(f)); await nap(3500); const b = await button(d, ['Save', 'حفظ', 'Move', 'Copy']); await nap(3000); await d.shot('save-kept'); return [b, await d.js('return window.kzSave'), fs.existsSync(f) ? 'its file is still there' : 'its file is gone']; }],
  ['the page answers', () => d.js('return [innerWidth, innerHeight, document.visibilityState]')],
];
