# iPadOS 16.4, khizana HEAD: the settings opened at a section, another page of the متن, the dictionaries' first page after a start: on its side, then upright
for i in $(seq 200); do git -C "$KZ" fetch -q --depth=1 origin claude/project-thread-6phqo4 && [ "$(git -C "$KZ" rev-parse FETCH_HEAD)" = 3babea3a1d9b6559399a30137ff5b4327da297a9 ] && break; sleep 8; done
unset WAYS PLACES MERGE
bash "$TOOLS/build.sh" > /tmp/build-23.txt 2>&1 || { tail -30 /tmp/build-23.txt; exit 1; }; grep -E "^khizana|^built" /tmp/build-23.txt
bash "$TOOLS/go.sh" pad -i side jumps
PLACES="home mine all" bash "$TOOLS/go.sh" pad late
( cd /tmp/lab/out/a-023 && for f in pad-*-small.mp4; do mv "$f" "side-$f"; done )
bash "$TOOLS/go.sh" pad up jumps
SEED=88 COUNT=120 bash "$TOOLS/go.sh" pad monkey
uptime
