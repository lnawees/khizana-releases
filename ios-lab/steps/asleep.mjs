// Khizana put to sleep by the system the moment its pictures are taken, as on a real iPad (a simulator lets it run on), and opened
// again: filmed, for whatever is seen that is not the page as it was.
import { execSync, spawn } from 'node:child_process';
import path from 'node:path';
import { nap } from '../tools/drive.mjs';

const AT = `const { S } = await import('/js/state.js'); const m = document.querySelector('.reader [data-keep=main]'), a = m?.querySelector('article[data-pidx="' + S.reader?.idx + '"]'); return { inner: innerWidth + 'x' + innerHeight, doc: document.documentElement.clientWidth, view: S.view, idx: S.reader?.idx, dy: a ? Math.round(a.getBoundingClientRect().top - m.getBoundingClientRect().top) : null, born: Math.round(performance.timeOrigin) % 1e7, vis: document.visibilityState };`;
const READ = `const m = document.querySelector('.reader .paper, main'); return !!m && m.innerText.trim().length > 20`;
const pids = (what) => execSync(`pgrep -f "${what}" || true`, { encoding: 'utf8' }).trim().split('\n').filter(Boolean);
/** Out of sight; stopped as soon as the system says `word` of its pictures (or after `most` ms). */
async function sleep(d, word, most) {
  const said = spawn('xcrun', ['simctl', 'spawn', d.udid, 'log', 'stream', '--style', 'compact', '--info', '--predicate', 'process == "Khizana" AND subsystem == "com.apple.WebKit"'], { stdio: ['ignore', 'pipe', 'ignore'] });
  await nap(2500);
  const all = () => [...pids('Khizana.app/Khizana'), ...pids('com.apple.WebKit.WebContent')];
  let at = 0;
  const t0 = Date.now(), stop = (why) => { if (!at) { at = Date.now() - t0; execSync(`kill -STOP ${all().join(' ')} || true`); console.log(`     asleep ${at} ms after: ${why}`); } };
  said.stdout.on('data', (b) => { if (String(b).includes(word)) stop(word); });
  await d.home();
  await nap(most); stop('nothing said');
  said.kill();
  return () => execSync(`kill -CONT ${all().join(' ')} || true`);
}
export default (d) => ['_beginLiveResize', 'didCompleteSnapshotSequence', 'view visibility state changed 1 -> 0', 'willBeginSnapshotSequence'].map((word, i) => [`asleep at «${word}»`, async () => {
  if (!i) { await d.open(); await d.turn('PORTRAIT').catch((e) => console.log(`     ${e.message}`)); }
  await d.open(); await d.until(READ, 40e3); await nap(1200);
  await d.js(`const { S } = await import('/js/state.js'), R = await import('/js/reader.js'); await R.openBook(S.books[0].id, 0, 40, null, { into: 400 }); return 1`); await nap(1500);
  const was = await d.js(AT), wake = await sleep(d, word, 4000); await nap(1500);
  const film = path.join(d.out, `${d.kind}-asleep-${i}.mp4`), rec = spawn('xcrun', ['simctl', 'io', d.udid, 'recordVideo', '--codec', 'h264', '--force', film], { stdio: 'ignore' });
  await nap(2500); wake(); d.front(); await nap(4500); rec.kill('SIGINT'); await nap(1500);
  await d.shot(`awake-${i}`); const at = await d.js(AT);
  if (at.born !== was.born || at.idx !== was.idx || Math.abs(at.dy - was.dy) > 2) throw new Error(JSON.stringify({ was, at }));
  return { was, at };
}]);
