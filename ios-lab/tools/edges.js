const P = await import('/js/printset.js'); await document.fonts.load('400 100px "Khizana Print"', 'اب');
const box = document.createElement('div'); box.className = 'adp print'; const e = document.createElement('div'); e.className = 'pl'; e.style.cssText = 'position:fixed;top:0;left:0;visibility:hidden;white-space:pre;direction:rtl;font:400 100px "Khizana Print", Amiri, serif;font-kerning:none;text-rendering:geometricPrecision'; box.append(e); document.documentElement.append(box);
const w = (h) => { e.innerHTML = h; const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect().width / 100; };
const H = (s) => s.split(/(\[[^\]]*\]|~)/).filter(Boolean).map((x) => (x === '~' ? '<span class="ns"> </span>' : x[0] === '[' ? `<mark class="hit">${x.slice(1, -1)}</mark>` : `<span>${x}</span>`)).join('');
const sum = (s) => { let n = 0; for (const c of s.replace(/[\[\]~]/g, '')) n += c === '(' ? 0.438 : c === ')' ? 0.364 : 0; return n; };
const out = {};
// (how far each is from its letters and its brackets at their own widths: 0, or ±0.074 for each bracket laid as the other of its pair)
for (const s of ['[ا])', '[ا]) ثم', '[ا])) ثم', '[ا]). ثم', '[ا])، ثم', '[ا]): ثم', '[ا]».) ثم', '[ا] ثم', 'قال ([ا]', 'قال (([ا]', '([ا]', 'قال ([ا]) ثم', '([ا])', 'قال «([ا])» ثم', 'قال ([ا]ثم) قال', 'قال ([ا]ثم)', 'قال (ثم[ا]) قال', '[ا]) (ثم', '[ا]) ٣', '[ا])٣ ثم', '[(ا)]', '[(ا]) ثم', '[ا)] ثم', 'قال [(ا)] ثم', 'قال([ا]) ثم', '[ا](ثم) قال', '[ا] (ثم) قال', '[ا]~) ثم', 'قال (~[ا]~) ثم', 'قال [ا] ) ثم', '(٣)[ا] ثم', '[ا](٣) ثم', '[ا]. (٣) ثم', 'قال ([ا]', '[ا])~. ثم', '[ا] (', '[ا])] ثم']) {
  const plain = s.replace(/[\[\]~()]/g, ''); const got = w(H(s)), flat = w(`<span>${plain}</span>`); out[s] = +(got - flat - sum(s)).toFixed(3); }
box.remove(); return out;
