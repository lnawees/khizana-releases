uptime; sysctl vm.swapusage; memory_pressure | tail -3
ps -Aro %cpu,%mem,etime,comm | head -14 | cut -c1-200
tail -5 /tmp/build-a.txt | cut -c1-300
xcrun simctl list devices booted
