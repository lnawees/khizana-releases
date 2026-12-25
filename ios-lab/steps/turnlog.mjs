// The iPad turned while a book is read: where the words at its head stand, drawing by drawing.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const WORDS = `const m = document.querySelector('[data-keep=main]'), t = m.getBoundingClientRect().top, rg = document.createRange();
  const boxes = [...m.querySelectorAll('[data-text]')];
  const letters = (b) => { const o = [], w = document.createTreeWalker(b, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) for (let i = 0; i < n.data.length; i++) if (/\\S/.test(n.data[i])) o.push([n, i]); return o; };
  const top = ([n, i]) => { rg.setStart(n, i); rg.setEnd(n, i + 1); return rg.getBoundingClientRect().top - t; };`;
const MARK = `${WORDS} for (const b of boxes) { const r = b.getBoundingClientRect(); if (r.bottom < t + 8) continue; const l = letters(b); for (let i = 0; i < l.length; i += 1) { const y = top(l[i]); if (y >= 4) { const s = l.slice(i, i + 28).map(([n, j]) => n.data[j]).join(''); window.__eye = { idx: b.dataset.idx, s }; return [b.dataset.idx, s, Math.round(y), innerWidth]; } } } return null;`;
const WATCH = `const { S } = await import('/js/state.js'); window.__w = []; const t0 = performance.now(); let was = '';
  if (!window.__tl) { window.__tl = 1; const say = (k) => window.__w?.push([Math.round(performance.now() - window.__t0), '    ' + k]); for (const k of ['resize', 'orientationchange']) window.addEventListener(k, () => say(k + ' ' + innerWidth), true); window.addEventListener('scroll', (e) => say('scroll ' + (e.target.className || e.target.nodeName) + ' ' + Math.round(e.target.scrollTop ?? scrollY)), true); }
  window.__t0 = t0;
  const one = () => { const m = document.querySelector('[data-keep=main]'); if (m) { const t = m.getBoundingClientRect().top, e = window.__eye, b = m.querySelector('[data-text][data-idx="' + e.idx + '"]'); let y = 'gone';
    if (b) { const l = []; const w = document.createTreeWalker(b, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) for (let i = 0; i < n.data.length; i++) if (/\\S/.test(n.data[i])) l.push([n, i]); const at = l.map(([n, j]) => n.data[j]).join('').indexOf(e.s); if (at < 0) y = 'lost'; else { const g = document.createRange(); g.setStart(l[at][0], l[at][1]); g.setEnd(l[at][0], l[at][1] + 1); y = Math.round(g.getBoundingClientRect().top - t); } }
    const f = S.reader.flow; const s = [y, innerWidth, 'top ' + Math.round(m.scrollTop), 'over ' + Math.round(f?.over ?? -1), f?.from + '-' + f?.to, 'high ' + m.scrollHeight, 'raw ' + m.querySelectorAll('.raw').length, 'idx ' + S.reader.idx].join(' '); if (s !== was) { was = s; __w.push([Math.round(performance.now() - t0), s]); } }
    if (performance.now() - t0 < 6000) requestAnimationFrame(one); }; one(); return 1`;
const flicks = async (d, n) => { const w = await d.js('return [innerWidth, innerHeight]'); for (let i = 0; i < n; i++) { await d.draw([[w[0] / 3, w[1] * 0.8], [w[0] / 3, w[1] * 0.25, 110]]); await nap(300); } await nap(3500); };
const turned = (d, o) => [`turned ${o}`, async () => { const a = await d.js(MARK); await d.js(WATCH); await d.turn(o); await nap(4500); const w = await d.js('return __w'); return `${JSON.stringify(a)}\n  ` + w.slice(0, 46).map((x) => x.join(': ')).join('\n  '); }];
export default (d) => [
  ['a book on its side', async () => { await d.open(); await d.place(); await past(d); await d.turn('LANDSCAPE'); await nap(1800); await d.place(); await d.tapOn('[data-act=mybooks]'); await nap(1300); await d.tapOn('main [data-act=open]', ''); await d.until(`return !!document.querySelector('.reader [data-keep=main]')?.innerText.trim()`, 20e3, 60); await d.js(`const R = await import('/js/reader.js'); const { S } = await import('/js/state.js'); await R.gotoPage(S.reader.part, 0); return 1`); await nap(1500); await flicks(d, 4); return d.js(MARK); }],
  turned(d, 'PORTRAIT'), turned(d, 'LANDSCAPE'),
  ['farther', async () => { await d.js(`const R = await import('/js/reader.js'); const { S } = await import('/js/state.js'); await R.gotoPage(S.reader.part, 60); return 1`); await nap(1500); await d.place(); await flicks(d, 1); return d.js(MARK); }],
  turned(d, 'PORTRAIT'), turned(d, 'LANDSCAPE'), turned(d, 'PORTRAIT'),
];
