// «المطبعة» on an iPhone held on its side: a paper's own size touched, and the box ends over the page's top edge: who moves the page, and when?
import fs from 'node:fs';
import path from 'node:path';
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const DOC = process.env.DOC || `${process.env.KZ || '/home/user/khizana'}/core/tests/fixtures/press/lists.docx`;
const LOG = `const L = window.__b = [], t0 = performance.now(), at = () => Math.round(performance.now() - t0); let was = ''; window.__bon = 1;
  const who = () => (new Error().stack || '').split('\\n').slice(2, 6).map((l) => l.replace(/tauri:\\/\\/localhost\\/js\\//, '').replace(/@/, ' ')).join(' < ');
  if (!window.__bw) { window.__bw = 1;
    const into = Element.prototype.scrollIntoView; Element.prototype.scrollIntoView = function (o) { const r = this.getBoundingClientRect(); __b.push(at() + ' INTO ' + (this.dataset?.in || this.className || this.tagName) + ' ' + JSON.stringify(o) + ' at ' + Math.round(r.top) + '-' + Math.round(r.bottom) + ' by ' + who()); return into.call(this, o); };
    for (const k of ['scrollTo', 'scrollBy', 'scroll']) { const f = window[k]; window[k] = function (...a) { __b.push(at() + ' ' + k + ' ' + JSON.stringify(a) + ' by ' + who()); return f.apply(window, a); }; }
    for (const k of ['resize', 'focusin', 'focusout', 'touchstart', 'touchend', 'click']) window.addEventListener(k, (e) => __b.push(at() + ' ' + k + ' ' + innerHeight + ' ' + (e.target?.dataset?.in || e.target?.tagName || '') + ' in ' + (document.activeElement?.dataset?.in || document.activeElement?.tagName)), true); }
  const step = () => { const e = document.querySelector('.prmyf input'); const r = e?.getBoundingClientRect(), s = [Math.round(r?.top), Math.round(r?.bottom), 'page ' + Math.round(scrollY), 'most ' + (document.scrollingElement.scrollHeight - document.scrollingElement.clientHeight), 'h ' + innerHeight, 'vv ' + Math.round(visualViewport.height) + '+' + Math.round(visualViewport.offsetTop), document.querySelector('header.top') ? 'head ' + Math.round(document.querySelector('header.top').getBoundingClientRect().bottom) : ''].join(','); if (s !== was) { was = s; __b.push(at() + ' ' + s); } if (__bon) requestAnimationFrame(step); }; requestAnimationFrame(step); return 1`;
export default (d) => [
  ['the tool', async () => { await d.open(); await d.place(); await past(d);
    const data = d.local ? '/tmp' : d.sim('get_app_container', '$', 'org.khizanalibrary.app', 'data').trim(), f = path.join(data, 'tmp', path.basename(DOC));
    fs.mkdirSync(path.dirname(f), { recursive: true }); fs.copyFileSync(DOC, f);
    await d.js(`const P = await import('/js/presstool.js'); await P.pressTake([${JSON.stringify(f)}], false); return 1`, 60e3); await nap(2500); return d.js('return [innerWidth, innerHeight]'); }],
  ...[1, 2].map((n) => [`the box, ${n}`, async () => {
    await d.js(`const { S } = await import('/js/state.js'); document.activeElement?.blur(); S.press.full = true; S.press.piece = 'page'; (await import('/js/app.js')).render(); return 1`); await nap(1300); await d.shot(`before-${n}`);
    await d.js(LOG); await d.tapOn('.prmyf input'); await nap(2500); await d.shot(`keys-${n}`); const r = await d.js('window.__bon = 0; return __b.join(" | ")'); await d.js('document.activeElement.blur(); return 1'); await nap(1200); return r; }]),
  ['the first page again', async () => { await d.js(`const { S } = await import('/js/state.js'); S.press = null; S.view = 'library'; (await import('/js/app.js')).render(); return 1`); await nap(900); return 1; }],
];
