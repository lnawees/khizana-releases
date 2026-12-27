# the oldest system Khizana says it runs on, an iPad with iOS 16.4: the covers' shadows as pictures, the windows' movement, every screen
bash "$TOOLS/wda.sh"
for i in $(seq 400); do xcrun simctl list runtimes | grep -q "iOS-16-4" && break; sleep 3; done
xcrun simctl create "Old16Pad" com.apple.CoreSimulator.SimDeviceType.iPad-9th-generation com.apple.CoreSimulator.SimRuntime.iOS-16-4
bash "$TOOLS/boot.sh" pad "Old16Pad" 16.4
for i in $(seq 1200); do [ -e /tmp/ready-1 ] && break; sleep 3; done
bash "$TOOLS/go.sh" pad -i first home longs reader sheets glass wins
uptime
