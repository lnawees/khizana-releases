# iPadOS 26.5: the page's ground its own on an iPad's side, and the covers' gold a picture of the page: come back to and opened, filmed on its side; then upright
for i in $(seq 200); do git -C "$KZ" fetch -q --depth=1 origin claude/project-thread-6phqo4 && [ "$(git -C "$KZ" rev-parse FETCH_HEAD)" = 0cd74452bcbb4818a1c467519ce3f34e5fef3844 ] && break; sleep 8; done
unset WAYS PLACES; export MERGE="429 430"
bash "$TOOLS/build.sh" > /tmp/build-8.txt 2>&1 || { tail -30 /tmp/build-8.txt; exit 1; }; grep -E "^khizana|^built" /tmp/build-8.txt
bash "$TOOLS/go.sh" pad -i side
PLACES="mine all results settings book" bash "$TOOLS/go.sh" pad late
TIMES=1 bash "$TOOLS/go.sh" pad opening
( cd /tmp/lab/out/a-008 && for f in pad-*-small.mp4; do mv "$f" "side-$f"; done )
bash "$TOOLS/go.sh" pad up
PLACES="all results book" bash "$TOOLS/go.sh" pad late
uptime
