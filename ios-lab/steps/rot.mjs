// Which way a simulator is turned: the app in front, then the system's own Settings.
import { nap } from '../tools/drive.mjs';
export default (d) => [
  ['the app', async () => { await d.open(); await nap(2500); return d.js('return [innerWidth, innerHeight, screen.width, screen.height]'); }],
  ['asked now', async () => (await d.ask('GET', `${d.s}/orientation`)).value],
  ['on its side', async () => { const w = await d.turn('LANDSCAPE'); await d.shot('side'); return [w, await d.js('return [innerWidth, innerHeight]')]; }],
  ['upright', async () => [await d.turn('PORTRAIT'), await d.js('return [innerWidth, innerHeight]')]],
  ['Settings on its side', async () => { d.sim('launch', '$', 'com.apple.Preferences'); await nap(3000); await d.session(); let e = ''; try { await d.ask('POST', `${d.s}/orientation`, { orientation: 'LANDSCAPE' }); } catch (x) { e = x.message; } await nap(2500); await d.shot('settings'); return [e, (await d.ask('GET', `${d.s}/orientation`)).value]; }],
  ['and upright', async () => { try { await d.ask('POST', `${d.s}/orientation`, { orientation: 'PORTRAIT' }); } catch { /* told above */ } d.sim('terminate', '$', 'com.apple.Preferences'); return 1; }],
];
