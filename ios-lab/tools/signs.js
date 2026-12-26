const P = await import('/js/printset.js'); await document.fonts.load('400 100px "Khizana Print"', 'اب');
const box = document.createElement('div'); box.className = 'adp'; const e = document.createElement('div'); e.className = 'pl'; e.style.cssText = 'position:fixed;top:0;left:0;visibility:hidden;white-space:pre;direction:rtl;font:400 100px "Khizana Print", Amiri, serif;font-kerning:none;text-rendering:geometricPrecision'; box.append(e); document.documentElement.append(box);
const dom = (s) => { e.innerHTML = '<span>' + s.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</span>'; const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect().width / 100; };
const lone = dom('(') - dom(')'), out = { lone: +lone.toFixed(3), breaks: '', holds: '', odd: {} };
// (a bracket opened after each sign, before a number: alone in its piece, or one piece with the letter before the sign)
for (const c of '.:;,\'"`!?*+-/\\|_=~^%&#@$<>()[]{}«»﴿﴾،؛؟٪٫٬…–—‐‑“”„‹›·•°§†‡±×÷\u200c\u200d\u200e\u200f\u00a0ـ۔*ء') { const d = dom('ب' + c + '(') - dom('ب' + c) - dom(')'); if (Math.abs(d - lone) < 0.01) out.breaks += c; else if (Math.abs(d) < 0.01) out.holds += c; else out.odd[c] = +d.toFixed(3); }
// (a bracket closed after a number, then each sign, then a letter: is it one piece with the letter?)
out.after = { breaks: '', holds: '', odd: {} };
for (const c of ['', ...'.:;,\'"!?*+-/=«»﴿﴾،؛؟٪…–—([{']) { const d = dom('ب٣)' + c + 'ب') - dom('ب٣') - dom('ب' + ')') + dom('ب') - (dom('ب' + c + 'ب') - dom('ب')); if (Math.abs(d + lone) < 0.012) out.after.breaks += c || '0'; else if (Math.abs(d) < 0.012) out.after.holds += c || '0'; else out.after.odd[c || '0'] = +d.toFixed(3); }
box.remove(); return out;
