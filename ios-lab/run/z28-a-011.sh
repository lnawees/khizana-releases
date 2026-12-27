# iPadOS 27.2, khizana 0cd74452 (the iPad's own ground on its side, the covers' gold a picture of the page): every page looked at on its side, come back to and opened, the lists inside a page, a random finger; then upright
for i in $(seq 200); do git -C "$KZ" fetch -q --depth=1 origin claude/project-thread-6phqo4 && [ "$(git -C "$KZ" rev-parse FETCH_HEAD)" = 0cd74452bcbb4818a1c467519ce3f34e5fef3844 ] && break; sleep 8; done
unset WAYS PLACES MERGE
bash "$TOOLS/build.sh" > /tmp/build-11.txt 2>&1 || { tail -30 /tmp/build-11.txt; exit 1; }; grep -E "^khizana|^built" /tmp/build-11.txt
bash "$TOOLS/go.sh" pad -i side pages
PLACES="mine all results settings book" bash "$TOOLS/go.sh" pad late
TIMES=1 bash "$TOOLS/go.sh" pad opening inner
SIDE=1 SEED=86 COUNT=140 bash "$TOOLS/go.sh" pad monkey
( cd /tmp/lab/out/a-011 && for f in pad-*-small.mp4; do mv "$f" "side-$f"; done )
bash "$TOOLS/go.sh" pad up
PLACES="results settings book" bash "$TOOLS/go.sh" pad late inner
uptime
