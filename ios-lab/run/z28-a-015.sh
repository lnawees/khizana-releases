# iPad on its side, iPadOS 27.2, khizana 574de5da080e6593777ffcc7af1e52fd54301466 (the app of c147d5ac, which build 12 is made of): the tools' covers the first time after a start, a book opened at its title, a word held in a window
for i in $(seq 200); do git -C "$KZ" fetch -q --depth=1 origin claude/project-thread-6phqo4 && [ "$(git -C "$KZ" rev-parse FETCH_HEAD)" = 574de5da080e6593777ffcc7af1e52fd54301466 ] && break; sleep 8; done
unset WAYS PLACES MERGE
bash "$TOOLS/build.sh" > /tmp/build-o.txt 2>&1 || { tail -30 /tmp/build-o.txt; exit 1; }; grep -E "^khizana|^built" /tmp/build-o.txt
bash "$TOOLS/go.sh" pad -i side found winheld
uptime
