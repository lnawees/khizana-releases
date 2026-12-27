# iOS 16.4: the iPhone's whole pages again, then an iPad, upright and on its side
for i in $(seq 200); do [ -e /tmp/ready-11 ] && break; sleep 5; done
bash "$TOOLS/go.sh" phone -i whole
xcrun simctl shutdown "$(cat /tmp/phone.udid)"; sleep 4
xcrun simctl create "Old16Pad" "iPad (9th generation)" com.apple.CoreSimulator.SimRuntime.iOS-16-4
bash "$TOOLS/boot.sh" pad "Old16Pad" 16.4
bash "$TOOLS/go.sh" pad -i whole lines
SIDE=1 bash "$TOOLS/go.sh" pad whole
bash "$TOOLS/go.sh" pad reader turnglide sheets
