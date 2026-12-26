const P = await import('/js/printset.js'); await document.fonts.load('400 100px "Khizana Print"', 'اب');
const box = document.createElement('div'); box.style.cssText = 'position:fixed;top:0;left:0;visibility:hidden;display:block;width:3000px;font:400 100px/1.7 "Khizana Print", Amiri, serif;font-kerning:none;text-rendering:geometricPrecision'; document.documentElement.append(box);
const dom = (cls, h) => { box.className = cls; box.innerHTML = h; const e = box.querySelector('.pl') || box, r = document.createRange(); r.selectNodeContents(e); return +(r.getBoundingClientRect().width / 100).toFixed(3); };
const M = (s) => s.replace(/\[/g, '<mark class="hit">').replace(/\]/g, '</mark>'), out = {};
for (const s of ['فَ[سَمِعْتُ]هُ', 'ا[لح]ديث-', 'و[ه]ى*', 'تَعْتَ[رِيَ]هُ', 'فَ[يَتَقَاضَ]اه', 'التح[صي]ليّ،', 'اخْتِزَ[الَ]', 'يَحْتَ[سِ]بَا', 'فَ[هِيَ]', 'رُبَاعِيَّ[ة]', 'كَأ[نِّ]ى', 'أَبْ[غَضَنِ]ي', 'الحَزَابِ[يّ]', 'بال[ذَّرَبِ]', 'الذَّرَبِ[ي]نَ', 'لامَسَ[تْ]ني', 'الفَ[يَّ]ادَة', 'والبِ[ئْر]', 'قال فَ[سَمِعْتُ]هُ ثم']) {
  const plain = s.replace(/[\[\]]/g, ''), parts = s.split(/[\[\]]/).filter(Boolean), sp = (x) => `<span>${x}</span>`, h = parts.map((x, i) => ((s[0] === '[' ? i === 0 : i === 1) ? `<mark class="hit">${x}</mark>` : sp(x))).join('');
  const row = { one: dom('adp', `<span class="pl">${sp(plain)}</span>`), apart: +parts.reduce((n, x) => n + dom('adp', `<span class="pl">${sp(x)}</span>`), 0).toFixed(3), as: dom('adp', `<span class="pl">${h}</span>`), print: dom('adp print', `<span class="pl">${h}</span>`), data: dom('adp print', `<span class="pl">${h.replace(/<(span|mark)/g, '<$1 data-n="1"')}</span>`) };
  const r = P.setText(`<p>قال ${M(s)} ثم قال له في ذلك المكان الذي كان فيه</p>`, 40, { own: true, cont: true }); row.set = dom('adp print', r.html); const q = P.setText(`<p>قال ${plain} ثم قال له في ذلك المكان الذي كان فيه</p>`, 40, { own: true, cont: true }); row.setPlain = dom('adp print', q.html);
  out[s] = row;
}
box.remove(); return out;
