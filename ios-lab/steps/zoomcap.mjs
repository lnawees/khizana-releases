// What CSS `zoom` does in this WebKit, and how a thing made bigger by it is measured (SET-7 leans on it).
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const TRY = `
  const o = { cap: 'currentCSSZoom' in Element.prototype, supports: CSS.supports('zoom', '1.5'), ua: navigator.userAgent.slice(-52) };
  const w = document.createElement('div');
  w.style.cssText = 'position:fixed;left:0;top:100px;width:300px;height:300px;overflow:auto;z-index:99999;background:#fff;color:#000;direction:ltr';
  w.innerHTML = '<div id="kza" style="width:200px;height:300px;zoom:1.5;font:20px/20px Courier;position:relative"><span id="kzs">abcdefgh</span><div id="kzb" style="position:absolute;left:10px;top:40px;width:50px;height:30px;background:red"></div><div id="kzc" style="position:absolute;left:10px;top:80px;width:50px;height:30px;transform:translate(10px,10px);background:blue"></div></div>';
  document.body.append(w);
  const $ = (id) => document.getElementById(id), n = (x) => Math.round(x * 10) / 10;
  const R = (e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.width, r.height].map(n); };
  const g = document.createRange(); g.setStart($('kzs').firstChild, 2); g.setEnd($('kzs').firstChild, 4);
  o.a = R($('kza')); o.b = R($('kzb')); o.c = R($('kzc')); o.words = R(g); o.lines = [...g.getClientRects()].map((r) => [r.left, r.top, r.width, r.height].map(n));
  o.off = [$('kza').offsetWidth, $('kzb').offsetLeft, $('kzb').offsetTop, $('kzb').offsetWidth, $('kza').clientWidth];
  o.box = [w.scrollHeight, w.scrollWidth, w.clientHeight];
  o.css = getComputedStyle($('kza')).width + ' ' + getComputedStyle($('kza')).fontSize;
  const at = (x, y) => document.elementFromPoint(x, y)?.id || '-';
  o.at = { 'b as standard (52, 180)': at(52, 180), 'b as old (35, 122)': at(35, 122) };
  const c = document.caretRangeFromPoint?.(60, 115); o.caret = c ? [c.startContainer.nodeName, c.startOffset] : null;
  w.scrollTop = 60; o.scrolled = R($('kza')); o.near = R($('kzb'));
  w.remove();
  return o;`;
export default (d) => [
  ['home', async () => { await d.open(); await d.place(); await past(d); await nap(500); }],
  ['css zoom', () => d.js(TRY)],
];
