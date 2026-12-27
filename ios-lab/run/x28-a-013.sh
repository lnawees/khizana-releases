# iOS 26.5 and iPadOS 26.5, khizana 8480bc0aa44067616da8b5e02d4b80ed1e160738: a finger held on a window's ground, between its rows and on its words (PLAT-2); then a finger's random walk
for i in $(seq 200); do git -C "$KZ" fetch -q --depth=1 origin claude/project-thread-6phqo4 && [ "$(git -C "$KZ" rev-parse FETCH_HEAD)" = 8480bc0aa44067616da8b5e02d4b80ed1e160738 ] && break; sleep 8; done
unset WAYS PLACES MERGE
bash "$TOOLS/build.sh" > /tmp/build-n.txt 2>&1 || { tail -30 /tmp/build-n.txt; exit 1; }; grep -E "^khizana|^built" /tmp/build-n.txt
bash "$TOOLS/go.sh" phone -i side winheld
bash "$TOOLS/go.sh" phone up winheld
SEED=92 COUNT=140 bash "$TOOLS/go.sh" phone monkey
xcrun simctl shutdown "iPhone 17" > /dev/null 2>&1 &
sleep 8
bash "$TOOLS/go.sh" pad -i up found winheld
PLACES="home mine all" bash "$TOOLS/go.sh" pad late
uptime
