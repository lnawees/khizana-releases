# iOS 17.5, an iPhone: the whole walk with the same app
xcrun simctl shutdown "$(cat /tmp/pad.udid)"; sleep 4
bash "$TOOLS/boot.sh" phone "Old17" 17.5
bash "$TOOLS/go.sh" phone -i first home whole mushaf reader turnglide sheets
