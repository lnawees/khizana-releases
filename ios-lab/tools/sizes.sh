#!/bin/bash
# Are letters drawn at whole sizes only?  (the width of the same words by their size: one number where they are not)
for i in $(seq 40); do curl -s -X POST "http://127.0.0.1:9200/eval?d=phone&t=20000" --data-binary @- <<'JS' | tee /tmp/j16 | grep -q '"ok":true' && break
const e = document.createElement('div'), T = 'والحمد لله رب العالمين وصلى الله على محمد وآله الطيبين الطاهرين';
document.documentElement.append(e);
const out = {}, at = (px, more = '', box = '') => { e.style.cssText = `position:fixed;top:0;left:0;visibility:hidden;white-space:pre;font:400 ${px}px "Khizana Print", Amiri, serif;font-kerning:none;${box}`; e.innerHTML = `<span style="${more}">${T}</span>`; return +(e.firstChild.getBoundingClientRect().width / px).toFixed(4); };
for (const px of [14, 14.4, 15, 15.2, 15.4, 15.6, 16, 18.48, 22, 23.32, 25.7, 26, 100]) out[px] = [at(px), at(px, '', 'text-rendering:geometricPrecision'), at(px, '', 'text-rendering:optimizeLegibility'), at(px, '', '-webkit-text-size-adjust:none'), at(px, 'display:inline-block;transform:scale(1.0001)')];
out.em = at(22, 'font-size:.7em'); out.ui = (() => { e.style.cssText = 'position:fixed;visibility:hidden;white-space:pre;font:400 15.4px "IBM Plex Sans Arabic"'; e.innerHTML = `<span>${T}</span>`; const a = e.firstChild.getBoundingClientRect().width / 15.4; e.style.fontSize = '15px'; return [a, e.firstChild.getBoundingClientRect().width / 15]; })();
e.style.cssText = 'position:fixed;visibility:hidden;white-space:pre;zoom:.7;font:400 22px "Khizana Print", Amiri, serif;font-kerning:none'; out.zoom = e.firstChild.getBoundingClientRect().width; 
e.style.cssText = 'position:fixed;visibility:hidden;white-space:pre;font:400 calc(22px * .7) "Khizana Print", Amiri, serif;font-kerning:none'; out.calc = [e.firstChild.getBoundingClientRect().width, getComputedStyle(e).fontSize];
e.remove(); return { out, ua: navigator.userAgent };
JS
sleep 6; done; cat /tmp/j16; echo
