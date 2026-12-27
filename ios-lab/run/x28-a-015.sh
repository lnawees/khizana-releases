# iPhone 17, iOS 26.5, khizana 574de5da080e6593777ffcc7af1e52fd54301466 (the app of c147d5ac, which build 12 is made of): the tools' covers the first time after a start, a book opened at its title, a word held in a window
for i in $(seq 200); do git -C "$KZ" fetch -q --depth=1 origin claude/project-thread-6phqo4 && [ "$(git -C "$KZ" rev-parse FETCH_HEAD)" = fccc3f925e76f9eb4224c0ee64b2ace1628b9475 ] && break; sleep 8; done
unset WAYS PLACES MERGE
bash "$TOOLS/build.sh" > /tmp/build-o.txt 2>&1 || { tail -30 /tmp/build-o.txt; exit 1; }; grep -E "^khizana|^built" /tmp/build-o.txt
xcrun simctl boot "iPhone 17" 2>/dev/null; sleep 25; bash "$TOOLS/boot.sh" phone "iPhone 17" 26.5 | tail -n 3
bash "$TOOLS/go.sh" phone -i up found winheld
uptime
