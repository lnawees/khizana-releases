# the measure that lost its simulator is let go
pkill -f "bin/d-023"; tail -n 3 /tmp/build-a.txt | cut -c1-200; xcrun simctl list devices booted | grep -v "^--"; pgrep -fl "bin/[a-e]-0" | cut -c1-120; uptime
