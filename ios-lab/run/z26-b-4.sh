# the iPhone: all of his list
for u in $(xcrun simctl list devices booted | grep -oE '[0-9A-F-]{36}'); do xcrun simctl shutdown "$u"; done
bash "$TOOLS/boot.sh" phone "iPhone 17" > /tmp/boot-phone.log 2>&1; grep -E "^phone|real|no " /tmp/boot-phone.log | head -4
K=phone PUT=-i bash "$KZ/tools/ios-try/run.sh" moves
