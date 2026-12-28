# one simulator at a time: the iPad put out till the iPhone is done
xcrun simctl shutdown "$(cat /tmp/pad.udid)" & n=0; while kill -0 $! 2>/dev/null && [ $((++n)) -lt 60 ]; do sleep 1; done; pkill -f "simctl shutdown"; xcrun simctl list devices booted; sleep 5; uptime; vm_stat | head -3; sysctl vm.swapusage
