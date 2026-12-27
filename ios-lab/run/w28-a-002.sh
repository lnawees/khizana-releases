# … and on iPadOS 16.4, the oldest it is offered to
for i in $(seq 400); do [ -e /tmp/rt-16.4 ] && break; sleep 2; done
xcrun simctl list runtimes | grep "iOS 16" || exit 1
(xcrun simctl shutdown "$(cat /tmp/pad.udid)" & P=$!; sleep 25; kill $P 2>/dev/null)
xcrun simctl create Old16 "iPad (9th generation)" com.apple.CoreSimulator.SimRuntime.iOS-16-4
bash "$TOOLS/boot.sh" pad Old16 16.4
bash "$TOOLS/go.sh" pad -i first home reader sheets strips side up
uptime
