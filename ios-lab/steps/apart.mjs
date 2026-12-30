// RDR-34: which stretched words does Safari's engine draw wider or narrower than the same letters written in one piece, and what is the least
// that does it?  (`^2` = a letter stretched by two, `{(٣)}` = a footnote's mark; every word is tried by itself and between its neighbours)
import fs from 'node:fs';
import path from 'node:path';
import { nap } from '../tools/drive.mjs';
import { toBook } from './reader.mjs';

const HEAD = `const P = await import('/js/printset.js'); const e = document.createElement('div'); e.style.cssText = 'position:fixed;top:0;left:0;visibility:hidden;white-space:pre;direction:rtl;font:400 100px "Khizana Print", Amiri, serif;font-kerning:none;text-rendering:geometricPrecision'; e.className = 'pl'; const box = document.createElement('div'); box.className = 'adp'; box.append(e); document.documentElement.append(box);
  const X = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const cut = (s) => s.split(/(\\^\\d|\\{[^}]*\\}|~)/).filter((x) => x);
  const H = (s) => { let h = '<span>', first = true; for (const x of cut(s)) { if (/^\\^\\d$/.test(x)) { h += '<i class="ks" data-k="' + 'ـ'.repeat(+x[1]) + '"></i>'; first = false; } else if (x[0] === '{') { h += '</span><span class="sup">' + X(x.slice(1, -1)) + '</span><span>'; first = true; } else if (x === '~') h += '<span class="ns"> </span>'; else { h += first ? X(x) : '<span>' + X(x) + '</span>'; first = false; } } return h + '</span>'; };
  const F = (s) => { let h = '<span>'; for (const x of cut(s)) { if (/^\\^\\d$/.test(x)) h += 'ـ'.repeat(+x[1]); else if (x[0] === '{') h += '</span><span class="sup">' + X(x.slice(1, -1)) + '</span><span>'; else if (x === '~') h += '<span class="ns"> </span>'; else h += X(x); } return h + '</span>'; };
  const w = (h) => { e.innerHTML = h; const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect().width / 100; };
  const off = (s) => +(w(H(s)) - w(F(s))).toFixed(3), bad = (s) => Math.abs(off(s)) > 0.015;
  const least = (s) => { let was = ''; while (was !== s) { was = s; for (let n = Math.max(1, s.length >> 2); n >= 1; n >>= 1) for (let i = 0; i < s.length;) { const t = s.slice(0, i) + s.slice(i + n); if (/\\^(?!\\d)|(?<!\\^)\\d|\\{(?![^{]*\\})|(?<!\\{[^}]*)\\}/.test(t) || !bad(t)) i += n; else s = t; } } return s; };
  const done = (x) => { box.remove(); return x; };`;
const TRY = (words) => `${HEAD}
  const all = ${words}, one = [], three = [], seen = new Set(); let n = 0;
  const st = (x, k) => { const r = P.stretchAt(x); return r ? x.slice(0, r.at) + '^' + k + x.slice(r.at) : null; };
  for (let i = 0; i < all.length; i++) { const x = all[i]; for (const k of [1, 2]) { const s = st(x, k); if (!s || seen.has(s)) continue; seen.add(s); n++; if (bad(s)) one.push([s, off(s)]); const t = (all[i - 1] || '') + ' ' + s + ' ' + (all[i + 1] || ''); if (bad(t)) three.push([t, off(t)]); } }
  const small = {}; for (const [s] of [...one, ...three]) { const l = least(s); (small[l] ||= [0, off(l)])[0]++; }
  return done({ n, one: one.length, three: three.length, ones: one.slice(0, 14), threes: three.slice(0, 14), small })`;
