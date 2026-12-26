# how high iOS 16.4 lays ten lines whose height is not whole
bash "$TOOLS/ask.sh" phone <<'JS'
const e = document.createElement('div'); document.body.append(e); const out = {};
for (const [px, lh] of [[18, 1.63], [18, 1.7], [18, 1.75], [18, 1.8], [18, 1.83], [18, 1.86], [18, 1.9], [20, 1.63], [20, 1.66], [20, 1.68], [22, 1.63], [22, 1.65], [22, 1.69], [22, 1.71], [14, 1.55], [12, 1.55], [18, 1.55]]) {
  e.style.cssText = `position:fixed;top:0;left:0;width:300px;visibility:hidden;font:400 ${px}px/${lh} "Khizana Print", Amiri, serif`;
  e.innerHTML = '<p style="margin:0">' + '<span style="display:block;white-space:pre">والحمد لله رب العالمين</span>'.repeat(10) + '</p>'; const a = e.firstChild.getBoundingClientRect().height;
  e.innerHTML = '<p style="margin:0">' + 'والحمد لله رب العالمين<br>'.repeat(10) + '</p>'; const b = e.firstChild.getBoundingClientRect().height;
  out[`${px} × ${lh} = ${(px * lh).toFixed(2)}`] = [a / 10, b / 10, getComputedStyle(e).lineHeight]; }
e.remove(); return out;
JS
