// RDR-34: the widths words are measured at (printset.js `widthOf`) against the widths this system draws them at: every kind of word met in sixty
// books (words.json), whole, and cut in more elements than one, as a hit or a highlight cuts it.  A cut word may be drawn as one («one»), as its
// pieces each by itself («apart»), or as neither; of what is not «one», the least that does it.
import fs from 'node:fs';
import path from 'node:path';
import { nap } from '../tools/drive.mjs';
import { toBook } from './reader.mjs';

const W = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url), 'utf8'));
let seed = 11;
const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
const MK = /[\u064B-\u065F\u0670\u06D6-\u06ED]/;
const HEAD = `const P = await import('/js/printset.js'); const e = document.createElement('div'); e.style.cssText = 'position:fixed;top:0;left:0;visibility:hidden;white-space:pre;direction:rtl;font:400 100px "Khizana Print", Amiri, serif;font-kerning:none;text-rendering:geometricPrecision'; e.className = 'pl'; const box = document.createElement('div'); box.className = 'adp'; box.append(e); document.documentElement.append(box);
  const X = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const w = (h) => { e.innerHTML = h; const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect().width / 100; };
  const S = (x) => '<span>' + X(x) + '</span>', N = 'ا ', done = (x) => { box.remove(); return x; };
  const alone = new Map(), lone = (x) => { if (!alone.has(x)) alone.set(x, w(S(x))); return alone.get(x); };
  const r3 = (x) => +x.toFixed(3);`;
// (`|`: the place a word is cut)
const cut = (x) => { const at = [...Array(x.length).keys()].filter((i) => i && !MK.test(x[i])); if (!at.length) return null; const a = at[Math.floor(rnd() * at.length)], b = at.filter((i) => i > a); const z = b.length && rnd() < 0.6 ? b[Math.floor(rnd() * b.length)] : 0; return z ? [x.slice(0, a), x.slice(a, z), x.slice(z)] : [x.slice(0, a), x.slice(a)]; };
export default (d) => [
  ['the letters are here', async () => { await toBook(d); await nap(900); return d.js(`await document.fonts.load('400 100px "Khizana Print"', 'اب'); return 1`); }],
  ['whole', async () => { const bad = []; let small = {};
    for (let i = 0; i < W.length; i += 1300) { const r = await d.js(`${HEAD}
      const out = [], small = {}, off = (x) => lone(x) - P.widthOf(x);
      const least = (s) => { let was = ''; while (was !== s) { was = s; for (let n = Math.max(1, s.length >> 2); n >= 1; n >>= 1) for (let i = 0; i < s.length;) { const t = s.slice(0, i) + s.slice(i + n); if (!t || Math.abs(off(t)) < 0.012) i += n; else s = t; } } return s; };
      for (const x of ${JSON.stringify(W.slice(i, i + 1300))}) { const o = off(x); if (Math.abs(o) > 0.012) { out.push([x, r3(o)]); const l = least(x); (small[l] ||= [0, r3(off(l))])[0]++; } }
      return done({ out, small })`, 90e3); bad.push(...r.out); for (const [k, v] of Object.entries(r.small)) (small[k] ||= [0, v[1]])[0] += v[0]; }
    fs.writeFileSync(path.join(process.env.OUT || '/tmp', `whole-${d.name || ''}.json`), JSON.stringify(bad));
    return { n: W.length, bad: bad.length, small: Object.entries(small).sort((a, b) => b[1][0] - a[1][0]).slice(0, 40) }; }],
  ['cut', async () => { const all = W.filter((x) => x.length > 2).map(cut).filter(Boolean), sum = { one: 0, apart: 0, both: 0, else: 0 }, small = {}, rows = [];
    for (let i = 0; i < all.length; i += 800) { const r = await d.js(`${HEAD}
      const of = (c) => { const got = w('<span>' + X(c[0]) + '</span><mark class="hit">' + X(c[1]) + '</mark>' + (c[2] ? '<span>' + X(c[2]) + '</span>' : '')), one = lone(c.join('')), apart = c.reduce((n, x) => n + lone(x), 0); const a = Math.abs(got - one) < 0.012, b = Math.abs(got - apart) < 0.012; return [a && b ? 'both' : a ? 'one' : b ? 'apart' : 'else', r3(got - one), r3(got - apart)]; };
      const sum = {}, small = {}, rows = [];
      for (const c of ${JSON.stringify(all.slice(i, i + 800))}) { const [k, x, y] = of(c); sum[k] = (sum[k] || 0) + 1; if (k === 'one' || k === 'both') continue; rows.push([c.join('|'), k, x, y]);
        let s = c, was = ''; while (was !== s.join('|')) { was = s.join('|'); for (let j = 0; j < s.length; j++) for (let q = 0; q < s[j].length;) { const t = s.map((x, n) => (n === j ? x.slice(0, q) + x.slice(q + 1) : x)); if ((t[j] || j === 2) && t[0] && t[1] && of(t)[0] === k) { s = t[j] ? t : t.slice(0, 2); if (!t[j]) break; } else q++; } }
        (small[k + ' ' + s.join('|')] ||= [0, ...of(s).slice(1)])[0]++; }
      return done({ sum, small, rows })`, 90e3); for (const k in r.sum) sum[k] += r.sum[k]; rows.push(...r.rows); for (const [k, v] of Object.entries(r.small)) (small[k] ||= [0, ...v.slice(1)])[0] += v[0]; }
    fs.writeFileSync(path.join(process.env.OUT || '/tmp', `cut-${d.name || ''}.json`), JSON.stringify(rows));
    return { n: all.length, sum, small: Object.entries(small).sort((a, b) => b[1][0] - a[1][0]).slice(0, 90) }; }],
].filter(([n]) => !process.env.ONLY || n.includes(process.env.ONLY) || n === 'the letters are here');
