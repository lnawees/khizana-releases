# the iPad with the app built anew: a report sent, and closed, with the keyboard up
for i in $(seq 1 90); do [ -f /tmp/built-b26 ] && break; sleep 5; done
for u in $(xcrun simctl list devices booted | grep -oE '[0-9A-F-]{36}'); do xcrun simctl shutdown "$u"; done
bash "$TOOLS/boot.sh" pad "iPad (A16)" > /tmp/boot-pad.log 2>&1; grep -E "^pad|real|no " /tmp/boot-pad.log | head -4
PUT=-i SIDE=1 ONLY="^(thanks|report)$" bash "$KZ/tools/ios-try/run.sh" moves
