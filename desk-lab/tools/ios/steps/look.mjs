// What the steps share: what stands on the screen, and how a movement went.
import { nap } from '../drive.mjs';

/** What can be pressed on the screen now, and where the page stands. */
export const LOOK = `const vis = (e) => { const r = e.getBoundingClientRect(); if (r.width < 3 || r.height < 3 || r.bottom <= 0 || r.top >= innerHeight || r.right <= 0 || r.left >= innerWidth) return false; const x = Math.max(0, Math.min(innerWidth - 1, r.x + r.width / 2)), y = Math.max(0, Math.min(innerHeight - 1, r.y + r.height / 2)), t = document.elementFromPoint(x, y); return t && (e === t || e.contains(t) || t.contains(e)); };
  return { cls: document.body.className, size: innerWidth + 'x' + innerHeight, zoom: visualViewport.scale, top: Math.round(scrollY), acts: [...document.querySelectorAll('[data-act],[data-menu],button,a')].filter(vis).slice(0, 70).map((e) => (e.dataset.act || e.dataset.menu || e.tagName) + ':' + (e.innerText || e.getAttribute('aria-label') || '').replace(/\\s+/g, ' ').slice(0, 30)) };`;

/** Follows what scrolls while `move` runs: how many frames, the longest wait between two, how far it went, and whether it ever
 *  went back against its way (a jump). `css` is what scrolls («» for the page). */
export async function follow(d, move, { css = '', rest = 1500 } = {}) {
  await d.js(`const el = ${JSON.stringify(css)} ? document.querySelector(${JSON.stringify(css)}) : null;
    const F = window.__follow = { on: true, f: [] };
    const top = () => (el ? el.scrollTop : scrollY);
    const step = (t) => { F.f.push([Math.round(t * 10) / 10, Math.round(top() * 10) / 10]); if (F.on) requestAnimationFrame(step); };
    requestAnimationFrame(step); return el ? el.className : 'page';`);
  await move();
  await nap(rest);
  return d.js(`const F = window.__follow; F.on = false; const f = F.f; let worst = 0, late = 0, back = 0, backBy = 0, dir = 0;
    for (let i = 1; i < f.length; i++) { const dt = f[i][0] - f[i - 1][0], dy = f[i][1] - f[i - 1][1]; if (dt > worst) worst = dt; if (dt > 34) late++; if (Math.abs(dy) > 0.5) { const s = Math.sign(dy); if (dir && s !== dir) { back++; backBy = Math.max(backBy, Math.abs(dy)); } dir = s; } }
    const big = []; for (let i = 1; i < f.length; i++) { const dy = Math.abs(f[i][1] - f[i - 1][1]); if (dy > 160) big.push([i, Math.round(dy)]); }
    return { frames: f.length, worst: Math.round(worst), late, from: f[0]?.[1], to: f.at(-1)?.[1], back, backBy: Math.round(backBy), big: big.slice(0, 6) };`);
}

/** As one who has just installed it: nothing kept from before. */
export async function fresh(d) {
  if (d.local) return d.open();
  const fs = await import('node:fs');
  try { d.sim('terminate', '$', 'org.khizanalibrary.app'); } catch { /* not on */ }
  d.sim('uninstall', '$', 'org.khizanalibrary.app');
  d.sim('install', '$', fs.readFileSync('/tmp/app.path', 'utf8').trim());
  return d.open();
}
/** Everything the page hears of a finger, and what is drawn meanwhile: kept in window.__ev. */
export const EAR = `window.__ev = []; const t0 = performance.now();
  for (const k of ['touchstart', 'touchmove', 'touchend', 'touchcancel', 'mousemove', 'mousedown', 'mouseup', 'click', 'contextmenu', 'focusin', 'focusout', 'change'])
    window.addEventListener(k, (e) => { __ev.push(k + '@' + Math.round(performance.now() - t0) + ' ' + (e.target.dataset?.act || e.target.dataset?.in || e.target.tagName || e.target.nodeName) + (e.clientY ? ' y' + Math.round(e.clientY) : '') + (e.defaultPrevented ? ' prevented' : '')); }, true);
  window.addEventListener('resize', () => __ev.push('resize@' + Math.round(performance.now() - t0) + ' ' + innerHeight));
  document.addEventListener('scroll', () => __ev.push('scroll@' + Math.round(performance.now() - t0) + ' ' + Math.round(scrollY)));
  new MutationObserver((m) => __ev.push('dom@' + Math.round(performance.now() - t0) + ' ' + m.length)).observe(document.querySelector('#app') || document.body, { childList: true, subtree: true });
  return 1;`;

/** Through the welcome and the first lines, to the home page; the system's question about notifications answered. */
export async function past(d) {
  await d.until('return document.body?.innerText.length > 20');
  // (PLAT-17: the screen as it was last seen lies over the page till what stood open is there again: a tap before that is lost)
  await d.until(`return !(await import('/js/state.js')).live.coming`, 8e3, 100).catch(() => {}); await nap(250);
  if (await d.js(`return !!document.querySelector('[data-in=welname]')`)) {
    await d.tapOn('[data-in=welname]'); await nap(900); await d.type('قارئ'); await nap(300); await d.tapOn('[data-act=welgo]'); await nap(1200);
  }
  // (PLAT-19: Apple's first screen asks for no name)
  if (await d.js(`return !!document.querySelector('[data-act=welgo]')`)) { await d.shot('first-screen'); await d.tapOn('[data-act=welgo]'); await nap(1200); }
  // (the lines a place shows the first time one comes to it, FST-1: looked at once in first.mjs, then off)
  if (!(await d.js(`return JSON.parse(localStorage.getItem('khizana.firsts') || '{}').off`))) {
    await d.js(`localStorage.setItem('khizana.firsts', JSON.stringify({ off: true })); setTimeout(() => location.reload(), 50); return 1`);
    await nap(1500);
    await d.until('return document.body?.innerText.length > 20');
    await nap(800);
    console.log(`     asked: ${await d.allow(12e3)}`);
  }
}
export async function skipLines(d, wait = 3000) {
  for (const end = Date.now() + wait; Date.now() < end; await nap(200)) if (await d.js(`return !!document.querySelector('.fst-skip')`)) { await nap(500); await d.tapOn('.fst-skip'); await nap(500); return true; }
  return false;
}
/** Back to the home page by «رجوع», or through the side menu, as a reader goes. */
export async function toHome(d) {
  for (let i = 0; i < 6 && !(await d.js(`return !!document.querySelector('main.home, .page.home') && !document.querySelector('.overlay')`)); i++) {
    if (await d.js(`return !!document.querySelector('.overlay')`)) await d.tap(200, 30);
    else if (await d.js(`return document.body.classList.contains('bover') && !document.body.classList.contains('mbars')`)) await d.tap(200, 420); // (a book's page alone: its bars first)
    else if (await d.where('[data-act=back]', '', 0).then((p) => d.tap(p.x, p.y)).catch(() => null) === null) { if (await d.js(`return document.body.matches('.phone')`)) { await d.tapOn('[data-act=drawer]'); await nap(800); await d.tapOn('[data-act=drhome]'); } else await d.tapOn('[data-act=home], .rail2 [data-act=drhome]'); } // (an iPad on its side has the computer's look)
    await nap(900);
  }
}
