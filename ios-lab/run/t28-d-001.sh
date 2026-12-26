# room for the pictures of Safari: the walks of the build that has gone out stop
pkill -f go.mjs; pkill -f "go.sh"; for k in phone pad; do xcrun simctl shutdown "$(cat /tmp/$k.udid)"; done; sleep 3; uptime; xcrun simctl list devices booted
