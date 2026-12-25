uptime
top -l 2 -n 14 -o cpu -stats pid,command,cpu,mem,time | tail -15
ps aux | grep -E "log stream|simctl|node |xcodebuild" | grep -v grep | cut -c1-200
xcrun simctl io "$(cat /tmp/pad.udid)" screenshot --type=jpeg "$OUT/now.jpg" && sips -Z 1000 "$OUT/now.jpg" >/dev/null
xcrun simctl list devices booted
