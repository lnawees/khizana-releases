# (does what is drawn in a word join its letters, on the system on now?)
xcrun simctl list devices booted | grep -E "Booted"
for i in 1 2 3; do curl -s -X POST "http://127.0.0.1:9200/eval?d=phone&t=20000" --data-binary @- <<'JS' && break
const e = document.createElement('div');
e.style.cssText = 'position:fixed;top:0;left:0;visibility:hidden;white-space:pre;font:400 100px "Khizana Print", Amiri, serif;font-kerning:none';
e.innerHTML = '<span>\u0628\u0640\u0647</span> <span>\u0628<i class="ks" data-k="\u0640"></i>\u0647</span>';
document.documentElement.append(e);
const w = [...e.children].map((x) => x.getBoundingClientRect().width); e.remove();
return { w, ua: navigator.userAgent, os: (await import('/js/state.js')).S.version };
JS
sleep 8; done; echo
