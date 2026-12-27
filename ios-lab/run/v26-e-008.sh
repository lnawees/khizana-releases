# the iPhone's simulator is up again; the iPad waits for one more measure (b-022 does the iPad)
pkill -f "b-021"; xcrun simctl bootstatus "$(cat /tmp/phone.udid)" -b | tail -n 1; xcrun simctl list devices booted | grep -v "^--"; pgrep -fl "bin/[a-e]-0" | cut -c1-160; uptime
