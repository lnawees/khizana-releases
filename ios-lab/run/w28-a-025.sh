# iPadOS 16.4, khizana 8480bc0a: a finger held on a window's ground, between its rows and on its words (PLAT-2), upright and on its side; then the pages come back to, and a random walk
for i in $(seq 200); do git -C "$KZ" fetch -q --depth=1 origin claude/project-thread-6phqo4 && [ "$(git -C "$KZ" rev-parse FETCH_HEAD)" = 8480bc0aa44067616da8b5e02d4b80ed1e160738 ] && break; sleep 8; done
unset WAYS PLACES MERGE
bash "$TOOLS/build.sh" > /tmp/build-n.txt 2>&1 || { tail -30 /tmp/build-n.txt; exit 1; }; grep -E "^khizana|^built" /tmp/build-n.txt
bash "$TOOLS/go.sh" pad -i up winheld
bash "$TOOLS/go.sh" pad side winheld
SEED=94 COUNT=90 bash "$TOOLS/go.sh" pad monkey
uptime
