# is the build still going
uptime; tail -n 4 /tmp/build-a.txt; ps -Ao pid,etime,pcpu,command | grep -E "rustc|xcodebuild|cargo|simctl|git " | grep -v grep | cut -c1-140 | head -12
