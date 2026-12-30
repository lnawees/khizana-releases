// When does iOS write down a window's own notes (UISceneSession.userInfo), and is the window (its persistentIdentifier) the same one once Khizana was
// ended by the system, and another once the reader put it away?
import { execFileSync, execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const APP = 'org.khizanalibrary.app';
const BEGUN = `return (document.querySelector('main')?.innerText || '').trim().length > 5`;
const pids = (what) => execSync(`pgrep -f "${what}" || true`, { encoding: 'utf8' }).trim().split('\n').filter(Boolean);
/** What the system has written of the app's windows: each file, how old, and the names and numbers in it. */
function seen(d) {
  const dir = path.join(d.sim('get_app_container', '$', APP, 'data').trim(), 'Library/Saved Application State'), out = [];
  const walk = (p) => { let l = []; try { l = fs.readdirSync(p, { withFileTypes: true }); } catch { return; } for (const e of l) { const f = path.join(p, e.name); if (e.isDirectory()) walk(f); else out.push(f); } };
  walk(dir);
  return out.map((f) => {
    const s = fs.statSync(f); let t = ''; try { t = execFileSync('plutil', ['-p', f], { encoding: 'utf8', maxBuffer: 2e7, stdio: ['ignore', 'pipe', 'ignore'] }); } catch { t = '?'; }
    const ids = [...new Set(t.match(/[0-9A-F]{8}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{12}/g) || [])].map((x) => x.slice(0, 8)), runs = [...new Set(t.match(/\b1[78]\d{11}(\.\d+)?\b/g) || [])];
    return `${path.basename(path.dirname(f))}/${path.basename(f)} ${Math.round((Date.now() - s.mtimeMs) / 100) / 10}s ${s.size} ${ids.join(',')} ${runs.join(',')}`;
  });
}
const RUN = `const m = window.__TAURI__?.core; return { run: window.KHIZANA_RUN }`;
export default (d) => {
  const start = async () => { d.front(); await d.until(BEGUN, 40e3, 60); return d.js(RUN); };
  const watch = async (secs) => { const o = {}; let t0 = Date.now(), was = ''; for (; Date.now() - t0 < secs * 1000;) { const s = seen(d).map((x) => x.replace(/ [\d.]+s /, ' ')).join(' | '); if (s !== was) { was = s; o[`${Math.round((Date.now() - t0) / 100) / 10}s`] = s; } await nap(400); } return o; };
  return [
    ['Khizana', async () => { await d.open(); console.log(`     asked: ${await d.allow(6e3)}`); await d.place(); await past(d); return { ...(await d.js(RUN)), files: seen(d) }; }],
    ['as it goes on', async () => watch(14)],
    ['out of sight', async () => { await d.home(); return watch(6); }],
    ['ended by the system, and on again', async () => { d.sim('terminate', '$', APP); await nap(1200); const gone = seen(d), r = await start(); return { gone, ...r, on: await watch(14) }; }],
    ['ended soon after it began', async () => { await d.home(); await nap(1000); d.sim('terminate', '$', APP); await nap(1000); const r = await start(); await nap(4000); await d.home(); await nap(1000); const before = seen(d); d.sim('terminate', '$', APP); await nap(1000); const after = seen(d), r2 = await start(); await nap(1500); return { first: r, before, after, second: r2, now: seen(d) }; }],
    ['put away by the reader, and on again', async () => {
      await nap(8000); const before = seen(d); const [w, h] = await d.js('return [screen.width, screen.height]'); d.off = { x: 0, y: 0 }; await d.home(); await nap(1500);
      await d.draw([[w / 2, h - 2], [w / 2, h * 0.75, 250], [w / 2, h * 0.52, 350]], 1300, 0); await nap(1200);
      for (let i = 0; i < 3 && pids('Khizana.app/Khizana').length; i++) { await d.draw([[w / 2, h * 0.5], [w / 2, h * 0.04, 140]]); await nap(1500); }
      const gone = seen(d); await d.home(); await nap(900); const r = await start(); return { before, away: !pids('x-none').length, gone, ...r, on: await watch(12) };
    }],
    ['ended by the system after that', async () => { await d.home(); await nap(2500); const before = seen(d); d.sim('terminate', '$', APP); await nap(1200); const r = await start(); return { before, ...r, on: await watch(12) }; }],
  ];
};