export default (d) => [
  ['the letters are here', async () => { await toBook(d); await nap(900); return d.js(`await document.fonts.load('400 100px "Khizana Print"', 'اب'); return [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family + ' ' + f.weight)`); }],
  ['a prayer’s own lines', async () => { await d.js(`const m = await import('/js/adiya.js'); m.openAdiyaText('m126.4'); return 1`); await d.until(`return document.querySelectorAll('.adprint .adp').length > 3`, 40e3); await nap(2500);
    return d.js(`${HEAD}
      const out = []; let n = 0;
      for (const pl of document.querySelectorAll('.pl')) { if (pl === e || !pl.querySelector('.ks')) continue; n++; let s = ''; const go = (x) => { for (const c of x.childNodes) { if (c.nodeType === 3) s += c.parentElement.closest('.ns') ? '' : c.parentElement.closest('.sup') ? '{' + c.data + '}' : c.data; else if (c.classList?.contains('ks')) s += '^' + Math.min(9, c.dataset.k.length); else if (c.classList?.contains('ns')) s += '~'; else go(c); } }; go(pl); s = s.replace(/~+$/, '').replace(/\\s+$/, ''); if (bad(s)) { const l = least(s); out.push([s, off(s), l, off(l)]); } }
      return done({ n, bad: out.length, out: out.slice(0, 20) })`, 90e3); }],
  ['every word of it', async () => d.js(TRY(`[...new Set([...document.querySelectorAll('.adprint .adp')].map((x) => x.innerText).join(' ').split(/\\s+/))].filter((x) => x && !/[\\^{}~0-9]/.test(x)).slice(0, 1500)`), 90e3)],
  ['with a footnote’s mark', async () => d.js(`${HEAD}
    const out = {}; for (const s of ['وَجَلِي^2لِ{(٣)}', 'وَجَلِي^2لِ~{(٣)}', 'وَجَلِي^2لِ {(٣)}', 'جلي^1ل{(٣)}', 'جلي^1ل،{(٣)}', 'قال جلي^1ل{(٣)} ثم', '{(٣)}جلي^1ل', 'جلي^1ل(٣)', 'علي^1ه.', 'ال^1ذُّنُوبَ', 'ال^1ذُّ', 'ال^1ذّ', 'ال^1ذُ', 'ل^1ذُّ', 'لِيَ ال^1ذُّنُوبَ الّتي', 'ال^1دُّعاءَ. اللّهُمَّ اغْفِرْ لِيَ ال^1ذُّنُوبَ الّتي', 'مُدَّتُ^1هُ،']) out[s] = [off(s), bad(s) ? least(s) : '']; return done(out)`)],
  ['every word of a book', async () => { await toBook(d); await nap(900); const got = []; for (const i of [11, 60, 100, 150, 200]) got.push(...await d.js(`const { gotoPage } = await import('/js/reader.js'), { S } = await import('/js/state.js'); await gotoPage(S.reader.part, ${i}, true); await new Promise((f) => setTimeout(f, 1500)); return [...new Set([...document.querySelectorAll('.pl')].map((x) => x.innerText).join(' ').split(/\\s+/))].filter((x) => x && !/[\\^{}~0-9]/.test(x)).slice(0, 700)`));
    return d.js(TRY(JSON.stringify([...new Set(got)].slice(0, 2600))), 90e3); }],
  // (a word written in more elements than one, as a search's hit or a highlight cuts it; «» = the plain width it should have)
  ['cut by a hit', async () => { await toBook(d); await nap(900); return d.js(`${HEAD}
    const K = '<i class="ks" data-k="ـ"></i>', m = (x) => '<mark class="hit">' + x + '</mark>', p = (x) => '<span data-o="1">' + x + '</span>', S = '<span class="sup">(٣)</span>', out = {};
    for (const [name, a, b] of [['a full stop alone after it', p('قال ') + m('ال' + K + 'دعاء') + p('.'), p('قال الـدعاء.')], ['a full stop and words', p('قال ') + m('ال' + K + 'دعاء') + p('. ثم'), p('قال الـدعاء. ثم')], ['a comma alone', m('ال' + K + 'دعاء') + p('،'), p('الـدعاء،')], ['a bracket before it', p('(') + m('ال' + K + 'دعاء') + p(')'), p('(الـدعاء)')],
      ['the hit in it', p('ال') + m(K + 'دعاء') + p(' ثم'), p('الـدعاء ثم')], ['the hit in it, no stretch', p('وال') + m('دعاء') + p('ين ثم'), p('والدعاءين ثم')], ['the same, joined letters', p('وال') + m('كتاب') + p('ين ثم'), p('والكتابين ثم')], ['the same with a mark after', p('وال') + m('كتاب') + p('ي') + S, p('والكتابي') + S], ['the same, vowel first', p('و') + m('ال') + p('ذُّنوب'), p('والذُّنوب')], ['the same, shadda first', p('و') + m('ال') + p('ذُّنوب'), p('والذُّنوب')],
      ['bold ends at a colon', '<b class="pn">' + 'مس' + K + 'ألة' + '</b>' + p(':'), '<b class="pn">مسـألة</b>' + p(':')], ['a hidden space and a colon', p('ال' + K + 'دعاء') + '<span class="ns"> </span>' + p(':'), p('الـدعاء') + '<span class="ns"> </span>' + p(':')], ['a hit after a hidden space', p('ال' + K + 'دعاء') + '<span class="ns"> </span>' + m('، ثم'), p('الـدعاء') + '<span class="ns"> </span>' + m('، ثم')],
      ['two in a word', p('مسـ'.slice(0, 2) + K + 'تق' + K + 'يم'), p('مسـتقـيم')], ['alef madda and a vowel', p('لآِخِرِيَّتِ' + K + 'ه'), p('لآِخِرِيَّتِـه')], ['the same without lam', p('آِخِرِيَّتِ' + K + 'ه'), p('آِخِرِيَّتِـه')], ['alef hamza and a vowel', p('لأَخِرِيَّتِ' + K + 'ه'), p('لأَخِرِيَّتِـه')], ['alef madda, fatha', p('مَآَخِ' + K + 'ذ'), p('مَآَخِـذ')], ['alef madda alone', p('مَآخِ' + K + 'ذ'), p('مَآخِـذ')], ['a word in Latin letters after a hyphen', p('مس' + K + 'ألة-SCL'), p('مسـألة-SCL')], ['a star', p('مس' + K + 'ألة*'), p('مسـألة*')], ['a mark of a letter', p('مس' + K + 'ألة[أ]'), p('مسـألة[أ]')], ['zero width non joiner', p('مى\u200cخو' + K + 'اهد'), p('مى\u200cخوـاهد')]]) { const x = +(w(a) - w(b)).toFixed(3); out[name] = Math.abs(x) > 0.015 ? x : 0; } return done(out)`); }],
  // (words.json: one word of every kind met in sixty books, by their marks, signs and digits)
  ['every kind of word', async () => { await toBook(d); await nap(900); const all = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url), 'utf8')), bad = []; let n = 0;
    for (let i = 0; i < all.length; i += 650) { const r = await d.js(`${HEAD}
      const out = []; let n = 0; for (const x of ${JSON.stringify(all.slice(i, i + 650))}) { const a = P.stretchAt(x); if (!a) continue; n++; const s = x.slice(0, a.at) + '^1' + x.slice(a.at); const o = off(s); if (Math.abs(o) > 0.015) out.push([s, o]); } return done({ n, out })`, 90e3); n += r.n; bad.push(...r.out); }
    fs.writeFileSync(path.join(process.env.OUT || '/tmp', `apart-${d.name || ''}.json`), JSON.stringify(bad)); return { n, bad: bad.length, some: bad.slice(0, 6) }; }],
].filter(([n]) => !process.env.ONLY || n.includes(process.env.ONLY));
