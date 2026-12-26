// dbl.mjs at a person's own pace: the second tap 90 to 330 ms after the first, made with the Mac's mouse on the Simulator's window (tools/click.swift).
import { execFileSync, execSync } from 'node:child_process';
import fs from 'node:fs';
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';
import { ACT, CLEAN, EARS, OPENERS, Q } from './dbl.mjs';

const osa = (...l) => { try { return execFileSync('osascript', l.flatMap((x) => ['-e', x]), { encoding: 'utf8', timeout: 25e3, stdio: ['ignore', 'pipe', 'pipe'] }).trim(); } catch (e) { return 'OSA ' + String(e.stderr || e.message).trim().slice(0, 200); } };
export default (d) => {
  const who = d.kind === 'pad' ? 'iPad' : 'iPhone'; let box, wide;
  const page = async (p) => { await d.js(CLEAN); await nap(500); await d.js(ACT(p)); await nap(1100); };
  const press = (x, y, ...pauses) => execFileSync('/tmp/click', [box[0] + ((x + d.off.x) * box[2]) / wide, box[1] + ((y + d.off.y) * box[2]) / wide, 45, ...pauses].map((n) => String(Math.round(n * 10) / 10)));
  return [
    ['the Simulator’s window in front', async () => {
      if (!fs.existsSync('/tmp/click')) execSync(`swiftc -O -o /tmp/click ${process.env.TOOLS}/click.swift`, { stdio: 'inherit' });
      execSync(`open -a Simulator --args -CurrentDeviceUDID ${fs.readFileSync(`/tmp/${d.kind}.udid`, 'utf8').trim()}`); await nap(9e3);
      const w = `(first window whose name contains "${who}")`, ask = (what) => osa(`tell application "System Events" to tell process "Simulator" to ${what}`);
      osa('tell application "Simulator" to activate'); ask(`perform action "AXRaise" of ${w}`);
      ask(`set position of ${w} to {20, 40}`); await nap(900);
      const parts = ask(`get {class, subrole, position, size} of UI elements of ${w}`), all = ask(`get {position, size} of ${w}`);
      const g = ask(`get {position, size} of (first UI element of ${w} whose subrole is "iOSContentGroup")`), nums = (s) => s.split(',').map((n) => parseFloat(n));
      box = nums(g); if (box.some(Number.isNaN)) { box = nums(all); box[1] += 28; box[3] -= 28; }
      return [parts, all, g, box];
    }],
    ['home', async () => { await d.open(); await d.place(); await past(d); await nap(900); wide = await d.js('return innerWidth < innerHeight ? Math.min(screen.width, screen.height) : Math.max(screen.width, screen.height)'); return [wide, d.off]; }],
    ['one tap is one tap', async () => { await page('drhome'); const p = await d.where('[data-act=drawer]'); await d.js(EARS); press(p.x, p.y); await nap(1500); const r = [await d.js(Q), await d.js('return __t.splice(0)')]; await d.shot('one'); if (!r[1].length) throw new Error(JSON.stringify(r)); return r; }],
    ...OPENERS.map(([name, where, css]) => [`twice on ${name}`, async () => {
      await page(where); if (!(await d.js(`return [...document.querySelectorAll(${JSON.stringify(css)})].some((e) => e.getClientRects().length)`))) return 'none here';
      let p = await d.where(css); press(p.x, p.y); await nap(1700); const once = await d.js(Q), out = [];
      for (const gap of [45, 90, 160, 240, 310]) {
        await page(where); p = await d.where(css); await d.js(EARS); press(p.x, p.y, gap); await nap(1700); const now = await d.js(Q), t = await d.js('return __t.splice(0)');
        out.push({ gap, same: now === once, now: now === once ? undefined : now, told: t.map((x) => x.replace(/^\d+/, (n) => n - parseInt(t[0], 10))).join(' | ') });
      }
      await d.shot(name.replace(/[^a-z]+/g, '-')); await d.js(CLEAN);
      if (out.some((o) => !o.same)) throw new Error(JSON.stringify([once, out])); return [once, out];
    }]),
  ];
};
