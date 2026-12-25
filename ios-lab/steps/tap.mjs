// The first tap after typing, with everything the page heard of it.
import { nap } from '../tools/drive.mjs';

const EAR = `window.__ev = []; const t0 = performance.now();
  for (const k of ['touchstart', 'touchmove', 'touchend', 'touchcancel', 'mousemove', 'mousedown', 'mouseup', 'click', 'contextmenu', 'focusin', 'focusout', 'change'])
    window.addEventListener(k, (e) => { __ev.push(k + '@' + Math.round(performance.now() - t0) + ' ' + (e.target.dataset?.act || e.target.dataset?.in || e.target.tagName || e.target.nodeName) + (e.clientY ? ' y' + Math.round(e.clientY) : '') + (e.defaultPrevented ? ' prevented' : '')); }, true);
  window.addEventListener('resize', () => __ev.push('resize@' + Math.round(performance.now() - t0) + ' ' + innerHeight));
  new MutationObserver((m) => __ev.push('dom@' + Math.round(performance.now() - t0) + ' ' + m.length)).observe(document.querySelector('#app') || document.body, { childList: true, subtree: true });
  return 1;`;
export default (d) => [
  ['the welcome, new', async () => { d.sim('terminate', '$', 'org.khizanalibrary.app'); d.sim('uninstall', '$', 'org.khizanalibrary.app'); d.sim('install', '$', (await import('node:fs')).readFileSync('/tmp/app.path', 'utf8').trim()); await d.open(); await d.until('return !!document.querySelector("[data-in=welname]")'); console.log('     asked: ' + await d.allow(9000)); await d.place(); await nap(800); return d.js(EAR); }],
  ['typed', async () => { await d.tapOn('[data-in=welname]'); await nap(1200); await d.type('قارئ'); await nap(1500); return d.js('return [document.activeElement?.value, innerHeight, __ev.splice(0)]'); }],
  ['the tap', async () => { const p = await d.tapOn('[data-act=welgo]'); await nap(1500); await d.shot('tapped'); return { p, open: await d.js('return !!document.querySelector("[data-act=welgo]")'), ev: await d.js('return __ev') }; }],
];
