# iPadOS 26.5, khizana 4cba0536: places gone to at once (a prayer's passage, a section of the settings, another page of the متن), «الكتب» and a search's results come back to: on its side, then upright; then an iPhone with iOS 26.5
for i in $(seq 200); do git -C "$KZ" fetch -q --depth=1 origin claude/project-thread-6phqo4 && [ "$(git -C "$KZ" rev-parse FETCH_HEAD)" = 4cba0536204f89ef167863bd8dbf9fa4fc822c03 ] && break; sleep 8; done
unset WAYS PLACES MERGE
bash "$TOOLS/build.sh" > /tmp/build-10.txt 2>&1 || { tail -30 /tmp/build-10.txt; exit 1; }; grep -E "^khizana|^built" /tmp/build-10.txt
bash "$TOOLS/go.sh" pad -i side jumps
PLACES="all results" bash "$TOOLS/go.sh" pad late
( cd /tmp/lab/out/a-010 && for f in pad-*-small.mp4; do mv "$f" "side-$f"; done )
bash "$TOOLS/go.sh" pad up jumps
id=$(cat /tmp/pad.udid); ( xcrun simctl shutdown "$id" & p=$!; for i in $(seq 45); do kill -0 $p 2>/dev/null || break; sleep 1; done; kill $p 2>/dev/null )
id=$(cat /tmp/phone.udid); xcrun simctl boot "$id"; xcrun simctl bootstatus "$id" -b | tail -1
for i in $(seq 60); do L=$(sysctl -n vm.loadavg | awk '{print int($2)}'); [ "$L" -lt 12 ] && break; sleep 5; done; uptime
bash "$TOOLS/go.sh" phone -i jumps
PLACES="home mine all results" bash "$TOOLS/go.sh" phone late
uptime
