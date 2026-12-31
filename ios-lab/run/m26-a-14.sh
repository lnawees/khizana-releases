# the iPad again (the iPhone put to sleep), with the page's files as they are now: the tabs of «الكتب» (the gold line), the report closed and sent with the keyboard up
for u in $(xcrun simctl list devices booted | grep -oE '[0-9A-F-]{36}'); do xcrun simctl shutdown "$u"; done
xcrun simctl boot "$(cat /tmp/pad.udid)"; xcrun simctl bootstatus "$(cat /tmp/pad.udid)" -b > /dev/null 2>&1; sleep 5
SIDE=1 ONLY="^(report|thanks)$" bash "$KZ/tools/ios-try/run.sh" moves
SIDE=1 ONLY="^(books)$" bash "$KZ/tools/ios-try/run.sh" moves
