# (their names begin with saf-)
xcrun simctl list devices booted | grep -o "saf-[A-Za-z0-9]*" | while read n; do xcrun simctl shutdown "$n"; done; sleep 8; xcrun simctl list devices booted; uptime
