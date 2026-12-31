# the iPhone with the app b-8 built: a book's window, the report and its thanks with the keyboard, a book brought in
for u in $(xcrun simctl list devices booted | grep -oE '[0-9A-F-]{36}'); do xcrun simctl shutdown "$u"; done
bash "$TOOLS/boot.sh" phone "iPhone 17" > /tmp/boot-phone9.log 2>&1; grep -E "^phone|real|no " /tmp/boot-phone9.log | head -4
K=phone ONLY='^(books|book|covers|report|thanks|downloads|newtab)$' PUT=-i bash "$KZ/tools/ios-try/run.sh" moves
