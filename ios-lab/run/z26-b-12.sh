# a real Mac once more: a window's size and its outline in one hand; menus; the names of the newest books' row measured
for u in $(xcrun simctl list devices booted | grep -oE '[0-9A-F-]{36}'); do xcrun simctl shutdown "$u"; done
( cd "$KZ" && for i in 1 2 3; do git fetch -q --depth=1 origin claude/project-thread-fzphcq && break; sleep 3; done; git show FETCH_HEAD:tools/ios-try/mac.sh > /tmp/mac.sh )
rm -rf /tmp/mac-new; SHOW=mac-covers.js bash /tmp/mac.sh /tmp/mac-new; for f in /tmp/mac-new/*; do [ -f "$f" ] && cp "$f" "$OUT/new-$(basename "$f")"; done
