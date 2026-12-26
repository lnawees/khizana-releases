# (two simulators are too many for a Mac of 7 GB)
xcrun simctl list devices booted; P=$(cat /tmp/phone.udid 2>/dev/null); [ -n "$P" ] && xcrun simctl shutdown "$P"
sleep 20; uptime; sysctl vm.swapusage; ps -Ao pcpu,pmem,etime,comm -r | head -16 | cut -c1-160
