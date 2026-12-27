# the sources' saving window does not answer «Save»: what each process waits for
for p in $(pgrep -f "Khizana.app/Khizana") $(pgrep -f com.apple.WebKit.WebContent); do echo "=== $p $(ps -o comm= -p $p | sed 's/.*\///') $(ps -o %cpu=,rss=,time= -p $p)"; sample $p 1 -file /tmp/s.txt >/dev/null 2>&1; grep -A60 "Thread_.*main-thread\|Thread_.*com.apple.main" /tmp/s.txt | cut -c1-190 | sed -n '14,55p'; done
for p in $(pgrep -f "DocumentManager|DocumentsApp|com.apple.DocumentManagerUICore|FileProvider"); do echo "=== $p $(ps -o args= -p $p | sed 's/.*\///') $(ps -o %cpu=,rss=,time= -p $p)"; done
curl -s -m 20 http://127.0.0.1:8100/status | head -c 300; echo; uptime
curl -s -m 20 -X POST --data 'const { S } = await import("/js/state.js"); return JSON.stringify([S.view, S.dialog, S.error || null])' "http://127.0.0.1:9200/eval?d=phone&t=8000"; echo
xcrun simctl spawn booted log show --last 14m --style compact --predicate 'process == "Khizana" AND (messageType == error OR messageType == fault)' 2>/dev/null | tail -25 | cut -c1-260
