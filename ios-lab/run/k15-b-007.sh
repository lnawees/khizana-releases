# (16.4 once more, with the newest app: the lines, a turn while gliding)
until [ -f /tmp/ready-6 ]; do sleep 5; done
xcrun simctl shutdown "$(cat /tmp/phone.udid)"; sleep 5
bash "$TOOLS/boot.sh" phone "Old16" 16.4
bash "$TOOLS/go.sh" phone -i lines turnglide reader inside sheets
