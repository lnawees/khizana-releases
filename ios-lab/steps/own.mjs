// A book of «كتب خزانة» (protected, PROT-*): downloaded, read, searched in, its words copied.
import { nap } from '../tools/drive.mjs';
import { past } from './look.mjs';

const LIST = `const { api } = await import('/js/api.js'); const r = await api('net_search', { site: 'khizana', q: '', own: true, sort: 'place', limit: 24 }); return r.items.map((x) => ({ id: x.id, t: x.title, owned: x.owned ?? null }))`;
const N = `const { api } = await import('/js/api.js'); return (await api('books')).length`;
const TEXT = `const m = document.querySelector('.reader [data-keep=main]'); return m ? { n: m.innerText.length, at: m.innerText.replace(/\\s+/g, ' ').slice(0, 140), where: document.querySelector('.pgwhere')?.innerText.replace(/\\s+/g, ' ') || document.querySelector('[data-in=pagejump]')?.value || '' } : null`;
export default (d) => {
  let one = null;
  return [
    ['home', async () => { await d.open(); await d.place(); await past(d); await nap(1500); return d.js(N); }],
    ['one of them downloaded', async () => {
      const all = await d.until(`const x = await (async () => { ${LIST} })(); return x.length ? x : null`, 60e3);
      one = all.find((x) => x.owned == null); if (!one) throw new Error('all are here already');
      const was = await d.js(N), t = Date.now();
      await d.js(`const { openCard } = await import('/js/online.js'); openCard(${JSON.stringify(one.id)}, 'khizana'); return 1`);
      await d.until(`return !!document.querySelector('.overlay [data-act=netaddall]')`, 20e3); await nap(900); await d.shot('card');
      await d.tapOn('.overlay [data-act=netaddall]'); const went = Date.now();
      await d.until(`const n = await (async () => { ${N} })(); return n > ${was}`, 120e3); await nap(800); await d.shot('here');
      return [one.t, { card: went - t, down: Date.now() - went - 800 }];
    }],
    ['read', async () => {
      const id = await d.js(`return (await (async () => { ${LIST} })()).find((x) => x.id === ${JSON.stringify(one.id)}).owned`);
      await d.js(`const { openBook } = await import('/js/reader.js'); openBook(${id}, 0, 6); return 1`);
      await d.until(`const m = document.querySelector('.reader [data-keep=main]'); return (m?.innerText.length || 0) > 200`, 30e3); await nap(900); await d.shot('read'); return d.js(TEXT);
    }],
    ['read on', async () => { const [w, h] = await d.js('return [innerWidth, innerHeight]'); for (let i = 0; i < 5; i++) { await d.draw([[w / 2, h * 0.75], [w / 2 + 4, h * 0.25, 90]]); await nap(350); } await nap(1800); await d.shot('on'); return d.js(TEXT); }],
    ['words of it copied', async () => {
      const p = await d.js(`const m = document.querySelector('.reader [data-keep=main]'), w = document.createTreeWalker(m, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { if (!n.parentElement.closest('.paper')) continue; for (const q of n.data.matchAll(/[\\u0621-\\u0652]{4,}/g)) { const r = document.createRange(); r.setStart(n, q.index); r.setEnd(n, q.index + q[0].length); const b = r.getBoundingClientRect(); if (b.top > 220 && b.bottom < innerHeight - 220 && b.width) return { x: b.x + b.width / 2, y: b.y + b.height / 2, t: q[0] }; } } return null`);
      if (!p) throw new Error('no word'); await d.press(p.x, p.y, 900); await nap(900); await d.shot('chosen');
      await d.tapOn('.selbar [data-act*=copy], .selbar button', 'نسخ'); await nap(900);
      return [p.t, d.local ? '' : String(d.sim('pbpaste', '$')).slice(0, 120)];
    }],
  ];
};
