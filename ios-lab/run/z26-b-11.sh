# the newest page: a book's window whose details come while it opens; a real Mac (the new page and the one before it), the iPad on its side, the iPhone
for u in $(xcrun simctl list devices booted | grep -oE '[0-9A-F-]{36}'); do xcrun simctl shutdown "$u"; done
( cd "$KZ" && for i in 1 2 3; do git fetch -q --depth=1 origin claude/project-thread-fzphcq && break; sleep 3; done; git show FETCH_HEAD:tools/ios-try/mac.sh > /tmp/mac.sh )
SHOW=mac-covers.js bash /tmp/mac.sh /tmp/mac-new; for f in /tmp/mac-new/*; do [ -f "$f" ] && cp "$f" "$OUT/new-$(basename "$f")"; done
REF=8389a6160973797cba38f41f7bd5262cee627c60 SHOW=mac-covers.js bash /tmp/mac.sh /tmp/mac-old; for f in /tmp/mac-old/*; do [ -f "$f" ] && cp "$f" "$OUT/old-$(basename "$f")"; done
bash "$TOOLS/boot.sh" pad "iPad (A16)" > /tmp/boot-pad11.log 2>&1; grep -E "^pad|real|no " /tmp/boot-pad11.log | head -4
BOOK='العروة' ONLY='^(covers)$' SIDE=1 PUT=-i bash "$KZ/tools/ios-try/run.sh" moves
for u in $(xcrun simctl list devices booted | grep -oE '[0-9A-F-]{36}'); do xcrun simctl shutdown "$u"; done
bash "$TOOLS/boot.sh" phone "iPhone 17" > /tmp/boot-phone11.log 2>&1; grep -E "^phone|real|no " /tmp/boot-phone11.log | head -4
K=phone ONLY='^(covers)$' PUT=-i bash "$KZ/tools/ios-try/run.sh" moves
