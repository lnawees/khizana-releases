# the newest page on a real Mac once more: menus, pages (the first opening of «الكتب» among them), a book opened, read, left
for u in $(xcrun simctl list devices booted | grep -oE '[0-9A-F-]{36}'); do xcrun simctl shutdown "$u"; done
( cd "$KZ" && for i in 1 2 3; do git fetch -q --depth=1 origin claude/project-thread-fzphcq && break; sleep 3; done; git show FETCH_HEAD:tools/ios-try/mac.sh > /tmp/mac.sh )
rm -rf /tmp/mac-new; SHOW=mac-steps.js bash /tmp/mac.sh /tmp/mac-new; for f in /tmp/mac-new/*; do [ -f "$f" ] && cp "$f" "$OUT/new-$(basename "$f")"; done
