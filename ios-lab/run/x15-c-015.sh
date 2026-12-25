xcrun simctl shutdown "$(cat /tmp/pad.udid)"
bash "$TOOLS/boot.sh" pad "iPad (A16)" 26.2
bash "$TOOLS/go.sh" pad rot
