# iPadOS 16.4, khizana 4cba0536: places gone to at once (a prayer's passage, a section of the settings, another page of the متن), «الكتب» and a search's results come back to: on its side, then upright
for i in $(seq 200); do git -C "$KZ" fetch -q --depth=1 origin claude/project-thread-6phqo4 && [ "$(git -C "$KZ" rev-parse FETCH_HEAD)" = 4cba0536204f89ef167863bd8dbf9fa4fc822c03 ] && break; sleep 8; done
unset WAYS PLACES MERGE
bash "$TOOLS/build.sh" > /tmp/build-22.txt 2>&1 || { tail -30 /tmp/build-22.txt; exit 1; }; grep -E "^khizana|^built" /tmp/build-22.txt
bash "$TOOLS/go.sh" pad -i side jumps
PLACES="all results" bash "$TOOLS/go.sh" pad late
( cd /tmp/lab/out/a-022 && for f in pad-*-small.mp4; do mv "$f" "side-$f"; done )
bash "$TOOLS/go.sh" pad up jumps
PLACES="all" bash "$TOOLS/go.sh" pad late
uptime
