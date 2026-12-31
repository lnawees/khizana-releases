# the iPad again (the iPhone put to sleep), with the page's files as they are now: the tabs of «الكتب» (the gold line), the report closed and sent with the keyboard up
for u in $(xcrun simctl list devices booted | grep -oE '[0-9A-F-]{36}'); do xcrun simctl shutdown "$u"; done
bash "$TOOLS/boot.sh" pad "iPad (A16)" > /tmp/boot-pad.log 2>&1; grep -E "^pad|real|no " /tmp/boot-pad.log | head -4
SIDE=1 ONLY="^(report|thanks)$" bash "$KZ/tools/ios-try/run.sh" moves
SIDE=1 ONLY="^(books|tools)$" bash "$KZ/tools/ios-try/run.sh" moves
