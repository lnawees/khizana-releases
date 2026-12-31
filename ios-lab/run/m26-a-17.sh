# the iPhone (the iPad put to sleep), with the page's files as they are now: a book left goes into the count of windows; the tabs of «الكتب»
for u in $(xcrun simctl list devices booted | grep -oE '[0-9A-F-]{36}'); do xcrun simctl shutdown "$u"; done
bash "$TOOLS/boot.sh" phone "iPhone 17" > /tmp/boot-phone.log 2>&1; grep -E "^phone|real|no " /tmp/boot-phone.log | head -4
K=phone ONLY="^(reader|books)$" bash "$KZ/tools/ios-try/run.sh" moves
