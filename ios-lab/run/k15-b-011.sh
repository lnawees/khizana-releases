# iOS 16.4, an iPad: upright and on its side
xcrun simctl shutdown "$(cat /tmp/phone.udid)"; sleep 4
xcrun simctl create "Old16Pad" "iPad (9th generation)" com.apple.CoreSimulator.SimRuntime.iOS-16-4
bash "$TOOLS/boot.sh" pad "Old16Pad" 16.4
bash "$TOOLS/go.sh" pad -i whole lines
SIDE=1 bash "$TOOLS/go.sh" pad whole
bash "$TOOLS/go.sh" pad reader turnglide sheets
