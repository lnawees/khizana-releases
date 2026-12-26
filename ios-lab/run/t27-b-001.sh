# iPadOS 27.2: a walk that stands still: is it the app, its page, or the driver?
u=$(cat /tmp/pad.udid)
date; uptime; ps aux | grep -iE "khizana.app/|WebContent|WebDriverAgent|go.mjs|serve.mjs" | grep -v grep | cut -c1-170 | head -20
curl -s -m 10 http://127.0.0.1:8101/status | cut -c1-300; echo " <- the finger"
curl -s -m 12 -X POST "http://127.0.0.1:9200/eval?d=pad&t=8000" -d 'return [document.visibilityState, innerWidth, innerHeight, Math.round(performance.now())]' | cut -c1-300; echo " <- the page"
timeout 40 xcrun simctl io "$u" screenshot --type=jpeg "$OUT/now.jpg" 2>&1 | tail -1; sips -Z 1500 "$OUT/now.jpg" > /dev/null 2>&1
for p in $(pgrep -f "Khizana.app/Khizana") $(pgrep -f "com.apple.WebKit.WebContent" | head -3); do echo "== $p $(ps -o comm= -p $p | cut -c1-80) $(ps -o %cpu= -p $p)%"; sample $p 2 5 -mayDie -file /tmp/s-$p.txt > /dev/null 2>&1; awk '/Thread_.*[Mm]ain/{p=1} /^    [0-9]+ Thread_/{if(p&&!/[Mm]ain/)exit} p' /tmp/s-$p.txt | cut -c1-170 | head -40; done
tail -5 /tmp/ear.log 2>/dev/null | cut -c1-300
