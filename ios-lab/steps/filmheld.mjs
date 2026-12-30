// QRN-3: a verse held by a finger that trembles, as every real one does, filmed: does what is chosen flash between the verse and the system's own word?
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

export default (d) => [
  ['the Quran, page 5', async () => { await d.open(); await d.place(); await past(d); await d.js(`const { openBook } = await import('/js/reader.js'); await openBook(1000003442, 0, 4); return 1`); await d.until(`return document.querySelectorAll('.mushaf .mw').length > 60`, 30e3); await nap(3000); return d.js('return [innerWidth, innerHeight]'); }],
  ...['still', 'trembling'].map((how) => [`held, ${how}`, async () => {
    const f = path.join(d.out, `${d.kind}-held-${how}.mp4`), p = spawn('xcrun', ['simctl', 'io', d.udid, 'recordVideo', '--codec=h264', '--force', f], { stdio: 'ignore' });
    await nap(2000);
    const [w, h] = await d.js('return [innerWidth, innerHeight]'), x = w * 0.25, y = h * 0.36;
    const a = [d.at(x, y), { type: 'pointerDown', button: 0 }, { type: 'pause', duration: 300 }];
    if (how === 'still') a.push({ type: 'pause', duration: 2200 }); else for (let i = 1; i < 37; i++) a.push(d.at(x + [0, 2, 3, 1, -2, -3, -1][i % 7], y + [0, 1, -1, 2, -2][i % 5], 30), { type: 'pause', duration: 30 });
    a.push({ type: 'pointerUp', button: 0 });
    await d.fingers(a); await nap(1800);
    p.kill('SIGINT'); await new Promise((r) => { p.on('exit', r); setTimeout(r, 60e3); });
    execFileSync('avconvert', ['--preset', 'Preset1280x720', '--source', f, '--output', f.replace('.mp4', '-small.mp4'), '--replace'], { stdio: 'ignore' }); fs.rmSync(f);
    const r = await d.js(`const C = await import('/js/mushaf-core.js'); const v = C.chosenVerses(); getSelection().removeAllRanges(); return v`); await nap(900); return r; }]),
];
