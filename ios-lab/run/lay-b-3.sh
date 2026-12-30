# the same on an iPhone
timeout 90 xcrun simctl shutdown "$(cat /tmp/pad.udid)"
bash "$TOOLS/boot.sh" phone "iPhone 17"
bash "$TOOLS/go.sh" phone -i sides
