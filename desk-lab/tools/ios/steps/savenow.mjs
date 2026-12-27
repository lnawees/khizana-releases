// The saving window that still stands from `saves` (its last tap came while the window was rising): «Save» pressed now that it is still, and the file copied.
import fs from 'node:fs';
import path from 'node:path';
import { nap } from '../drive.mjs';
export default (d) => [['the standing window saves', async () => {
  const at = d.sim('get_app_container', '$', 'com.apple.DocumentsApp', 'groups').trim(), own = at.split('\n').map((l) => l.trim().split(/\t|\s{2,}/)).find((l) => /FileProvider\.LocalStorage/.test(l[0]));
  const dir = path.join(own[1], 'File Provider Storage', 'كتب'), had = new Set(fs.readdirSync(dir)), all = [];
  const go = (n) => { const r = n.rect || {}; if (/^(save|حفظ)$/i.test(n.label || '') && r.width > 0 && n.isVisible !== '0') all.push([r.x + r.width / 2, r.y + r.height / 2, n.type]); for (const c of n.children || []) go(c); };
  go((await d.ask('GET', `${d.s}/source?format=json`)).value); if (!all.length) throw new Error('no window');
  await d.tap(all[0][0] - d.off.x, all[0][1] - d.off.y);
  const r = await d.until(`const { S } = await import('/js/state.js'); const D = S.dialog; return D && !D.busy && (D.done || D.error) ? JSON.stringify({ done: D.done, error: D.error }) : null`, 60000); await nap(500); await d.shot('sources-done');
  return { all, r, f: fs.readdirSync(dir).filter((f) => !had.has(f)).map((f) => { fs.copyFileSync(path.join(dir, f), path.join(process.env.OUT || '/tmp', 'sources.pdf')); return `${f} ${fs.statSync(path.join(dir, f)).size} b`; }) };
}]];
