# room for the pictures of Safari and the clock: the monkey stops
pkill -f monkey.mjs; pkill -f "go.sh phone"; xcrun simctl shutdown "$(cat /tmp/phone.udid)"; sleep 3; uptime; xcrun simctl list devices booted
