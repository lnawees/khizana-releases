# the newest page: a cover cut by the screen's foot (the iPad on its side, at home), the iPhone's covers and a report's thanks
for u in $(xcrun simctl list devices booted | grep -oE '[0-9A-F-]{36}'); do xcrun simctl shutdown "$u"; done
bash "$TOOLS/boot.sh" pad "iPad (A16)" > /tmp/boot-pad10.log 2>&1; grep -E "^pad|real|no " /tmp/boot-pad10.log | head -4
BOOK='العروة' ONLY='^(covers|book)$' SIDE=1 PUT=-i bash "$KZ/tools/ios-try/run.sh" moves
for u in $(xcrun simctl list devices booted | grep -oE '[0-9A-F-]{36}'); do xcrun simctl shutdown "$u"; done
bash "$TOOLS/boot.sh" phone "iPhone 17" > /tmp/boot-phone10.log 2>&1; grep -E "^phone|real|no " /tmp/boot-phone10.log | head -4
K=phone ONLY='^(covers|thanks)$' PUT=-i bash "$KZ/tools/ios-try/run.sh" moves
