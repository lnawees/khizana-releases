// «رجوع» drawn in from the edge, filmed: the round arrow under the finger, and the page after it.
import { spawn } from 'node:child_process';
import path from 'node:path';
import { nap } from '../tools/drive.mjs';
import { finger } from './edge.mjs';
import { past, toHome } from './look.mjs';

export default (d) => [
  ['home', async () => { await d.open(); await d.place(); await past(d); return 1; }],
  ['filmed', async () => {
    const [W] = await d.js('return [innerWidth]');
    await toHome(d); await nap(300); await d.tapOn('[data-act=allbooks]'); await nap(1900);
    const p = spawn('xcrun', ['simctl', 'io', d.udid, 'recordVideo', '--codec=h264', '--force', path.join(d.out, `${d.kind}-edge.mp4`)], { stdio: 'ignore' });
    await nap(1500);
    await d.draw(finger(W - 1, W - 60, 300, 305, 400), 500, 8); await nap(900); // a little: let go
    await d.draw(finger(W - 1, W - 170, 500, 520, 450), 400, 8); await nap(1500); // far: back
    await d.tapOn('[data-act=drawer]'); await nap(900);
    await d.draw(finger(W - 1, W - 170, 500, 520, 220), 0, 8); await nap(1200); // the side menu closed by it
    p.kill('SIGINT'); await new Promise((r) => { p.on('exit', r); setTimeout(r, 8000); });
    return d.js(`return [document.querySelector('main')?.className, document.body.className]`);
  }],
];
