# WID-6: the presses left: two on the iPhone (the check had not known the night), all of them on the iPad
for i in $(seq 1100); do [ -f /tmp/lab/out/put-2/exit.txt ] && break; sleep 3; done
bash "$TOOLS/boot.sh" phone "iPhone 17"; ONLY="button small" bash "$TOOLS/go.sh" phone press
xcrun simctl shutdown "$(cat /tmp/phone.udid)"
bash "$TOOLS/boot.sh" pad "iPad (A16)"; bash "$TOOLS/go.sh" pad press; xcrun simctl shutdown "$(cat /tmp/pad.udid)"
