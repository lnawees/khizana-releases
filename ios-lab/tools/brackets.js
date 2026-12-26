const P = await import('/js/printset.js'); await document.fonts.load('400 100px "Khizana Print"', 'اب');
const box = document.createElement('div'); box.className = 'adp'; const e = document.createElement('div'); e.className = 'pl'; e.style.cssText = 'position:fixed;top:0;left:0;visibility:hidden;white-space:pre;direction:rtl;font:400 100px "Khizana Print", Amiri, serif;font-kerning:none;text-rendering:geometricPrecision'; box.append(e); document.documentElement.append(box);
const dom = (s) => { e.innerHTML = '<span>' + s.replace(/&/g, '&amp;') + '</span>'; const r = document.createRange(); r.selectNodeContents(e); return +(r.getBoundingClientRect().width / 100).toFixed(3); };
const x = P.pen(false); x.font = '400 100px "Khizana Print", Amiri, serif'; x.textRendering = 'geometricPrecision';
const cv = (s, d = 'rtl') => { x.direction = d; return +(x.measureText(s).width / 100).toFixed(3); };
const out = {};
for (const s of ['ب', '(', ')', '[', ']', '{', '}', '«', '»', '﴿', '﴾', '٣', '3', '.', '،', ':', '؟', ').', ')،', ')»', '»(', ')(', 'ب(', 'ب)', 'ب(٣', 'ب(٣)', 'ب(٣).', 'ب(٣)،', 'ب(٣):', 'ب[٣]', 'ب[٣]ب', 'ب(٣)ب', 'ب)(', 'ب)(٣)', 'ب)(٣).', 'ب.(', 'ب.(٣)', 'ب:(٣)', 'ب»(', 'ب»(٣)', '(ب', '(ب)', '(ب:٣)', '(ب:٣).', '(ب:٣)،', '[ب(٣)]', '(٣)ب', '(٣) ب', '(٣)', 'ب (٣)', 'ب (٣) ب', '٣(ب', 'ب٣', 'ب٣)', 'ب.٣)', 'ب.٣)،', 'ب(f)', 'ب.(', 'ب,(٣)', 'ب﴾(٣)', 'ب؛(٣)', 'ب؛٣(٤)', 'ب"(٣)', 'ب-(٣)', 'ب*(٣)', 'ب!(٣)', 'ب٪(٣)']) out[s] = [dom(s), cv(s), cv(s, 'ltr')];
box.remove(); return out;
