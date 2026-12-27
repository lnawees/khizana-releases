# the copy made with the newest kit on iPadOS 17.5: every main screen, reading, windows, turned
bash "$TOOLS/calm.sh"; bash "$TOOLS/wda.sh" 2>&1 | tail -2
for i in $(seq 400); do [ -e /tmp/rt-17.5 ] && break; sleep 2; done
xcrun simctl create Old17 "iPad (10th generation)" com.apple.CoreSimulator.SimRuntime.iOS-17-5
bash "$TOOLS/boot.sh" pad Old17 17.5
bash "$TOOLS/app.sh" take y27/a-006; plutil -p "$(cat /tmp/app.path)/Info.plist" | grep -E "DTSDKName|DTXcode\"|MinimumOS"
bash "$TOOLS/go.sh" pad -i first home reader sheets strips side sideways up
uptime
