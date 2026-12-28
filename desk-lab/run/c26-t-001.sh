# the finger on a plain page of Safari; then the app as it is now, and points 8 to 12 on the iPhone
export TOOLS=$TOOLS/i/tools; export STEPS=$(dirname "$TOOLS")/steps
bash "$TOOLS/calm.sh" | tail -2; bash "$TOOLS/wda.sh" | tail -2; bash "$TOOLS/boot.sh" phone "iPhone 17" | tail -5
P=$DESK/plain; mkdir -p "$P"; cp "$TOOLS/hook.js" "$P/"; python3 - "$P/index.html" <<'P'
import random, sys
random.seed(4); w = 'القول المباحث الروايات السابقة الظاهر الاستدلال المقام والعمدة بالإجماع كتبهم مدركيا مطلقا تقدم المعتبرة الأخبار الكلام'.split()
open(sys.argv[1], 'w', encoding='utf8').write('<!doctype html><html dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>body{font:22px/1.7 serif;margin:16px}</style><script src="hook.js"></script><div class="t">' + ''.join('<p>' + ' '.join(random.choice(w) for _ in range(60)) + '.</p>' for _ in range(40)) + '</div>')
P
(cd "$P" && nohup python3 -m http.server 9300 --bind 127.0.0.1 > /dev/null 2>&1 &)
nohup node "$TOOLS/serve.mjs" > /tmp/ear.log 2>&1 & sleep 1
U=$(cat /tmp/phone.udid); xcrun simctl openurl "$U" http://127.0.0.1:9300/index.html; sleep 25; xcrun simctl io "$U" screenshot --type=jpeg "$OUT/safari.jpg"
bash "$TOOLS/go.sh" phone plain | grep -v '^20:'
xcrun simctl terminate "$U" com.apple.mobilesafari
time bash "$TOOLS/build.sh" > /tmp/build-1.txt 2>&1 || { grep -E "error(:|\[)|fatal" /tmp/build-1.txt | head; tail -5 /tmp/build-1.txt; exit 1; }; grep -E "^khizana" /tmp/build-1.txt
xcrun simctl install "$U" "$(cat /tmp/app.path)"; bash "$TOOLS/go.sh" phone newuser | grep -v '^20:'
xcrun simctl terminate "$U" org.khizanalibrary.app; sleep 2; C="$(xcrun simctl get_app_container "$U" org.khizanalibrary.app data)"; D="$C/Library/Application Support/Khizana"; mkdir -p "$DESK/aside"; for f in "$D"/library.sqlite* "$D/library.idx"; do [ -e "$f" ] && mv "$f" "$DESK/aside/"; done
cp "$DESK/rel/desk-lab/files/out.sqlite" "$D/library.sqlite"; bash "$TOOLS/go.sh" phone rest
find "$C" "$(dirname "$C")/../Shared" \( -name "*.pdf" -o -name "*.docx" \) -size +1k 2>/dev/null | while read -r f; do ls -la "$f"; cp "$f" "$OUT/$(basename "$f" | tr ' ' '_')"; done
