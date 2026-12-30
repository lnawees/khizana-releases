// A page ended out of sight and read again: from when does it follow a finger? (iPadOS 27.2: a flick 4 s after did nothing, once)
import { execSync } from 'node:child_process';
import { nap } from '../tools/drive.mjs';
const end = () => { const p = execSync('pgrep -f "com.apple.WebKit.WebContent" || true', { encoding: 'utf8' }).trim().split('\n').filter(Boolean); if (p.length) execSync(`kill -9 ${p.join(' ')}`); };
const AT = `const m = document.querySelector('.reader [data-keep=main]'); return { top: m ? Math.round(m.scrollTop) : null, h: m?.scrollHeight, size: innerWidth + 'x' + innerHeight, foc: document.hasFocus(), vis: document.visibilityState, cls: document.body.className };`;
export default (d) => [0, 1, 2, 3].map((i) => [`ended, seen again, flicks (${i})`, async () => {
  if (!i) await d.open();
  await d.until(`return (document.querySelector('main')?.innerText || '').trim().length > 20`, 40e3); await nap(900);
  await d.js(`const { S } = await import('/js/state.js'), R = await import('/js/reader.js'); await R.openBook(S.books[0].id, 0, 40, null, { into: 400 }); return 1`); await nap(1500);
  await d.place();
  const kill = i < 3; // (the last: only out of sight, nothing ended)
  await d.home(); await nap(3000); if (kill) end(); await nap(800); d.front();
  await d.until(`return !!document.querySelector('.reader [data-keep=main]')`, 40e3); const t0 = Date.now(); await d.shot(`back-${i}`);
  const out = [];
  for (let k = 0; k < 5; k++) {
    const [w, h] = await d.js('return [innerWidth, innerHeight]'), a = await d.js(AT), at = Date.now() - t0;
    await d.draw([[w / 2, h * 0.7], [w / 2 + 3, h * 0.3, 140]]); await nap(900);
    const b = await d.js(AT); out.push([at, b.top - a.top, k ? '' : a]);
  }
  const dead = out.filter((x) => !x[1]).length;
  if (dead) { await d.shot(`dead-${i}`); throw new Error(JSON.stringify(out)); }
  return out;
}]);
