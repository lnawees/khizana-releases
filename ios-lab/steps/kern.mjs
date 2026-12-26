// RDR-34: a canvas' widths against the page's own, word by word: a canvas standing by itself, and one in the page that has the
// page's `font-kerning` in its own style.
import { nap } from '../tools/drive.mjs';
import { toBook } from './reader.mjs';

const ASK = `const EM = 100, F = '"Khizana Print", Amiri, serif', W = ['وكان', 'يذكر', 'ركبوا', 'كان', '(', ')', 'ا ( ا', 'ا ) ا', '(مقتل', 'الحسين)', '(مقتل)', '«قال', 'قال»', '«', '»', '[', ']', '[قال]', '١٢', '(١٢)', '-', 'ا - ا', '!', 'ا ! ا', '؟', '،', 'ا، ا', '؛', ':', 'ا : ا', 'السّلام', 'اللّه', 'صلى', '﴿', '﴾', '* قال', 'ص ١٢ - ١٣'];
  const out = {}, make = (inPage, css = '') => { const c = document.createElement('canvas'); c.width = c.height = 1; if (inPage) { c.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;visibility:hidden;pointer-events:none;' + css; document.documentElement.append(c); } const x = c.getContext('2d'); x.font = '400 ' + EM + 'px ' + F; x.direction = 'rtl'; const has = ['fontKerning' in x, 'textRendering' in x, 'letterSpacing' in x]; x.fontKerning = 'none'; x.textRendering = 'geometricPrecision'; return [c, x, has]; };
  const A = make(false), B = make(true), C = make(true, 'font-kerning:none;text-rendering:geometricPrecision;direction:rtl;');
  const e = document.createElement('div'); e.style.cssText = 'position:fixed;top:0;left:0;visibility:hidden;white-space:pre;direction:rtl;font:400 ' + EM + 'px ' + F + ';font-kerning:none;text-rendering:geometricPrecision'; document.documentElement.append(e);
  for (const w of W) { e.textContent = w; const r = document.createRange(); r.selectNodeContents(e); const d = r.getBoundingClientRect().width; out[w] = [d, A[1].measureText(w).width - d, B[1].measureText(w).width - d, C[1].measureText(w).width - d].map((x) => +x.toFixed(1)); }
  const t0 = performance.now(); for (let i = 0; i < 2000; i++) A[1].measureText('قال' + i); const t1 = performance.now(); for (let i = 0; i < 2000; i++) C[1].measureText('قال' + i); const t2 = performance.now();
  e.remove(); B[0].remove(); C[0].remove(); return { has: A[2], ms2000: [Math.round(t1 - t0), Math.round(t2 - t1)], out }`;
export default (d) => [
  ['a book', async () => { const ms = await toBook(d); await nap(900); return ms; }],
  ['a canvas and the page', async () => d.js(ASK)],
];
