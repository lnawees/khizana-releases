# the newest page on a real Mac: menus, pages, a book opened, left; then the iPad on its side: a book read, night in it, a new tab
for u in $(xcrun simctl list devices booted | grep -oE '[0-9A-F-]{36}'); do xcrun simctl shutdown "$u"; done
( cd "$KZ" && for i in 1 2 3; do git fetch -q --depth=1 origin claude/project-thread-fzphcq && break; sleep 3; done; git show FETCH_HEAD:tools/ios-try/mac.sh > /tmp/mac.sh )
rm -rf /tmp/mac-new; SHOW=mac-steps.js bash /tmp/mac.sh /tmp/mac-new; for f in /tmp/mac-new/*; do [ -f "$f" ] && cp "$f" "$OUT/new-$(basename "$f")"; done
bash "$TOOLS/boot.sh" pad "iPad (A16)" > /tmp/boot-pad13.log 2>&1; grep -E "^pad|real|no " /tmp/boot-pad13.log | head -4
BOOK='العروة' ONLY='^(reader|night|newtab)$' SIDE=1 PUT=-i bash "$KZ/tools/ios-try/run.sh" moves
