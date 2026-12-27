# and on iOS 17.5
xcrun simctl shutdown "$(cat /tmp/phone.udid)"; sleep 3
xcrun simctl create "Old17" "iPhone 15" com.apple.CoreSimulator.SimRuntime.iOS-17-5
bash "$TOOLS/boot.sh" phone "Old17" 17.5
bash "$TOOLS/go.sh" phone -i first home whole mushaf reader turnglide sheets inside
