# (two simulators are more than this Mac's memory: the iPhone goes to a Mac of its own)
pkill -f "a-012/run.sh"; pkill -f "tools/go.mjs phone"; sleep 1; xcrun simctl shutdown "$(cat /tmp/phone.udid)"; sleep 20; uptime; sysctl vm.swapusage
