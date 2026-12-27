# ways of keeping the system from choosing words of its own as a verse is held: iOS 17.5, then 26.5
bash "$TOOLS/go.sh" phone unsel
xcrun simctl shutdown "$(cat /tmp/phone.udid)"; sleep 3
bash "$TOOLS/boot.sh" phone "iPhone 17" 26.5
bash "$TOOLS/go.sh" phone unsel
