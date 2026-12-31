# the iPhone once more, with the last cures: a cover's window, the report with the keyboard, a book brought in, dark and light
for u in $(xcrun simctl list devices booted | grep -oE '[0-9A-F-]{36}'); do xcrun simctl shutdown "$u"; done
bash "$TOOLS/boot.sh" phone "iPhone 17" > /tmp/boot-phone2.log 2>&1; grep -E "^phone|real|no " /tmp/boot-phone2.log | head -4
K=phone ONLY='^(books|covers|report|thanks|downloads|night)$' PUT=-i bash "$KZ/tools/ios-try/run.sh" moves
