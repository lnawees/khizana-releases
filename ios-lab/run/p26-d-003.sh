# the iPhone is walked on a Mac of its own: this one is the iPad's alone
pkill -f /tmp/lab/bin/c-001; pkill -f "go.mjs phone"; sleep 1
xcrun simctl shutdown "$(cat /tmp/phone.udid)"; sleep 5; uptime; ps -Ao pcpu,etime,command -r | head -8 | cut -c1-170
