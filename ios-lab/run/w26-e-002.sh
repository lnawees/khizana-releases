# is a line of 29.34px 29 high when its height is said in px, as when it is a factor of the letters?
for i in 1 2 3; do curl -s -X POST "http://127.0.0.1:9200/eval?d=phone&t=20000" --data-binary @- <<'JS' && break
const box = document.createElement('div'); box.style.cssText = 'position:fixed;top:0;left:0;width:0;height:0;overflow:hidden;visibility:hidden';
const out = {};
for (const [k, css] of Object.entries({ px: 'display:inline-block;font:400 18px/29.34px serif', factor: 'display:inline-block;font:400 18px/1.63 serif', calc: 'display:inline-block;font:400 18px/1 serif;line-height:calc(1.63 + 0)', block: 'display:block;font:400 18px/29.34px serif', small: 'display:inline-block;font:400 15px/1.63 serif' })) { const e = document.createElement('span'); e.style.cssText = css + ';white-space:pre'; e.textContent = 'والحمد لله'; box.append(e); document.body.append(box); out[k] = [e.getBoundingClientRect().height, getComputedStyle(e).lineHeight]; e.remove(); }
box.remove(); return { out, ua: navigator.userAgent };
JS
sleep 5; done; echo
