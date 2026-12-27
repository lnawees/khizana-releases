# iPadOS 26.5 and iOS 26.5, khizana HEAD: «عرض الكل» and the first tool after a start are for the browser; here a finger's random walk with everything in it, both ways
for i in $(seq 200); do git -C "$KZ" fetch -q --depth=1 origin claude/project-thread-6phqo4 && [ "$(git -C "$KZ" rev-parse FETCH_HEAD)" = 3babea3a1d9b6559399a30137ff5b4327da297a9 ] && break; sleep 8; done
unset WAYS PLACES MERGE
bash "$TOOLS/build.sh" > /tmp/build-11.txt 2>&1 || { tail -30 /tmp/build-11.txt; exit 1; }; grep -E "^khizana|^built" /tmp/build-11.txt
SEED=90 COUNT=140 bash "$TOOLS/go.sh" phone -i up monkey
bash "$TOOLS/go.sh" phone jumps
uptime
