# the boxes one types in, on an iPhone with iOS 26.5, then on 17.5
xcrun simctl shutdown "$(cat /tmp/phone.udid)"; sleep 3
bash "$TOOLS/boot.sh" phone "iPhone 17" 26.5
bash "$TOOLS/go.sh" phone boxes
