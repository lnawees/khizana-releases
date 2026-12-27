# (the same on iOS 17.5, once it is on)
for i in $(seq 700); do xcrun simctl list devices booted | grep -q Old17 && [ "$(cat /tmp/phone.udid)" = "$(xcrun simctl list devices booted | grep Old17 | grep -oE '[0-9A-F-]{36}')" ] && break; sleep 5; done; sleep 60
for i in $(seq 40); do curl -s -X POST "http://127.0.0.1:9200/eval?d=phone&t=20000" --data-binary @- <<'JS' | tee /tmp/j17 | grep -q '"ok":true' && break
const e = document.createElement('div');
e.style.cssText = 'position:fixed;top:0;left:0;visibility:hidden;white-space:pre;font:400 100px "Khizana Print", Amiri, serif;font-kerning:none';
e.innerHTML = '<span>\u0628\u0640\u0647</span> <span>\u0628<i class="ks" data-k="\u0640"></i>\u0647</span>';
document.documentElement.append(e);
const w = [...e.children].map((x) => x.getBoundingClientRect().width); e.remove();
return { w, ua: navigator.userAgent };
JS
sleep 15; done; cat /tmp/j17; echo
