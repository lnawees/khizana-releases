# the iPad waits for the program with the shadows as pictures (b-021 does the iPad)
pkill -f "b-020"; sleep 1; xcrun simctl shutdown "$(cat /tmp/pad.udid)"; pgrep -fl "bin/[a-e]-0" | cut -c1-160; uptime
